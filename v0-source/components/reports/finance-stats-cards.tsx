"use client"

import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Wallet,
  Receipt,
} from "lucide-react"

const stats = [
  {
    title: "总收入",
    value: "¥528,640",
    change: "+22.5%",
    changeType: "positive" as const,
    description: "较上月",
    icon: DollarSign,
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    title: "总支出",
    value: "¥386,280",
    change: "+8.3%",
    changeType: "negative" as const,
    description: "较上月",
    icon: CreditCard,
    color: "bg-red-500/10 text-red-500",
  },
  {
    title: "净利润",
    value: "¥142,360",
    change: "+35.2%",
    changeType: "positive" as const,
    description: "较上月",
    icon: TrendingUp,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "利润率",
    value: "26.9%",
    change: "+4.8%",
    changeType: "positive" as const,
    description: "较上月",
    icon: Wallet,
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    title: "应收账款",
    value: "¥89,520",
    change: "-12.3%",
    changeType: "positive" as const,
    description: "较上月",
    icon: Receipt,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "应付账款",
    value: "¥45,680",
    change: "-5.6%",
    changeType: "positive" as const,
    description: "较上月",
    icon: TrendingDown,
    color: "bg-cyan-500/10 text-cyan-500",
  },
]

export function FinanceStatsCards() {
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
