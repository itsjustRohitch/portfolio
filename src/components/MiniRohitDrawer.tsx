"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Terminal, ShieldCheck } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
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
        "Hey—I'm Mini Rohit, running 100% on a local zero-key BM25 grounded engine over my verified repos and architecture notes. Ask me about ResourceScout, Job-Scout, Stylist AI, Steam Recommender, AInsights R&D, or my tech stack.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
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
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply as string,
        },
      ]);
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
            <div className="flex items-center justify-between border-b-[3px] border-[#0A0A0A] bg-[#EBF3EB] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border-[2px] border-[#0A0A0A] bg-[#B8FF00]">
                  <Terminal className="h-4 w-4 text-[#0A0A0A]" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-[#0A0A0A]">
                    Mini Rohit
                  </h2>
                  <div className="mt-0.5 inline-flex items-center gap-1 border border-[#0A0A0A] bg-[#FAFAF7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#14532D]">
                    <ShieldCheck className="h-3 w-3 shrink-0 text-[#FF5C00]" aria-hidden="true" />
                    <span>GROUNDED BM25 ENGINE // ZERO-KEY LOCAL RAG</span>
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
                    {msg.role === "user" ? "YOU" : "MINI ROHIT"}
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
                    MINI ROHIT
                  </span>
                  <div className="border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-3.5 py-2 font-mono text-xs font-bold text-[#0A0A0A]">
                    RETRIEVING GROUNDED CONTEXT...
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
                placeholder="Ask about projects, RAG, FAISS..."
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
