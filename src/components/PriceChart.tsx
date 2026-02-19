"use client";

import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from "recharts";
import { Market } from "@/lib/markets";

type Props = { market: Market; height?: number };

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#e8ebf0] rounded-lg px-3 py-2 text-xs shadow-lg">
      <p className="text-[#5e6673] mb-0.5">{formatTime(label)}</p>
      <p className="font-bold text-[#1c202b]">{payload[0].value}¢</p>
    </div>
  );
}

export default function PriceChart({ market, height = 220 }: Props) {
  const data = market.history.slice(-60).map((h) => ({ time: h.time, price: h.price }));
  const isUp = (data.at(-1)?.price ?? 0) >= (data[0]?.price ?? 0);
  const color = isUp ? "#16a34a" : "#dc2626";
  const gradId = `grad-${market.id}`;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.15} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="time"
          tickFormatter={formatTime}
          tick={{ fill: "#9ca3af", fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          domain={["auto", "auto"]}
          tick={{ fill: "#9ca3af", fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v}¢`}
        />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine y={50} stroke="#e8ebf0" strokeDasharray="4 4" />
        <Area
          type="monotone"
          dataKey="price"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradId})`}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
