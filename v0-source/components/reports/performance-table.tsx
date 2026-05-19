"use client"

import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const performanceData = [
  {
    name: "张三",
    role: "高级司机",
    deliveries: 156,
    onTime: 98.2,
    rating: 4.9,
    trend: "up" as const,
  },
  {
    name: "李四",
    role: "中级司机",
    deliveries: 142,
    onTime: 96.5,
    rating: 4.8,
    trend: "up" as const,
  },
  {
    name: "王五",
    role: "高级司机",
    deliveries: 138,
    onTime: 97.8,
    rating: 4.9,
    trend: "same" as const,
  },
  {
    name: "赵六",
    role: "初级司机",
    deliveries: 98,
    onTime: 94.2,
    rating: 4.6,
    trend: "down" as const,
  },
  {
    name: "陈七",
    role: "中级司机",
    deliveries: 128,
    onTime: 95.8,
    rating: 4.7,
    trend: "up" as const,
  },
]

export function PerformanceTable() {
  const getTrendIcon = (trend: "up" | "down" | "same") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-emerald-500" />
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <Minus className="w-4 h-4 text-[#666]" />
    }
  }

  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f]">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">司机绩效排行</h3>
        <p className="text-sm text-[#666]">本周司机配送绩效TOP5</p>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-12 gap-4 px-3 text-xs text-[#666] font-medium">
          <div className="col-span-3">司机</div>
          <div className="col-span-2 text-center">配送量</div>
          <div className="col-span-4">准时率</div>
          <div className="col-span-2 text-center">评分</div>
          <div className="col-span-1 text-center">趋势</div>
        </div>
        {performanceData.map((driver, index) => (
          <div
            key={driver.name}
            className="grid grid-cols-12 gap-4 items-center px-3 py-3 rounded-lg bg-[#1a1a1a] hover:bg-[#1f1f1f] transition-colors"
          >
            <div className="col-span-3 flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {index + 1}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{driver.name}</p>
                <p className="text-xs text-[#666]">{driver.role}</p>
              </div>
            </div>
            <div className="col-span-2 text-center">
              <span className="text-sm font-medium text-white">
                {driver.deliveries}
              </span>
              <span className="text-xs text-[#666]"> 单</span>
            </div>
            <div className="col-span-4">
              <div className="flex items-center gap-2">
                <Progress
                  value={driver.onTime}
                  className="h-2 bg-[#2a2a2a] flex-1"
                />
                <span className="text-sm text-white w-12 text-right">
                  {driver.onTime}%
                </span>
              </div>
            </div>
            <div className="col-span-2 text-center">
              <span className="text-sm font-medium text-amber-500">
                {driver.rating}
              </span>
            </div>
            <div className="col-span-1 flex justify-center">
              {getTrendIcon(driver.trend)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
