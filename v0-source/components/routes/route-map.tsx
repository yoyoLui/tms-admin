"use client"

import { MapPin, Navigation, ZoomIn, ZoomOut, Maximize2, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RouteMapProps {
  selectedRoute: string | null
}

interface RoutePoint {
  id: number
  name: string
  lat: number
  lng: number
  type: "origin" | "stop" | "destination"
}

const routePoints: Record<string, RoutePoint[]> = {
  R001: [
    { id: 1, name: "上海仓库", lat: 31.2, lng: 121.5, type: "origin" },
    { id: 2, name: "嘉兴站点", lat: 30.8, lng: 120.8, type: "stop" },
    { id: 3, name: "桐乡站点", lat: 30.6, lng: 120.5, type: "stop" },
    { id: 4, name: "杭州配送中心", lat: 30.3, lng: 120.2, type: "destination" },
  ],
  R002: [
    { id: 1, name: "深圳仓库", lat: 22.5, lng: 114.1, type: "origin" },
    { id: 2, name: "东莞站点", lat: 22.9, lng: 113.8, type: "stop" },
    { id: 3, name: "广州配送中心", lat: 23.1, lng: 113.3, type: "destination" },
  ],
  R003: [
    { id: 1, name: "北京仓库", lat: 39.9, lng: 116.4, type: "origin" },
    { id: 2, name: "廊坊站点", lat: 39.5, lng: 116.7, type: "stop" },
    { id: 3, name: "武清站点", lat: 39.4, lng: 117.0, type: "stop" },
    { id: 4, name: "天津港口", lat: 39.1, lng: 117.2, type: "destination" },
  ],
  R004: [
    { id: 1, name: "成都仓库", lat: 30.7, lng: 104.1, type: "origin" },
    { id: 2, name: "资阳站点", lat: 30.1, lng: 104.6, type: "stop" },
    { id: 3, name: "内江站点", lat: 29.6, lng: 105.1, type: "stop" },
    { id: 4, name: "永川站点", lat: 29.4, lng: 105.9, type: "stop" },
    { id: 5, name: "重庆配送中心", lat: 29.6, lng: 106.6, type: "destination" },
  ],
  R005: [
    { id: 1, name: "南京仓库", lat: 32.1, lng: 118.8, type: "origin" },
    { id: 2, name: "镇江站点", lat: 32.2, lng: 119.5, type: "stop" },
    { id: 3, name: "常州站点", lat: 31.8, lng: 119.9, type: "stop" },
    { id: 4, name: "无锡站点", lat: 31.6, lng: 120.3, type: "stop" },
    { id: 5, name: "昆山站点", lat: 31.4, lng: 121.0, type: "stop" },
    { id: 6, name: "苏州配送中心", lat: 31.3, lng: 120.6, type: "destination" },
  ],
  R006: [
    { id: 1, name: "武汉仓库", lat: 30.6, lng: 114.3, type: "origin" },
    { id: 2, name: "咸宁站点", lat: 29.9, lng: 114.4, type: "stop" },
    { id: 3, name: "岳阳站点", lat: 29.4, lng: 113.1, type: "stop" },
    { id: 4, name: "长沙配送中心", lat: 28.2, lng: 113.0, type: "destination" },
  ],
  R007: [
    { id: 1, name: "沈阳仓库", lat: 41.8, lng: 123.4, type: "origin" },
    { id: 2, name: "鞍山站点", lat: 41.1, lng: 123.0, type: "stop" },
    { id: 3, name: "大连港口", lat: 38.9, lng: 121.6, type: "destination" },
  ],
  R008: [
    { id: 1, name: "西安仓库", lat: 34.3, lng: 108.9, type: "origin" },
    { id: 2, name: "宝鸡站点", lat: 34.4, lng: 107.2, type: "stop" },
    { id: 3, name: "天水站点", lat: 34.6, lng: 105.7, type: "stop" },
    { id: 4, name: "定西站点", lat: 35.6, lng: 104.6, type: "stop" },
    { id: 5, name: "兰州配送中心", lat: 36.1, lng: 103.8, type: "destination" },
  ],
  R009: [
    { id: 1, name: "上海仓库", lat: 31.2, lng: 121.5, type: "origin" },
    { id: 2, name: "苏州站点", lat: 31.3, lng: 120.6, type: "stop" },
    { id: 3, name: "无锡站点", lat: 31.6, lng: 120.3, type: "stop" },
    { id: 4, name: "南京配送中心", lat: 32.1, lng: 118.8, type: "destination" },
  ],
  R010: [
    { id: 1, name: "广州仓库", lat: 23.1, lng: 113.3, type: "origin" },
    { id: 2, name: "佛山站点", lat: 23.0, lng: 113.1, type: "stop" },
    { id: 3, name: "东莞站点", lat: 22.9, lng: 113.8, type: "stop" },
    { id: 4, name: "惠州站点", lat: 23.1, lng: 114.4, type: "stop" },
    { id: 5, name: "深圳配送中心", lat: 22.5, lng: 114.1, type: "destination" },
  ],
  R011: [
    { id: 1, name: "北京仓库", lat: 39.9, lng: 116.4, type: "origin" },
    { id: 2, name: "济南站点", lat: 36.7, lng: 117.0, type: "stop" },
    { id: 3, name: "徐州站点", lat: 34.3, lng: 117.2, type: "stop" },
    { id: 4, name: "南京站点", lat: 32.1, lng: 118.8, type: "stop" },
    { id: 5, name: "苏州站点", lat: 31.3, lng: 120.6, type: "stop" },
    { id: 6, name: "昆山站点", lat: 31.4, lng: 121.0, type: "stop" },
    { id: 7, name: "上海配送中心", lat: 31.2, lng: 121.5, type: "destination" },
  ],
  R012: [
    { id: 1, name: "厦门仓库", lat: 24.5, lng: 118.1, type: "origin" },
    { id: 2, name: "漳州站点", lat: 24.5, lng: 117.7, type: "stop" },
    { id: 3, name: "汕头站点", lat: 23.4, lng: 116.7, type: "stop" },
    { id: 4, name: "广州配送中心", lat: 23.1, lng: 113.3, type: "destination" },
  ],
  R013: [
    { id: 1, name: "重庆仓库", lat: 29.6, lng: 106.6, type: "origin" },
    { id: 2, name: "綦江站点", lat: 29.0, lng: 106.7, type: "stop" },
    { id: 3, name: "贵阳配送中心", lat: 26.6, lng: 106.6, type: "destination" },
  ],
  R014: [
    { id: 1, name: "郑州仓库", lat: 34.7, lng: 113.6, type: "origin" },
    { id: 2, name: "荥阳站点", lat: 34.8, lng: 113.4, type: "stop" },
    { id: 3, name: "巩义站点", lat: 34.7, lng: 113.0, type: "stop" },
    { id: 4, name: "洛阳配送中心", lat: 34.6, lng: 112.5, type: "destination" },
  ],
  R015: [
    { id: 1, name: "济南仓库", lat: 36.7, lng: 117.0, type: "origin" },
    { id: 2, name: "淄博站点", lat: 36.8, lng: 118.1, type: "stop" },
    { id: 3, name: "潍坊站点", lat: 36.7, lng: 119.1, type: "stop" },
    { id: 4, name: "青岛港口", lat: 36.1, lng: 120.4, type: "destination" },
  ],
}

const routeNames: Record<string, string> = {
  R001: "华东专线A", R002: "华南干线",   R003: "华北配送线",
  R004: "西南快线",  R005: "长三角环线", R006: "华中干线",
  R007: "东北快线",  R008: "西北专线",   R009: "华东专线B",
  R010: "珠三角配送",R011: "京沪高速线", R012: "闽粤专线",
  R013: "渝贵通道",  R014: "中原快线",   R015: "齐鲁干线",
}

const routeVehicles: Record<string, string> = {
  R001: "沪A12345", R002: "粤A88888", R003: "京B55555",
  R004: "川A77777", R005: "苏A66666", R006: "鄂A33456",
  R007: "辽A22789", R008: "陕A44123", R009: "沪B67890",
  R010: "粤B11234", R011: "京A99001", R012: "闽A55678",
  R013: "渝A78900", R014: "豫A23456", R015: "鲁A88012",
}

const routeProgress: Record<string, number> = {
  R001: 45, R002: 0,   R003: 0,  R004: 60, R005: 100,
  R006: 30, R007: 0,   R008: 0,  R009: 70, R010: 100,
  R011: 0,  R012: 0,   R013: 100,R014: 55, R015: 0,
}

interface NormalizedPoint extends RoutePoint {
  x: number
  y: number
}

function normalizePoints(points: RoutePoint[], width = 800, height = 520, padding = 100): NormalizedPoint[] {
  const lats = points.map(p => p.lat)
  const lngs = points.map(p => p.lng)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)

  const latRange = maxLat - minLat || 0.5
  const lngRange = maxLng - minLng || 0.5

  const effectiveWidth = width - padding * 2
  const effectiveHeight = height - padding * 2

  return points.map(p => ({
    ...p,
    x: padding + ((p.lng - minLng) / lngRange) * effectiveWidth,
    y: padding + ((maxLat - p.lat) / latRange) * effectiveHeight,
  }))
}

