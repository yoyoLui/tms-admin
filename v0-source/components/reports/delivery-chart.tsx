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

const deliveryData = [
  { date: "周一", delivered: 156, pending: 24, delayed: 8 },
  { date: "周二", delivered: 178, pending: 18, delayed: 5 },
  { date: "周三", delivered: 189, pending: 22, delayed: 12 },
  { date: "周四", delivered: 165, pending: 28, delayed: 6 },
  { date: "周五", delivered: 198, pending: 15, delayed: 9 },
  { date: "周六", delivered: 210, pending: 20, delayed: 4 },
  { date: "周日", delivered: 138, pending: 12, delayed: 3 },
]

export function DeliveryChart() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f] h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">配送数据统计</h3>
          <p className="text-sm text-[#666]">本周每日配送情况分析</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-emerald-500" />
            <span className="text-sm text-[#888]">已送达</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-blue-500" />
            <span className="text-sm text-[#888]">待配送</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-red-500" />
            <span className="text-sm text-[#888]">延迟</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={deliveryData} barGap={4}>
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
          <Bar
            dataKey="delivered"
            name="已送达"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="pending"
            name="待配送"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="delayed"
            name="延迟"
            fill="#ef4444"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
