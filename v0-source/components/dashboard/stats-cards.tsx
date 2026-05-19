"use client"

import {
  Package,
  Truck,
  Users,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "今日订单",
    value: "156",
    change: "+12.5%",
    trend: "up",
    description: "较昨日",
    icon: Package,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    title: "运输中",
    value: "48",
    change: "+8.2%",
    trend: "up",
    description: "较昨日",
    icon: Truck,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-500",
  },
  {
    title: "在线司机",
    value: "32",
    change: "-2.1%",
    trend: "down",
    description: "较昨日",
    icon: Users,
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-500",
  },
  {
    title: "完成率",
    value: "94.5%",
    change: "+3.4%",
    trend: "up",
    description: "较上周",
    icon: TrendingUp,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="flex items-center justify-between p-5 rounded-xl bg-[#141414] border border-[#1f1f1f]"
        >
          <div>
            <p className="text-sm text-[#666] mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span
                className={cn(
                  "text-sm font-medium",
                  stat.trend === "up" ? "text-primary" : "text-red-500"
                )}
              >
                {stat.change}
              </span>
              <span className="text-sm text-[#666]">{stat.description}</span>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center justify-center w-12 h-12 rounded-xl",
              stat.iconBg
            )}
          >
            <stat.icon className={cn("w-6 h-6", stat.iconColor)} />
          </div>
        </div>
      ))}
    </div>
  )
}
