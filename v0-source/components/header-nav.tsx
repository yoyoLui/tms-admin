"use client"

import { Search, Bell, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function HeaderNav() {
  const today = new Date()
  const weekDays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"]
  const dateStr = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, "0")}/${String(today.getDate()).padStart(2, "0")}${weekDays[today.getDay()]}`

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-6 bg-[#0f0f0f] border-b border-[#1a1a1a]">
      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
        <Input
          placeholder="搜索订单、车辆、司机..."
          className="pl-9 h-10 bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder:text-[#666] focus-visible:ring-primary/50"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Environment Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-9 px-3 bg-[#1a1a1a] border border-[#2a2a2a] text-white hover:bg-[#2a2a2a] hover:text-white"
            >
              <span className="w-2 h-2 rounded-full bg-primary mr-2" />
              生产环境
              <ChevronDown className="w-4 h-4 ml-2 text-[#666]" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-[#1a1a1a] border-[#2a2a2a]">
            <DropdownMenuItem className="text-white hover:bg-[#2a2a2a] focus:bg-[#2a2a2a] focus:text-white">
              <span className="w-2 h-2 rounded-full bg-primary mr-2" />
              生产环境
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[#888] hover:bg-[#2a2a2a] focus:bg-[#2a2a2a] focus:text-white">
              <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2" />
              测试环境
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative h-9 w-9 text-[#888] hover:text-white hover:bg-[#1a1a1a]"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 text-[10px] font-medium text-white bg-primary rounded-full">
            3
          </span>
        </Button>

        {/* Date */}
        <span className="text-sm text-[#888]">{dateStr}</span>
      </div>
    </header>
  )
}
