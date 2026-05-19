"use client"

import {
  Package,
  TrendingUp,
  Clock,
  DollarSign,
  Truck,
  AlertTriangle,
} from "lucide-react"

const stats = [
  {
    title: "总运单量",
    value: "1,234",
    change: "+18.2%",
    changeType: "positive" as const,
    description: "较上周",
    icon: Package,
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    title: "平均配送时效",
    value: "2.4",
    unit: "小时",
    change: "-12.5%",
    changeType: "positive" as const,
    description: "较上周",
    icon: Clock,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "运输成本",
    value: "¥86,420",
    change: "-5.3%",
    changeType: "positive" as const,
    description: "较上周",
    icon: DollarSign,
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    title: "车辆利用率",
    value: "87.6%",
    change: "+3.8%",
    changeType: "positive" as const,
    description: "较上周",
    icon: Truck,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "准时送达率",
    value: "96.8%",
    change: "+2.1%",
    changeType: "positive" as const,
    description: "较上周",
    icon: TrendingUp,
    color: "bg-cyan-500/10 text-cyan-500",
  },
  {
    title: "异常订单",
    value: "23",
    change: "-8",
    changeType: "positive" as const,
    description: "较上周",
    icon: AlertTriangle,
    color: "bg-red-500/10 text-red-500",
  },
]

export function ReportStatsCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="p-4 rounded-xl bg-[#141414] border border-[#1f1f1f]"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#888]">{stat.title}</span>
            <div className={`p-2 rounded-lg ${stat.color}`}>
              <stat.icon className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-white">{stat.value}</span>
            {stat.unit && <span className="text-sm text-[#888]">{stat.unit}</span>}
          </div>
          <div className="flex items-center gap-1 mt-2">
            <span
              className={`text-xs font-medium ${
                stat.changeType === "positive"
                  ? "text-emerald-500"
                  : "text-red-500"
              }`}
            >
              {stat.change}
            </span>
            <span className="text-xs text-[#666]">{stat.description}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
