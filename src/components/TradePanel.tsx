"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Market } from "@/lib/markets";
import { Zap, TrendingUp } from "lucide-react";

type Props = { market: Market };

export default function TradePanel({ market }: Props) {
  const [side, setSide] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const price  = side === "yes" ? market.yesPrice : 100 - market.yesPrice;
  const shares = amount ? Math.floor((parseFloat(amount) / price) * 100) : 0;
  const maxWin = amount ? (shares * (100 - price)) / 100 : 0;

  function handleTrade() {
    if (!amount) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setAmount(""); }, 2000);
  }

  return (
    <div className="bg-white border border-[#e8ebf0] rounded-xl p-4 sticky top-28">
      <h3 className="text-sm font-bold text-[#1c202b] mb-3">Place Order</h3>

      {/* Yes / No toggle */}
      <div className="flex rounded-xl overflow-hidden border border-[#e8ebf0] mb-4">
        <button
          onClick={() => setSide("yes")}
          className={`flex-1 py-2.5 text-sm font-bold transition-colors ${
            side === "yes"
              ? "bg-[#dcfce7] text-[#15803d] border-r border-[#86efac]"
              : "bg-white text-[#5e6673] hover:bg-[#f5f7fa]"
          }`}
        >
          Yes {market.yesPrice}¢
        </button>
        <button
          onClick={() => setSide("no")}
          className={`flex-1 py-2.5 text-sm font-bold transition-colors ${
            side === "no"
              ? "bg-[#fee2e2] text-[#dc2626]"
              : "bg-white text-[#5e6673] hover:bg-[#f5f7fa]"
          }`}
        >
          No {Math.round(100 - market.yesPrice)}¢
        </button>
      </div>

      {/* Amount */}
      <div className="mb-3">
        <label className="text-xs text-[#5e6673] mb-1 block font-medium">Amount</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af] text-sm font-medium">$</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-[#f5f7fa] border border-[#e8ebf0] rounded-xl pl-7 pr-4 py-2.5 text-sm text-[#1c202b] focus:outline-none focus:border-[#1652f0] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Quick amounts */}
      <div className="flex gap-2 mb-4">
        {[10, 25, 50, 100].map((v) => (
          <button
            key={v}
            onClick={() => setAmount(String(v))}
            className="flex-1 py-1.5 text-xs font-semibold bg-[#f5f7fa] hover:bg-[#e8ebf0] text-[#5e6673] hover:text-[#1c202b] rounded-lg transition-colors border border-[#e8ebf0]"
          >
            ${v}
          </button>
        ))}
      </div>

      {/* Summary */}
      {amount && parseFloat(amount) > 0 && (
        <div className="bg-[#f5f7fa] rounded-xl p-3 mb-4 text-xs space-y-1.5 border border-[#e8ebf0]">
          <div className="flex justify-between">
            <span className="text-[#5e6673]">Shares</span>
            <span className="font-semibold text-[#1c202b]">{shares.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5e6673]">Avg price</span>
            <span className="font-semibold text-[#1c202b]">{price}¢</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5e6673]">Max profit</span>
            <span className="font-semibold text-green-600">+${maxWin.toFixed(2)}</span>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="w-full py-3 bg-[#dcfce7] border border-[#86efac] text-green-600 text-sm font-bold rounded-xl flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            Order placed! (It&apos;s fake but thrilling)
          </motion.div>
        ) : (
          <motion.button
            key="btn"
            onClick={handleTrade}
            className={`w-full py-3 text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors ${
              side === "yes"
                ? "bg-[#1652f0] hover:bg-[#1245d6] text-white"
                : "bg-[#dc2626] hover:bg-[#b91c1c] text-white"
            }`}
          >
            <Zap className="w-4 h-4" />
            Buy {side === "yes" ? "Yes" : "No"}
          </motion.button>
        )}
      </AnimatePresence>

      <p className="text-xs text-center text-[#9ca3af] mt-3">
        Fake market. No real money involved. 🎭
      </p>
    </div>
  );
}
