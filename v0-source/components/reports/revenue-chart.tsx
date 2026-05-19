"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const revenueData = [
  { month: "1月", income: 420000, expense: 318000 },
  { month: "2月", income: 385000, expense: 295000 },
  { month: "3月", income: 468000, expense: 342000 },
  { month: "4月", income: 512000, expense: 378000 },
  { month: "5月", income: 528640, expense: 386280 },
  { month: "6月", income: 495000, expense: 358000 },
]

export function RevenueChart() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">收支统计</h3>
          <p className="text-sm text-[#666]">近6个月收入与支出对比</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-emerald-500" />
            <span className="text-sm text-[#888]">收入</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-red-400" />
            <span className="text-sm text-[#888]">支出</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={revenueData} barGap={8}>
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
            tick={{ fill: "#666", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `${(value / 10000).toFixed(0)}万`}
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
              `¥${value.toLocaleString()}`,
              name === "income" ? "收入" : "支出",
            ]}
          />
          <Bar
            dataKey="income"
            name="income"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
          <Bar
            dataKey="expense"
            name="expense"
            fill="#f87171"
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
