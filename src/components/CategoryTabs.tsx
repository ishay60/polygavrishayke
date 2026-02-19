"use client";

import { TrendingUp, Zap, Sparkles } from "lucide-react";

const TABS = [
  { id: "trending", label: "Trending", icon: TrendingUp, highlight: true },
  { id: "live", label: "Live", icon: Zap, highlight: true },
  { id: "new", label: "New", icon: Sparkles, highlight: true },
  { id: "sep", label: "", icon: null, sep: true },
  { id: "physics", label: "Physics" },
  { id: "social", label: "Social" },
  { id: "cosmic", label: "Cosmic" },
  { id: "bio", label: "Biological" },
  { id: "phil", label: "Philosophical" },
  { id: "finance", label: "Financial" },
  { id: "culinary", label: "Culinary" },
  { id: "sports", label: "Sports" },
  { id: "science", label: "Science" },
  { id: "random", label: "Random" },
] as const;

type Props = {
  active: string;
  onChange: (id: string) => void;
};

export default function CategoryTabs({ active, onChange }: Props) {
  return (
    <div className="bg-white border-b border-[#e8ebf0] sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar py-0">
          {TABS.map((tab) => {
            if ("sep" in tab && tab.sep) {
              return (
                <div key="sep" className="w-px h-5 bg-[#e8ebf0] mx-2 shrink-0" />
              );
            }
            const Icon = ("icon" in tab ? tab.icon : null) ?? null;
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors shrink-0 ${
                  isActive
                    ? "border-[#1652f0] text-[#1652f0]"
                    : "border-transparent text-[#5e6673] hover:text-[#1c202b] hover:border-[#e8ebf0]"
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
