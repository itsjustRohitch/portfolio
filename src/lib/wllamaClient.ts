"use client";

import type { Wllama } from "@wllama/wllama";

export const MINI_ROHIT_GGUF_URL =
  "https://huggingface.co/itsjustrohitch/mini-rohit-smollm2-135m-gguf/resolve/main/mini-rohit-smollm2-135m-q4_k_m.gguf";

const WLLAMA_WASM_CDN =
  "https://cdn.jsdelivr.net/npm/@wllama/wllama@4.0.0/esm/wasm/wllama.wasm";

const SYSTEM_PROMPT =
  "You are Mini Rohit, the grounded portfolio assistant for Chinta Sri Durga Rohit (AI & ML Systems Engineer). Answer concisely, accurately, and strictly using the provided [CONTEXT]. Never invent metrics, CGPA, or unlisted technologies. If [CONTEXT] is NONE_FOUND or lacks the requested detail, state so politely.";

export const NONE_FOUND_FALLBACK_REPLY =
  "I'm Mini Rohit, focused strictly on Chinta Sri Durga Rohit's documented portfolio, projects, and AI/ML engineering stack. That specific topic isn't listed in his portfolio documentation—feel free to ask about his AI/ML systems or core stack!";

const LEAKED_SYSTEM_PATTERNS: RegExp[] = [
  /Answer concisely,?\s*accurately,?\s*and strictly using the provided \[CONTEXT\]\.?/gi,
  /Never invent metrics,?\s*CGPA,?\s*or unlisted technologies\.?/gi,
  /If \[CONTEXT\] is NONE_FOUND or lacks the requested detail,?\s*state so politely\.?/gi,
  /You are Mini Rohit,?\s*the grounded portfolio assistant for Chinta Sri Durga Rohit[^.!?\n]*[.!?]?/gi,
];

let wllamaInstance: Wllama | null = null;
let loadPromise: Promise<Wllama> | null = null;

export function isNeuralSlmLoaded(): boolean {
  return Boolean(wllamaInstance?.isModelLoaded());
}

/**
 * Lazily imports @wllama/wllama on the client, downloads and caches the 98.87 MiB
 * Q4_K_M GGUF model in browser storage (OPFS/IndexedDB), and reports 0-100% progress.
 */
