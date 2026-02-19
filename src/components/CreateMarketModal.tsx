"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/lib/markets";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
};

const PLACEHOLDERS = [
  "Will my cat judge me harder tonight than usual?",
  "Is there a sock lost somewhere with no matching pair?",
  "Will someone, right now, start a sentence they won't finish?",
  "Will gravity remember to work tomorrow?",
  "Is the 4th hotdog in the pack feeling left out?",
];

export default function CreateMarketModal({ open, onClose, onCreated }: Props) {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("Random");
  const [loading, setLoading] = useState(false);
  const placeholder = PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];

  async function handleSubmit() {
    if (question.trim().length < 5) return;
    setLoading(true);
    try {
      await fetch("/api/markets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim(), category }),
      });
      onCreated();
      setQuestion("");
      onClose();
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl border border-[#e8ebf0]"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#1652f0]" />
                <h2 className="text-lg font-bold text-[#1c202b]">Create a Market</h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-[#9ca3af] hover:text-[#5e6673] hover:bg-[#f5f7fa] rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1c202b] mb-1.5">
                Your question <span className="text-[#1652f0]">*</span>
              </label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={placeholder}
                rows={3}
                className="w-full bg-[#f5f7fa] border border-[#e8ebf0] rounded-xl px-4 py-3 text-sm text-[#1c202b] placeholder-[#9ca3af] focus:outline-none focus:border-[#1652f0] focus:bg-white resize-none transition-colors"
              />
              <p className="text-xs text-[#9ca3af] mt-1.5">
                Ask anything — the universe assigns a random probability.
              </p>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-[#1c202b] mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#f5f7fa] border border-[#e8ebf0] rounded-xl px-4 py-2.5 text-sm text-[#1c202b] focus:outline-none focus:border-[#1652f0] transition-colors"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading || question.trim().length < 5}
              className="w-full py-3 bg-[#1652f0] hover:bg-[#1245d6] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <Sparkles className="w-4 h-4" />
              }
              {loading ? "Creating…" : "Let the universe decide"}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
