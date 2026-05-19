"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const costData = [
  { name: "燃油费", value: 125680, percent: 32.5 },
  { name: "人工成本", value: 98540, percent: 25.5 },
  { name: "车辆维护", value: 62320, percent: 16.1 },
  { name: "路桥费", value: 48760, percent: 12.6 },
  { name: "保险费用", value: 30580, percent: 7.9 },
  { name: "其他", value: 20400, percent: 5.4 },
]

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899", "#6b7280"]

export function CostBreakdown() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f] h-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">成本构成</h3>
        <p className="text-sm text-[#666]">本月各项成本占比</p>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={costData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={2}
            dataKey="value"
          >
            {costData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid #2a2a2a",
              borderRadius: "8px",
              color: "#fff",
            }}
            formatter={(value: number) => [`¥${value.toLocaleString()}`, "金额"]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-2 mt-4">
        {costData.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: COLORS[index] }}
            />
            <span className="text-xs text-[#888] truncate">{item.name}</span>
            <span className="text-xs text-white ml-auto">{item.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
