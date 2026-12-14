"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Terminal, ShieldCheck, Zap, Cpu } from "lucide-react";
import {
  buildUnlistedInfraReply,
  detectUnlistedInfraTool,
  retrieveSlmContext,
} from "@/lib/portfolioKnowledge";
import {
  generateNeuralSlmReply,
  isNeuralSlmLoaded,
  loadNeuralSlm,
  NONE_FOUND_FALLBACK_REPLY,
} from "@/lib/wllamaClient";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  engine?: "bm25" | "slm";
}

interface MiniRohitDrawerProps {
  open: boolean;
  onClose: () => void;
}

const STARTER_PROMPTS = [
  "How does ResourceScout stop fake URLs?",
  "Explain Job-Scout's 70-pt filter",
  "How does Stylist AI rank outfits?",
  "What did you learn from AInsights?",
];

export function MiniRohitDrawer({ open, onClose }: MiniRohitDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hey—I'm Mini Rohit, running on a zero-latency BM25 grounded engine by default. You can also load my custom fine-tuned SmolLM2-135M (99 MB Q4_K_M GGUF) right inside your browser via WebAssembly!",
      engine: "bm25",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // In-browser Neural SLM state
  const [slmStatus, setSlmStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >(() => (isNeuralSlmLoaded() ? "ready" : "idle"));
  const [slmProgress, setSlmProgress] = useState(0);
  const [useNeuralSlm, setUseNeuralSlm] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (isNeuralSlmLoaded()) {
      setSlmStatus("ready");
      setSlmProgress(100);
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 180);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleLoadNeuralSlm = async () => {
    if (slmStatus === "loading") return;
    if (slmStatus === "ready") {
      setUseNeuralSlm((prev) => !prev);
      return;
    }

    setError(null);
    setSlmStatus("loading");
    setSlmProgress(0);

    try {
      await loadNeuralSlm((pct) => setSlmProgress(pct));
      setSlmStatus("ready");
      setSlmProgress(100);
      setUseNeuralSlm(true);
      setMessages((prev) => [
        ...prev,
        {
          id: `slm-ready-${Date.now()}`,
          role: "assistant",
          content:
            "Neural SLM loaded & cached in browser! My fine-tuned SmolLM2-135M (Q4_K_M GGUF) is now running client-side via WebAssembly over retrieved BM25 [CONTEXT].",
          engine: "slm",
        },
      ]);
    } catch {
      setSlmStatus("error");
      setUseNeuralSlm(false);
      setError(
        "Could not load browser WASM model—staying on instant Grounded BM25 Engine."
      );
    }
  };

  const fetchBm25Fallback = async (
    trimmed: string,
    historySnapshot: { role: "user" | "assistant"; content: string }[]
  ): Promise<string | null> => {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: trimmed,
        history: historySnapshot,
      }),
    });

    const data = (await res.json()) as {
      reply?: string;
      error?: string;
    };

    if (!res.ok || !data.reply) {
      setError(data.error || "Mini Rohit is temporarily unavailable.");
      return null;
    }

    return data.reply;
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const historySnapshot = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Unlisted adjacent cloud/infra tool boundary check (runs before wllama so 135M never contradicts itself)
      const unlistedInfra = detectUnlistedInfraTool(trimmed);
      if (unlistedInfra) {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: buildUnlistedInfraReply(unlistedInfra),
            engine: useNeuralSlm && slmStatus === "ready" ? "slm" : "bm25",
          },
        ]);
        return;
      }

      // Path A: In-browser Neural SLM (single-turn grounded ChatML via wllama)
      if (useNeuralSlm && slmStatus === "ready" && isNeuralSlmLoaded()) {
        const slmCtx = retrieveSlmContext(trimmed, historySnapshot);
        try {
          const slmReply = await generateNeuralSlmReply(
            trimmed,
            slmCtx.context
          );
          const safeReply =
            !slmReply || slmReply.trim() === "NONE_FOUND"
              ? NONE_FOUND_FALLBACK_REPLY
              : slmReply;
          setMessages((prev) => [
            ...prev,
            {
              id: `assistant-${Date.now()}`,
              role: "assistant",
              content: safeReply,
              engine: "slm",
            },
          ]);
          return;
        } catch {
          // If BM25 already determined NONE_FOUND, return polite refusal without leaking raw token
          if (slmCtx.refused) {
            setMessages((prev) => [
              ...prev,
              {
                id: `assistant-${Date.now()}`,
                role: "assistant",
                content: NONE_FOUND_FALLBACK_REPLY,
                engine: "slm",
              },
            ]);
            return;
          }
          // Otherwise fall back cleanly to instant /api/chat BM25
          setError(
            "WASM inference hit an error—fell back cleanly to Grounded BM25."
          );
        }
      }

      // Path B: Default instant <5ms /api/chat BM25 grounded retrieval
      const bm25Reply = await fetchBm25Fallback(trimmed, historySnapshot);
      if (bm25Reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: bm25Reply,
            engine: "bm25",
          },
        ]);
      }
    } catch {
      setError("Network error reaching /api/chat. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mini Rohit Grounded Portfolio Assistant"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0A]/60 backdrop-blur-[2px]"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l-[3px] border-[#0A0A0A] bg-[#FAFAF7] shadow-[-6px_0px_0px_#0A0A0A]"
          >
            {/* Header */}
            <div className="border-b-[3px] border-[#0A0A0A] bg-[#EBF3EB] px-4 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border-[2px] border-[#0A0A0A] bg-[#B8FF00]">
                    <Terminal
                      className="h-4 w-4 text-[#0A0A0A]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold text-[#0A0A0A]">
                      Mini Rohit
                    </h2>
                    <div className="mt-0.5 inline-flex items-center gap-1 border border-[#0A0A0A] bg-[#FAFAF7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#14532D]">
                      <ShieldCheck
                        className="h-3 w-3 shrink-0 text-[#FF5C00]"
                        aria-hidden="true"
                      />
                      <span>
                        {useNeuralSlm && slmStatus === "ready"
                          ? "NEURAL SLM // SMOLLM2-135M (WASM)"
                          : "GROUNDED BM25 ENGINE // ZERO-KEY LOCAL RAG"}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Mini Rohit"
                  className="brutal-btn bg-[#FAFAF7] p-1.5 text-[#0A0A0A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Compact Neural SLM Loader / Mode Toggle Bar */}
              <div className="mt-3 flex items-center justify-between gap-2 border-t-[2px] border-[#0A0A0A]/20 pt-2.5">
                {slmStatus === "loading" ? (
                  <div className="w-full">
                    <div className="mb-1 flex items-center justify-between font-mono text-[10px] font-bold text-[#0A0A0A]">
                      <span className="inline-flex items-center gap-1">
                        <Cpu
                          className="h-3 w-3 animate-pulse text-[#FF5C00]"
                          aria-hidden="true"
                        />
                        DOWNLOADING Q4_K_M GGUF TO BROWSER...
                      </span>
                      <span>{slmProgress}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden border-[2px] border-[#0A0A0A] bg-[#FAFAF7]">
                      <div
                        className="h-full bg-[#FF5C00] transition-all duration-150"
                        style={{ width: `${slmProgress}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleLoadNeuralSlm()}
                    className={`flex w-full items-center justify-between gap-2 border-[2px] border-[#0A0A0A] px-2.5 py-1.5 font-mono text-[11px] font-bold shadow-[2px_2px_0px_#0A0A0A] transition-transform hover:-translate-y-0.5 ${
                      slmStatus === "ready" && useNeuralSlm
                        ? "bg-[#B8FF00] text-[#0A0A0A]"
                        : "bg-[#FAFAF7] text-[#0A0A0A] hover:bg-[#B8FF00]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Zap
                        className="h-3.5 w-3.5 text-[#FF5C00]"
                        aria-hidden="true"
                      />
                      {slmStatus === "ready"
                        ? useNeuralSlm
                          ? "NEURAL SLM ACTIVE (CLICK FOR BM25)"
                          : "SWITCH TO NEURAL SLM (CACHED)"
                        : "⚡ Load Neural SLM (99 MB)"}
                    </span>
                    <span className="border border-[#0A0A0A] bg-[#EBF3EB] px-1.5 py-0.5 text-[9px] text-[#14532D]">
                      {slmStatus === "ready" ? "CACHED" : "WASM"}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <span className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A]/60">
                    {msg.role === "user"
                      ? "YOU"
                      : msg.engine === "slm"
                      ? "MINI ROHIT · SMOLLM2-135M"
                      : "MINI ROHIT · BM25"}
                  </span>
                  <div
                    className={`max-w-[90%] whitespace-pre-line border-[2px] border-[#0A0A0A] px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#FF5C00] font-medium text-[#FAFAF7] shadow-[3px_3px_0px_#0A0A0A]"
                        : "bg-[#EBF3EB] text-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex flex-col items-start">
                  <span className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A]/60">
                    {useNeuralSlm && slmStatus === "ready"
                      ? "MINI ROHIT · SMOLLM2-135M"
                      : "MINI ROHIT · BM25"}
                  </span>
                  <div className="border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-3.5 py-2 font-mono text-xs font-bold text-[#0A0A0A]">
                    {useNeuralSlm && slmStatus === "ready"
                      ? "RUNNING IN-BROWSER WASM INFERENCE..."
                      : "RETRIEVING GROUNDED CONTEXT..."}
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="border-[2px] border-[#0A0A0A] bg-[#FF5C00]/15 p-3 font-mono text-xs font-bold text-[#0A0A0A]"
                >
                  {error}
                </div>
              )}
            </div>

            {/* 4 One-Click Neo-Brutalist Starter Prompt Chips */}
            <div className="border-t-[2px] border-[#0A0A0A] bg-[#EBF3EB]/80 px-4 py-2.5">
              <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#14532D]">
                QUICK PROMPTS
              </p>
              <div className="flex flex-wrap gap-1.5">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(prompt)}
                    className="border-[2px] border-[#0A0A0A] bg-[#FAFAF7] px-2.5 py-1 text-left font-mono text-[11px] font-bold text-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] transition-transform hover:-translate-y-0.5 hover:bg-[#B8FF00] disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t-[3px] border-[#0A0A0A] bg-[#FAFAF7] p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={400}
                placeholder="Ask about projects, LoRA, GGUF, FAISS..."
                aria-label="Ask Mini Rohit a question"
                className="flex-1 border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-[#0A0A0A]/50 focus:bg-[#FAFAF7] focus:outline-none focus:ring-2 focus:ring-[#FF5C00]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="brutal-btn bg-[#FF5C00] px-3.5 py-2 text-xs text-[#FAFAF7] disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
