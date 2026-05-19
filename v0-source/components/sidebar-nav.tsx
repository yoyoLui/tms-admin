"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  Truck,
  Users,
  MapPin,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
  children?: { title: string; href: string }[]
}

const navItems: NavItem[] = [
  {
    title: "仪表盘",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "订单管理",
    href: "/orders",
    icon: Package,
    badge: "12",
    children: [
      { title: "全部订单", href: "/orders" },
      { title: "待分配", href: "/orders/pending" },
      { title: "运输中", href: "/orders/in-transit" },
      { title: "已完成", href: "/orders/completed" },
    ],
  },
  {
    title: "车辆管理",
    href: "/vehicles",
    icon: Truck,
    children: [
      { title: "车辆列表", href: "/vehicles" },
      { title: "车辆调度", href: "/vehicles/dispatch" },
    ],
  },
  {
    title: "司机管理",
    href: "/drivers",
    icon: Users,
    children: [
      { title: "司机列表", href: "/drivers" },
      { title: "排班管理", href: "/drivers/schedule" },
    ],
  },
  {
    title: "路线规划",
    href: "/routes",
    icon: MapPin,
  },
  {
    title: "数据报表",
    href: "/reports",
    icon: BarChart3,
    children: [
      { title: "运营报表", href: "/reports/operations" },
      { title: "财务报表", href: "/reports/finance" },
    ],
  },
  {
    title: "系统设置",
    href: "/settings",
    icon: Settings,
  },
]

export function SidebarNav() {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>(["订单管理", "数据报表"])

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    )
  }

  const isActive = (href: string) => pathname === href
  const isParentActive = (item: NavItem) =>
    item.children?.some((child) => pathname === child.href) || pathname === item.href

  return (
    <aside className="flex flex-col w-[260px] h-screen bg-[#0a0a0a] border-r border-[#1a1a1a]">
      {/* Logo */}
      <div className="flex items-center gap-3 h-16 px-5 border-b border-[#1a1a1a]">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
          <Truck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <span className="text-base font-semibold text-white">TMS</span>
          <p className="text-xs text-[#666]">运输管理系统</p>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const hasChildren = item.children && item.children.length > 0
          const isExpanded = expandedItems.includes(item.title)
          const active = isParentActive(item)

          return (
            <div key={item.title}>
              {hasChildren ? (
                <button
                  onClick={() => toggleExpand(item.title)}
                  className={cn(
                    "flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-colors text-left",
                    active
                      ? "bg-[#1a1a1a] text-white"
                      : "text-[#888] hover:bg-[#1a1a1a] hover:text-white"
                  )}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  <span className="flex-1 text-sm font-medium">{item.title}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/20 text-primary">
                      {item.badge}
                    </span>
                  )}
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-[#666]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#666]" />
                  )}
                </button>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                    active
                      ? "bg-[#1a1a1a] text-white"
                      : "text-[#888] hover:bg-[#1a1a1a] hover:text-white"
                  )}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  <span className="flex-1 text-sm font-medium">{item.title}</span>
                </Link>
              )}

              {/* Children */}
              {hasChildren && isExpanded && (
                <div className="mt-1 ml-5 pl-4 border-l border-[#1a1a1a] space-y-1">
                  {item.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        "block px-3 py-2 text-sm rounded-lg transition-colors",
                        isActive(child.href)
                          ? "text-primary"
                          : "text-[#666] hover:text-white"
                      )}
                    >
                      {child.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <Avatar className="w-9 h-9">
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
              管
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white">管理员</p>
            <p className="text-xs text-[#666] truncate">admin@tms.com</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-[#666] hover:text-white hover:bg-[#1a1a1a]"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </aside>
  )
}