function buildCurvePath(pts: NormalizedPoint[]): string {
  if (pts.length < 2) return ""
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]
    const curr = pts[i]
    const cpx = (prev.x + curr.x) / 2
    const cpy = (prev.y + curr.y) / 2
    d += ` Q ${cpx.toFixed(1)} ${(prev.y * 0.6 + curr.y * 0.4).toFixed(1)} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`
  }
  return d
}

function getVehiclePos(pts: NormalizedPoint[], progress: number): { x: number; y: number } | null {
  if (pts.length < 2 || progress <= 0) return null
  const t = Math.min(progress / 100, 1)
  const totalSegs = pts.length - 1
  const segT = t * totalSegs
  const segIdx = Math.min(Math.floor(segT), totalSegs - 1)
  const localT = segT - segIdx
  const p1 = pts[segIdx]
  const p2 = pts[segIdx + 1]
  return {
    x: p1.x + (p2.x - p1.x) * localT,
    y: p1.y + (p2.y - p1.y) * localT,
  }
}

export function RouteMap({ selectedRoute }: RouteMapProps) {
  const rawPoints = selectedRoute ? (routePoints[selectedRoute] ?? []) : []
  const pts = normalizePoints(rawPoints)
  const pathD = buildCurvePath(pts)
  const progress = selectedRoute ? (routeProgress[selectedRoute] ?? 0) : 0
  const vehiclePos = getVehiclePos(pts, progress)
  const routeName = selectedRoute ? routeNames[selectedRoute] : ""
  const vehiclePlate = selectedRoute ? routeVehicles[selectedRoute] : ""

  return (
    <div className="rounded-xl bg-[#141414] border border-[#1f1f1f] h-[calc(100vh-220px)] overflow-hidden relative">
      {/* Map Header */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="px-3 py-2 rounded-lg bg-[#1a1a1a]/90 backdrop-blur border border-[#2a2a2a]">
            <span className="text-sm text-white font-medium">路线地图</span>
          </div>
          {selectedRoute && (
            <div className="px-3 py-2 rounded-lg bg-primary/10 backdrop-blur border border-primary/20">
              <span className="text-sm text-primary font-medium">
                {selectedRoute} - {routeName}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 border-[#2a2a2a] bg-[#1a1a1a]/90 backdrop-blur text-[#888] hover:bg-[#2a2a2a] hover:text-white"
          >
            <Layers className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 border-[#2a2a2a] bg-[#1a1a1a]/90 backdrop-blur text-[#888] hover:bg-[#2a2a2a] hover:text-white"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 border-[#2a2a2a] bg-[#1a1a1a]/90 backdrop-blur text-[#888] hover:bg-[#2a2a2a] hover:text-white"
        >
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 border-[#2a2a2a] bg-[#1a1a1a]/90 backdrop-blur text-[#888] hover:bg-[#2a2a2a] hover:text-white"
        >
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 border-[#2a2a2a] bg-[#1a1a1a]/90 backdrop-blur text-[#888] hover:bg-[#2a2a2a] hover:text-white"
        >
          <Navigation className="w-4 h-4" />
        </Button>
      </div>

      {/* Map Content */}
      <div className="w-full h-full bg-[#0d0d0d] relative overflow-hidden">
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, #2a2a2a 1px, transparent 1px),
              linear-gradient(to bottom, #2a2a2a 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 50% 50%, transparent 0%, #0d0d0d 70%)",
          }}
        />

        {/* Dynamic Route SVG */}
        {selectedRoute && pts.length >= 2 && (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Route glow path */}
            <path d={pathD} fill="none" stroke="url(#routeGradient)" strokeWidth="4" strokeLinecap="round" />
            {/* Dashed overlay */}
            <path d={pathD} fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 8" opacity="0.4" />

            {/* Stop points */}
            {pts.map((pt) => {
              if (pt.type === "origin") {
                return (
                  <g key={pt.id}>
                    <circle cx={pt.x} cy={pt.y} r="20" fill="#22c55e" fillOpacity="0.15" />
                    <circle cx={pt.x} cy={pt.y} r="12" fill="#22c55e" fillOpacity="0.35" />
                    <circle cx={pt.x} cy={pt.y} r="6" fill="#22c55e" />
                  </g>
                )
              }
              if (pt.type === "destination") {
                return (
                  <g key={pt.id}>
                    <circle cx={pt.x} cy={pt.y} r="20" fill="#ef4444" fillOpacity="0.15" />
                    <circle cx={pt.x} cy={pt.y} r="12" fill="#ef4444" fillOpacity="0.35" />
                    <circle cx={pt.x} cy={pt.y} r="6" fill="#ef4444" />
                  </g>
                )
              }
              return (
                <g key={pt.id}>
                  <circle cx={pt.x} cy={pt.y} r="8" fill="#1a1a1a" stroke="#3b82f6" strokeWidth="3" />
                </g>
              )
            })}

            {/* Vehicle position */}
            {vehiclePos && progress < 100 && (
              <g>
                <circle cx={vehiclePos.x} cy={vehiclePos.y} r="16" fill="#22c55e" fillOpacity="0.3">
                  <animate attributeName="r" values="16;20;16" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx={vehiclePos.x} cy={vehiclePos.y} r="8" fill="#22c55e" />
                <polygon
                  points={`${vehiclePos.x},${vehiclePos.y - 6} ${vehiclePos.x + 5},${vehiclePos.y + 4} ${vehiclePos.x - 5},${vehiclePos.y + 4}`}
                  fill="white"
                />
              </g>
            )}
          </svg>
        )}

        {/* Dynamic Labels (rendered as HTML overlays for better styling) */}
        {selectedRoute && pts.map((pt) => {
          const isOrigin = pt.type === "origin"
          const isDest = pt.type === "destination"
          const offsetY = isOrigin || isDest ? -38 : -28
          const leftPct = `${(pt.x / 800) * 100}%`
          const topPct = `${((pt.y + offsetY) / 520) * 100}%`

          return (
            <div
              key={pt.id}
              className="absolute z-10 -translate-x-1/2 pointer-events-none"
              style={{ left: leftPct, top: topPct }}
            >
              {isOrigin && (
                <div className="px-3 py-1.5 rounded-lg bg-[#1a1a1a]/90 border border-primary/30 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-xs text-white font-medium">{pt.name}</span>
                  </div>
                </div>
              )}
              {isDest && (
                <div className="px-3 py-1.5 rounded-lg bg-[#1a1a1a]/90 border border-red-500/30 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <span className="text-xs text-white font-medium">{pt.name}</span>
                  </div>
                </div>
              )}
              {pt.type === "stop" && (
                <div className="px-2 py-1 rounded bg-[#1a1a1a]/80 border border-blue-500/30 whitespace-nowrap">
                  <span className="text-xs text-blue-400">{pt.name}</span>
                </div>
              )}
            </div>
          )
        })}

        {/* Vehicle label */}
        {selectedRoute && vehiclePos && progress < 100 && (
          <div
            className="absolute z-10 -translate-x-1/2 pointer-events-none"
            style={{
              left: `${(vehiclePos.x / 800) * 100}%`,
              top: `${((vehiclePos.y + 24) / 520) * 100}%`,
            }}
          >
            <div className="px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/40 whitespace-nowrap">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs text-primary font-medium">{vehiclePlate} 运行中</span>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!selectedRoute && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#1a1a1a] flex items-center justify-center">
                <MapPin className="w-8 h-8 text-[#444]" />
              </div>
              <p className="text-[#666]">请选择一条路线查看详情</p>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 px-4 py-3 rounded-lg bg-[#1a1a1a]/90 backdrop-blur border border-[#2a2a2a]">
        <div className="flex items-center gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-[#888]">起点</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full border-2 border-blue-400 bg-[#1a1a1a]" />
            <span className="text-[#888]">途经站点</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-[#888]">终点</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-[#888]">车辆位置</span>
          </div>
        </div>
      </div>
    </div>
  )
}
