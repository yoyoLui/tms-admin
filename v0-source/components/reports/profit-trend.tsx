"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const profitData = [
  { month: "1月", profit: 102000, rate: 24.3 },
  { month: "2月", profit: 90000, rate: 23.4 },
  { month: "3月", profit: 126000, rate: 26.9 },
  { month: "4月", profit: 134000, rate: 26.2 },
  { month: "5月", profit: 142360, rate: 26.9 },
  { month: "6月", profit: 137000, rate: 27.7 },
]

export function ProfitTrend() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">利润趋势</h3>
          <p className="text-sm text-[#666]">近6个月净利润与利润率变化</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-sm text-[#888]">净利润</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-sm text-[#888]">利润率</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={profitData}>
          <defs>
            <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1f1f1f"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: "#666", fontSize: 12 }}
            axisLine={{ stroke: "#1f1f1f" }}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            tick={{ fill: "#666", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `${(value / 10000).toFixed(0)}万`}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: "#666", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `${value}%`}
            domain={[0, 40]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid #2a2a2a",
              borderRadius: "8px",
              color: "#fff",
            }}
            labelStyle={{ color: "#888" }}
            formatter={(value: number, name: string) => [
              name === "profit" ? `¥${value.toLocaleString()}` : `${value}%`,
              name === "profit" ? "净利润" : "利润率",
            ]}
          />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="profit"
            name="profit"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#colorProfit)"
          />
          <Area
            yAxisId="right"
            type="monotone"
            dataKey="rate"
            name="rate"
            stroke="#f59e0b"
            strokeWidth={2}
            fill="url(#colorRate)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
