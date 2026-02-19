"use client";

import { Market } from "@/lib/markets";

type Props = { markets: Market[] };

export default function LiveTicker({ markets }: Props) {
  const items = [...markets, ...markets];

  return (
    <div className="bg-[#f5f7fa] border-b border-[#e8ebf0] overflow-hidden py-2">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {items.map((m, i) => {
          const isUp = m.change24h >= 0;
          return (
            <span key={`${m.id}-${i}`} className="inline-flex items-center gap-2 text-xs shrink-0">
              <span className="text-[#5e6673] max-w-[200px] truncate">
                {m.question.slice(0, 42)}…
              </span>
              <span className={`font-bold ${isUp ? "text-green-600" : "text-red-500"}`}>
                {m.yesPrice}¢
              </span>
              <span className={isUp ? "text-green-600" : "text-red-500"}>
                {isUp ? "▲" : "▼"}{Math.abs(m.change24h)}
              </span>
              <span className="text-[#d1d5db]">|</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
