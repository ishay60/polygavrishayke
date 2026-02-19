"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Plus, SlidersHorizontal, Search, Bookmark, ChevronRight } from "lucide-react";
import MarketCard from "@/components/MarketCard";
import LiveTicker from "@/components/LiveTicker";
import CreateMarketModal from "@/components/CreateMarketModal";
import CategoryTabs from "@/components/CategoryTabs";
import { Market } from "@/lib/markets";

// ── topic pills (fun, Polymarket-style) ──────────────────────────────────────
const TOPIC_PILLS = [
  "All",
  "Cats",
  "Space",
  "Food",
  "Existential",
  "Animals",
  "Finance",
  "Weather",
  "Ghosts",
  "AI",
  "Physics",
  "Dreams",
  "Socks",
];

export default function HomePage() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [activeTab, setActiveTab] = useState("trending");
  const [activePill, setActivePill] = useState("All");
  const [createOpen, setCreateOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchMarkets = useCallback(async () => {
    try {
      const res = await fetch("/api/markets/tick", { cache: "no-store" });
      const data: Market[] = await res.json();
      setMarkets(data);
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMarkets();
  }, [fetchMarkets]);

  // Filter logic: activeTab drives category filter, activePill drives topic
  const displayed = markets.filter((m) => {
    // Tab filter
    if (activeTab === "trending" && !m.trending) return false;
    if (activeTab === "live" && !m.trending) return false;
    if (activeTab === "new") {
      const isNew = Date.now() - m.createdAt < 1000 * 60 * 60 * 24 * 3;
      if (!isNew) return false;
    }
    const catTabs: Record<string, string> = {
      physics: "Physics", social: "Social", cosmic: "Cosmic",
      bio: "Biological", phil: "Philosophical", finance: "Financial",
      culinary: "Culinary", sports: "Sports", science: "Science", random: "Random",
    };
    if (catTabs[activeTab] && m.category !== catTabs[activeTab]) return false;

    // Pill filter (loose keyword match)
    if (activePill !== "All") {
      const keyword = activePill.toLowerCase();
      const inQ = m.question.toLowerCase().includes(keyword);
      const inCat = m.category.toLowerCase().includes(keyword);
      if (!inQ && !inCat) return false;
    }

    return true;
  });

  // If tab filter yields nothing, show all (so the page is never empty)
  const visibleMarkets = displayed.length > 0 ? displayed : markets;

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Live ticker */}
      {markets.length > 0 && <LiveTicker markets={markets} />}

      {/* Category tabs */}
      <CategoryTabs active={activeTab} onChange={setActiveTab} />

      <div className="max-w-7xl mx-auto px-4 py-5">
        {/* Topic pills row */}
        <div className="flex items-center gap-2 mb-5">
          {/* Scrollable pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto flex-1 no-scrollbar">
            {TOPIC_PILLS.map((pill) => (
              <button
                key={pill}
                onClick={() => setActivePill(pill)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  activePill === pill
                    ? "bg-[#1652f0] border-[#1652f0] text-white"
                    : "bg-white border-[#e8ebf0] text-[#5e6673] hover:border-[#1652f0] hover:text-[#1652f0]"
                }`}
              >
                {pill}
              </button>
            ))}
            <button className="shrink-0 p-1.5 text-[#5e6673] hover:text-[#1c202b]">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right action icons */}
          <div className="flex items-center gap-1 shrink-0">
            <button className="p-2 text-[#5e6673] hover:text-[#1c202b] hover:bg-white rounded-lg transition-colors border border-transparent hover:border-[#e8ebf0]">
              <Search className="w-4 h-4" />
            </button>
            <button className="p-2 text-[#5e6673] hover:text-[#1c202b] hover:bg-white rounded-lg transition-colors border border-transparent hover:border-[#e8ebf0]">
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            <button className="p-2 text-[#5e6673] hover:text-[#1c202b] hover:bg-white rounded-lg transition-colors border border-transparent hover:border-[#e8ebf0]">
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCreateOpen(true)}
              className="flex items-center gap-1.5 ml-1 px-4 py-2 bg-[#1652f0] hover:bg-[#1245d6] text-white text-sm font-bold rounded-full transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create
            </button>
          </div>
        </div>

        {/* Market grid — 4 columns like Polymarket */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white border border-[#e8ebf0] rounded-xl h-44 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {visibleMarkets.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))}
          </div>
        )}
      </div>

      <CreateMarketModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => fetchMarkets()}
      />
    </div>
  );
}
