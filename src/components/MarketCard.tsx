"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, Share2 } from "lucide-react";
import { Market, formatVolume } from "@/lib/markets";

// ── Circular gauge (Polymarket-style) ────────────────────────────────────────
function CircleGauge({ pct }: { pct: number }) {
  const r = 26;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  const color =
    pct >= 65 ? "#16a34a" :
    pct >= 40 ? "#d97706" :
    pct >= 20 ? "#ea580c" :
               "#dc2626";

  return (
    <div className="relative flex items-center justify-center w-[64px] h-[64px] shrink-0">
      <svg
        width="64" height="64"
        viewBox="0 0 64 64"
        className="-rotate-90"
      >
        {/* track */}
        <circle cx="32" cy="32" r={r} fill="none" stroke="#e5e7eb" strokeWidth="4.5" />
        {/* progress */}
        <motion.circle
          cx="32" cy="32" r={r}
          fill="none"
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={circ}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.35 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[13px] font-bold leading-tight text-[#1c202b]">{pct}%</span>
        <span className="text-[9px] text-[#5e6673] leading-tight">chance</span>
      </div>
    </div>
  );
}

// ── Category icon (emoji avatar) ─────────────────────────────────────────────
const CAT_ICON: Record<string, { emoji: string; bg: string }> = {
  Physics:       { emoji: "⚛️",  bg: "#dbeafe" },
  Social:        { emoji: "👥",  bg: "#f3e8ff" },
  Cosmic:        { emoji: "🌌",  bg: "#ede9fe" },
  Biological:    { emoji: "🧬",  bg: "#dcfce7" },
  Philosophical: { emoji: "💭",  bg: "#fef9c3" },
  Financial:     { emoji: "💰",  bg: "#fef3c7" },
  Culinary:      { emoji: "🍴",  bg: "#ffedd5" },
  Sports:        { emoji: "🏆",  bg: "#fee2e2" },
  Random:        { emoji: "🎲",  bg: "#e0f2fe" },
  Science:       { emoji: "🔬",  bg: "#d1fae5" },
};

function CategoryIcon({ category }: { category: string }) {
  const cfg = CAT_ICON[category] ?? { emoji: "❓", bg: "#f3f4f6" };
  return (
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
      style={{ background: cfg.bg }}
    >
      {cfg.emoji}
    </div>
  );
}

// ── Card ─────────────────────────────────────────────────────────────────────
type Props = { market: Market };

export default function MarketCard({ market }: Props) {
  const yesP = market.yesPrice;
  const noP  = Math.round(100 - yesP);

  return (
    <Link href={`/market/${market.id}`}>
      <motion.div
        whileHover={{ y: -1, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
        transition={{ duration: 0.15 }}
        className="bg-white border border-[#e8ebf0] rounded-xl flex flex-col overflow-hidden cursor-pointer"
      >

        {/* Body */}
        <div className="flex items-start gap-3 p-4 pb-3">
          <CategoryIcon category={market.category} />

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#1c202b] leading-snug line-clamp-2">
              {market.question}
            </p>

            {/* Live badge */}
            {market.trending && (
              <div className="flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 pulse-live" />
                <span className="text-[10px] font-medium text-red-500 uppercase tracking-wide">Live</span>
              </div>
            )}
          </div>

          {/* Gauge */}
          <CircleGauge pct={yesP} />
        </div>

        {/* Yes / No buttons */}
        <div className="px-4 pb-3 flex gap-2">
          <motion.button
            key={`yes-${yesP}`}
            className="flex-1 py-2 rounded-lg text-sm font-semibold bg-[#dcfce7] text-[#15803d] hover:bg-[#bbf7d0] transition-colors border border-[#86efac]"
            whileTap={{ scale: 0.97 }}
          >
            Yes&nbsp;{yesP}¢
          </motion.button>
          <motion.button
            key={`no-${noP}`}
            className="flex-1 py-2 rounded-lg text-sm font-semibold bg-[#fee2e2] text-[#dc2626] hover:bg-[#fecaca] transition-colors border border-[#fca5a5]"
            whileTap={{ scale: 0.97 }}
          >
            No&nbsp;{noP}¢
          </motion.button>
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-[#f3f4f6] flex items-center justify-between">
          <span className="text-xs text-[#5e6673]">
            {formatVolume(market.volume)} Vol.
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="text-[#9ca3af] hover:text-[#5e6673] transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="text-[#9ca3af] hover:text-[#5e6673] transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
