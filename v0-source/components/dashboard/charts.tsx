"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const orderTrendData = [
  { date: "01/09", total: 45, completed: 38 },
  { date: "01/10", total: 52, completed: 42 },
  { date: "01/11", total: 68, completed: 55 },
  { date: "01/12", total: 55, completed: 48 },
  { date: "01/13", total: 72, completed: 62 },
  { date: "01/14", total: 65, completed: 58 },
  { date: "01/15", total: 78, completed: 70 },
]

export function OrderTrendChart() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">订单趋势</h3>
          <p className="text-sm text-[#666]">近7天订单数量统计</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-sm text-[#888]">总订单</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-sm text-[#888]">已完成</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={orderTrendData}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1f1f1f"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fill: "#666", fontSize: 12 }}
            axisLine={{ stroke: "#1f1f1f" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#666", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            domain={[0, 100]}
            ticks={[20, 40, 60, 80]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid #2a2a2a",
              borderRadius: "8px",
              color: "#fff",
            }}
            labelStyle={{ color: "#888" }}
          />
          <Line
            type="monotone"
            dataKey="total"
            name="总订单"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#10b981" }}
          />
          <Line
            type="monotone"
            dataKey="completed"
            name="已完成"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#3b82f6" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
