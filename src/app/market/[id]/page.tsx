"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft, TrendingUp, TrendingDown, Clock, Users,
  BarChart2, Share2, Bookmark, Flame,
} from "lucide-react";
import Link from "next/link";
import { Market, formatVolume } from "@/lib/markets";
import PriceChart from "@/components/PriceChart";
import OrderBook from "@/components/OrderBook";
import TradePanel from "@/components/TradePanel";

function timeTill(ts: number): string {
  const diff = ts - Date.now();
  if (diff < 0) return "Market closed";
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `${days}d ${hours}h remaining`;
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${mins}m remaining`;
}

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

export default function MarketPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [market, setMarket] = useState<Market | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchMarket = useCallback(async () => {
    try {
      const res = await fetch("/api/markets/tick", { cache: "no-store" });
      const data: Market[] = await res.json();
      const found = data.find((m) => m.id === id);
      if (found) setMarket(found);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchMarket();
  }, [fetchMarket]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 w-48 bg-[#e8ebf0] rounded mb-6" />
        <div className="h-12 w-full max-w-2xl bg-[#e8ebf0] rounded mb-4" />
        <div className="h-64 bg-[#e8ebf0] rounded-xl" />
      </div>
    );
  }

  if (!market) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-[#5e6673] mb-4">Market not found.</p>
        <Link href="/" className="text-[#1652f0] hover:underline text-sm">
          ← Back to markets
        </Link>
      </div>
    );
  }

  const isUp = market.change24h >= 0;
  const cfg = CAT_ICON[market.category] ?? { emoji: "❓", bg: "#f3f4f6" };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-[#5e6673] hover:text-[#1c202b] mb-5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All Markets
        </button>

        {/* Header */}
        <div className="bg-white border border-[#e8ebf0] rounded-xl p-5 mb-5">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: cfg.bg }}
            >
              {cfg.emoji}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#f5f7fa] text-[#5e6673] border border-[#e8ebf0]">
                  {market.category}
                </span>
                {market.trending && (
                  <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#fff7ed] text-orange-500 border border-orange-100">
                    <Flame className="w-3 h-3" />
                    Trending
                  </span>
                )}
                <span className="flex items-center gap-1 text-xs text-[#5e6673]">
                  <Clock className="w-3 h-3" />
                  {timeTill(market.closesAt)}
                </span>
              </div>

              <h1 className="text-xl md:text-2xl font-bold text-[#1c202b] leading-snug mb-3">
                {market.question}
              </h1>

              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1.5 text-sm text-[#5e6673] hover:text-[#1c202b] transition-colors">
                  <Share2 className="w-4 h-4" /> Share
                </button>
                <button className="flex items-center gap-1.5 text-sm text-[#5e6673] hover:text-[#1c202b] transition-colors">
                  <Bookmark className="w-4 h-4" /> Watch
                </button>
              </div>
            </div>
          </div>

          {/* Price bar */}
          <div className="mt-5">
            <div className="flex items-end gap-4 mb-3">
              <div>
                <p className="text-xs text-[#5e6673] mb-1">Current probability</p>
                <div className="flex items-end gap-2">
                  <motion.span key={market.yesPrice} className="text-4xl font-bold text-[#1c202b]">
                    {market.yesPrice}<span className="text-xl text-[#9ca3af]">¢</span>
                  </motion.span>
                  <span className={`flex items-center gap-1 text-sm font-semibold mb-0.5 ${isUp ? "text-green-600" : "text-red-500"}`}>
                    {isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {isUp ? "+" : ""}{market.change24h}¢ today
                  </span>
                </div>
              </div>
              <div className="hidden sm:block text-right ml-auto">
                <p className="text-xs text-[#5e6673] mb-1">No price</p>
                <span className="text-2xl font-bold text-red-500">{Math.round(100 - market.yesPrice)}¢</span>
              </div>
            </div>

            <div className="flex gap-0.5 mb-1 h-1.5 rounded-full overflow-hidden bg-[#fee2e2]">
              <motion.div
                className="h-full bg-green-500 rounded-full"
                animate={{ width: `${market.yesPrice}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-green-600 font-semibold">Yes {market.yesPrice}%</span>
              <span className="text-red-500 font-semibold">No {Math.round(100 - market.yesPrice)}%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left: chart + stats + order book */}
          <div className="lg:col-span-2 space-y-4">
            {/* Chart */}
            <div className="bg-white border border-[#e8ebf0] rounded-xl p-5">
              <h3 className="text-sm font-bold text-[#1c202b] mb-4">Price History</h3>
              <PriceChart market={market} height={220} />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Volume", value: formatVolume(market.volume), icon: BarChart2 },
                { label: "Liquidity", value: formatVolume(market.liquidity), icon: TrendingUp },
                { label: "Traders", value: Math.floor(market.volume / 420).toLocaleString(), icon: Users },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-white border border-[#e8ebf0] rounded-xl p-4">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon className="w-3.5 h-3.5 text-[#9ca3af]" />
                    <span className="text-xs text-[#5e6673]">{label}</span>
                  </div>
                  <p className="text-lg font-bold text-[#1c202b]">{value}</p>
                </div>
              ))}
            </div>

            {/* Order book */}
            <OrderBook market={market} />
          </div>

          {/* Right: trade panel */}
          <div>
            <TradePanel market={market} />
          </div>
        </div>
      </div>
    </div>
  );
}
