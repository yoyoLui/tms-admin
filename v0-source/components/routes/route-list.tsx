"use client"

import { cn } from "@/lib/utils"
import { Search, Filter, MapPin, Clock, Truck, Package } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Route {
  id: string
  name: string
  origin: string
  destination: string
  distance: string
  duration: string
  stops: number
  vehicle: string
  status: "进行中" | "待发车" | "已完成" | "规划中"
}

const routes: Route[] = [
  {
    id: "R001",
    name: "华东专线A",
    origin: "上海仓库",
    destination: "杭州配送中心",
    distance: "180km",
    duration: "2.5h",
    stops: 3,
    vehicle: "沪A12345",
    status: "进行中",
  },
  {
    id: "R002",
    name: "华南干线",
    origin: "深圳仓库",
    destination: "广州配送中心",
    distance: "120km",
    duration: "1.5h",
    stops: 2,
    vehicle: "粤A88888",
    status: "待发车",
  },
  {
    id: "R003",
    name: "华北配送线",
    origin: "北京仓库",
    destination: "天津港口",
    distance: "150km",
    duration: "2h",
    stops: 4,
    vehicle: "京B55555",
    status: "规划中",
  },
  {
    id: "R004",
    name: "西南快线",
    origin: "成都仓库",
    destination: "重庆配送中心",
    distance: "320km",
    duration: "4h",
    stops: 5,
    vehicle: "川A77777",
    status: "进行中",
  },
  {
    id: "R005",
    name: "长三角环线",
    origin: "南京仓库",
    destination: "苏州配送中心",
    distance: "220km",
    duration: "3h",
    stops: 6,
    vehicle: "苏A66666",
    status: "已完成",
  },
  {
    id: "R006",
    name: "华中干线",
    origin: "武汉仓库",
    destination: "长沙配送中心",
    distance: "360km",
    duration: "4.5h",
    stops: 4,
    vehicle: "鄂A33456",
    status: "进行中",
  },
  {
    id: "R007",
    name: "东北快线",
    origin: "沈阳仓库",
    destination: "大连港口",
    distance: "390km",
    duration: "5h",
    stops: 3,
    vehicle: "辽A22789",
    status: "待发车",
  },
  {
    id: "R008",
    name: "西北专线",
    origin: "西安仓库",
    destination: "兰州配送中心",
    distance: "680km",
    duration: "8h",
    stops: 5,
    vehicle: "陕A44123",
    status: "规划中",
  },
  {
    id: "R009",
    name: "华东专线B",
    origin: "上海仓库",
    destination: "南京配送中心",
    distance: "290km",
    duration: "3.5h",
    stops: 4,
    vehicle: "沪B67890",
    status: "进行中",
  },
  {
    id: "R010",
    name: "珠三角配送",
    origin: "广州仓库",
    destination: "深圳配送中心",
    distance: "130km",
    duration: "2h",
    stops: 5,
    vehicle: "粤B11234",
    status: "已完成",
  },
  {
    id: "R011",
    name: "京沪高速线",
    origin: "北京仓库",
    destination: "上海配送中心",
    distance: "1200km",
    duration: "14h",
    stops: 7,
    vehicle: "京A99001",
    status: "规划中",
  },
  {
    id: "R012",
    name: "闽粤专线",
    origin: "厦门仓库",
    destination: "广州配送中心",
    distance: "500km",
    duration: "6h",
    stops: 4,
    vehicle: "闽A55678",
    status: "待发车",
  },
  {
    id: "R013",
    name: "渝贵通道",
    origin: "重庆仓库",
    destination: "贵阳配送中心",
    distance: "350km",
    duration: "5h",
    stops: 3,
    vehicle: "渝A78900",
    status: "已完成",
  },
  {
    id: "R014",
    name: "中原快线",
    origin: "郑州仓库",
    destination: "洛阳配送中心",
    distance: "160km",
    duration: "2h",
    stops: 3,
    vehicle: "豫A23456",
    status: "进行中",
  },
  {
    id: "R015",
    name: "齐鲁干线",
    origin: "济南仓库",
    destination: "青岛港口",
    distance: "370km",
    duration: "4.5h",
    stops: 5,
    vehicle: "鲁A88012",
    status: "待发车",
  },
]

const statusConfig = {
  进行中: { bg: "bg-primary/10", text: "text-primary", dot: "bg-primary" },
  待发车: { bg: "bg-blue-500/10", text: "text-blue-400", dot: "bg-blue-400" },
  已完成: { bg: "bg-[#2a2a2a]", text: "text-[#888]", dot: "bg-[#666]" },
  规划中: { bg: "bg-yellow-500/10", text: "text-yellow-400", dot: "bg-yellow-400" },
}

interface RouteListProps {
  selectedRoute: string | null
  onSelectRoute: (id: string) => void
}

export function RouteList({ selectedRoute, onSelectRoute }: RouteListProps) {
  return (
    <div className="p-4 rounded-xl bg-[#141414] border border-[#1f1f1f] h-[calc(100vh-220px)]">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white mb-3">路线列表</h3>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
            <Input
              placeholder="搜索路线..."
              className="pl-9 bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder:text-[#666]"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3 overflow-y-auto h-[calc(100%-80px)] pr-1">
        {routes.map((route) => {
          const status = statusConfig[route.status]
          const isSelected = selectedRoute === route.id
          
          return (
            <div
              key={route.id}
              onClick={() => onSelectRoute(route.id)}
              className={cn(
                "p-4 rounded-xl border cursor-pointer transition-all",
                isSelected
                  ? "bg-primary/5 border-primary/30"
                  : "bg-[#1a1a1a] border-[#252525] hover:border-[#333]"
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-white">{route.name}</span>
                <Badge className={cn("gap-1", status.bg, status.text, "border-0")}>
                  <span className={cn("w-1.5 h-1.5 rounded-full", status.dot)} />
                  {route.status}
                </Badge>
              </div>

              {/* Route Info */}
              <div className="flex items-center gap-2 text-sm text-[#888] mb-3">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span className="truncate">{route.origin}</span>
                <span className="text-[#444]">→</span>
                <span className="truncate">{route.destination}</span>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-xs text-[#666]">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{route.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{route.distance}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Package className="w-3.5 h-3.5" />
                  <span>{route.stops}站</span>
                </div>
                <div className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" />
                  <span>{route.vehicle}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