export async function loadNeuralSlm(
  onProgress?: (percent: number) => void
): Promise<Wllama> {
  if (wllamaInstance?.isModelLoaded()) {
    onProgress?.(100);
    return wllamaInstance;
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = (async () => {
    const { Wllama: WllamaCtor } = await import("@wllama/wllama");

    const instance = new WllamaCtor(
      { default: WLLAMA_WASM_CDN },
      { suppressNativeLog: true, allowOffline: true }
    );
    instance.setCompat("default");

    await instance.loadModelFromUrl(MINI_ROHIT_GGUF_URL, {
      n_ctx: 1024,
      useCache: true,
      progressCallback: ({ loaded, total }) => {
        if (total > 0) {
          const pct = Math.min(
            100,
            Math.max(0, Math.round((loaded / total) * 100))
          );
          onProgress?.(pct);
        }
      },
    });

    wllamaInstance = instance;
    onProgress?.(100);
    return instance;
  })();

  try {
    return await loadPromise;
  } catch (err) {
    loadPromise = null;
    wllamaInstance = null;
    throw err;
  }
}

/**
 * Post-processing safety guard:
 * - Strips accidental ChatML tags, NONE_FOUND tokens, or leaked system-prompt lines
 * - Trims incomplete trailing fragments if max_tokens stopped mid-sentence
 * - Never leaks literal "NONE_FOUND" or empty text to the chat UI
 */
function sanitizeSlmOutput(rawText: string, wasNoneFound: boolean): string {
  let text = rawText;

  // Cut at any accidental ChatML control tag
  text = text.replace(/<\|im_end\|>[\s\S]*$/g, "");
  text = text.replace(/<\|im_start\|>[\s\S]*$/g, "");
  text = text.replace(/<\|endoftext\|>[\s\S]*$/g, "");

  // Strip leaked system-prompt instructions if any
  for (const pattern of LEAKED_SYSTEM_PATTERNS) {
    text = text.replace(pattern, "");
  }

  // Strip literal NONE_FOUND or prompt headers
  text = text.replace(/\[CONTEXT\][\s\S]*?\[QUESTION\][^\n]*/gi, "");
  text = text.replace(/\bNONE_FOUND\b/g, "");
  text = text.replace(/^(assistant|system|user)\s*:\s*/i, "");
  text = text.replace(/\s{2,}/g, " ").trim();

  // Trim incomplete trailing clauses after the last true sentence boundary (. or ! or ?)
  // Avoid cutting inside dotted tech/file names like "Next.js", "llama.cpp", "jobs.db", or decimals.
  const DOTTED_PREFIX =
    /(?:\bNext|\bNode|\bVue|\bllama|\bjobs|\bevaluate|\bcore|\bsrc|\bservice|\bpreprocess|\bapp|\d)$/i;

  const findLastTrueSentenceEnd = (s: string): number => {
    for (let i = s.length - 1; i >= 0; i--) {
      const ch = s[i];
      if (ch !== "." && ch !== "!" && ch !== "?") continue;
      const next = s[i + 1];
      const isBoundary = next === undefined || /\s/.test(next);
      if (!isBoundary) continue;
      if (ch === "." && DOTTED_PREFIX.test(s.slice(0, i))) continue;
      return i;
    }
    return -1;
  };

  if (text.length > 0) {
    const endsCleanly =
      /[.!?]$/.test(text) &&
      !(text.endsWith(".") && DOTTED_PREFIX.test(text.slice(0, -1)));

    if (!endsCleanly) {
      const lastEnd = findLastTrueSentenceEnd(text);
      if (lastEnd >= Math.floor(text.length * 0.35)) {
        text = text.slice(0, lastEnd + 1).trim();
      }
    }
  }

  // Never return empty text or raw NONE_FOUND
  if (!text || text.length < 8) {
    if (wasNoneFound) {
      return NONE_FOUND_FALLBACK_REPLY;
    }
    throw new Error("Empty or sanitized-out completion from Neural SLM.");
  }

  return text;
}

/**
 * Runs single-turn grounded inference using wllama v4's native createChatCompletion
 * so <|im_start|> and <|im_end|> are tokenized as real ChatML control token IDs (1 & 2)
 * via the GGUF's embedded chat template, never as plain text.
 */
export async function generateNeuralSlmReply(
  userMessage: string,
  retrievedContextOrNoneFound: string
): Promise<string> {
  if (!wllamaInstance?.isModelLoaded()) {
    throw new Error("Neural SLM is not loaded.");
  }

  const isNoneFound = retrievedContextOrNoneFound.trim() === "NONE_FOUND";
  const userContent = `[CONTEXT]\n${retrievedContextOrNoneFound}\n\n[QUESTION]\n${userMessage}`;

  let rawText = "";

  // Primary path: native createChatCompletion (single-turn, real ChatML control tokens)
  try {
    const chatRes = await wllamaInstance.createChatCompletion({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userContent },
      ],
      max_tokens: 200,
      temperature: 0.1,
      cache_prompt: false,
      stream: false,
    });
    rawText = chatRes.choices?.[0]?.message?.content ?? "";
  } catch {
    // Fallback path: raw completion with explicit stop tokens if chat template is absent
    const rawPrompt =
      `<|im_start|>system\n${SYSTEM_PROMPT}<|im_end|>\n` +
      `<|im_start|>user\n${userContent}<|im_end|>\n` +
      `<|im_start|>assistant\n`;

    const rawRes = await wllamaInstance.createCompletion({
      prompt: rawPrompt,
      max_tokens: 200,
      temperature: 0.1,
      stop: ["<|im_end|>", "<|im_start|>"],
      stream: false,
    });
    rawText = rawRes.choices?.[0]?.text ?? "";
  }

  return sanitizeSlmOutput(rawText, isNoneFound);
}
