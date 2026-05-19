"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const regionData = [
  { name: "华东地区", value: 420, color: "#10b981" },
  { name: "华南地区", value: 310, color: "#3b82f6" },
  { name: "华北地区", value: 280, color: "#f59e0b" },
  { name: "西南地区", value: 150, color: "#8b5cf6" },
  { name: "其他地区", value: 74, color: "#6b7280" },
]

const total = regionData.reduce((sum, item) => sum + item.value, 0)

export function RegionDistribution() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f] h-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">区域分布</h3>
        <p className="text-sm text-[#666]">各区域订单占比</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={regionData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {regionData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid #2a2a2a",
              borderRadius: "8px",
              color: "#fff",
            }}
            formatter={(value: number) => [`${value} 单`, "订单数"]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-3 mt-4">
        {regionData.map((region) => (
          <div key={region.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: region.color }}
              />
              <span className="text-sm text-[#888]">{region.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-white">
                {region.value}
              </span>
              <span className="text-xs text-[#666] w-12 text-right">
                {((region.value / total) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
