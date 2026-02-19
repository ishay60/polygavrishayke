"use client";

import { Market } from "@/lib/markets";

type Props = { market: Market };

function generateOrders(side: "yes" | "no", basePrice: number) {
  return Array.from({ length: 6 }, (_, i) => ({
    price: Math.round(
      Math.max(
        1,
        Math.min(
          99,
          side === "yes"
            ? basePrice - 1 - i * 1.5
            : 100 - basePrice + 1 + i * 1.5
        )
      ) * 10
    ) / 10,
    shares: Math.floor(Math.random() * 8000) + 500,
  }));
}

export default function OrderBook({ market }: Props) {
  const yesOrders = generateOrders("yes", market.yesPrice);
  const noOrders  = generateOrders("no", market.yesPrice);

  return (
    <div className="bg-white border border-[#e8ebf0] rounded-xl p-4">
      <h3 className="text-sm font-bold text-[#1c202b] mb-3">Order Book</h3>
      <div className="grid grid-cols-2 gap-4">
        {/* YES */}
        <div>
          <div className="flex justify-between text-xs text-[#5e6673] mb-2 px-1">
            <span>Price (YES)</span>
            <span>Shares</span>
          </div>
          {yesOrders.map((o, i) => (
            <div key={i} className="relative flex justify-between text-xs py-0.5 px-1 rounded">
              <div
                className="absolute inset-0 bg-green-100 rounded"
                style={{ width: `${Math.min(100, (o.shares / 8500) * 100)}%` }}
              />
              <span className="text-green-600 font-medium relative z-10">{o.price}¢</span>
              <span className="text-[#5e6673] relative z-10">{o.shares.toLocaleString()}</span>
            </div>
          ))}
        </div>

        {/* NO */}
        <div>
          <div className="flex justify-between text-xs text-[#5e6673] mb-2 px-1">
            <span>Price (NO)</span>
            <span>Shares</span>
          </div>
          {noOrders.map((o, i) => (
            <div key={i} className="relative flex justify-between text-xs py-0.5 px-1 rounded">
              <div
                className="absolute inset-0 bg-red-100 rounded"
                style={{ width: `${Math.min(100, (o.shares / 8500) * 100)}%` }}
              />
              <span className="text-red-500 font-medium relative z-10">{o.price}¢</span>
              <span className="text-[#5e6673] relative z-10">{o.shares.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
