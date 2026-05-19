"use client"

import { Truck, MapPin, Clock, Fuel } from "lucide-react"
import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"

interface Vehicle {
  id: string
  plateNumber: string
  driver: string
  status: "运行中" | "空闲" | "维护中"
  speed?: number
  location: string
  fuel: number
  eta?: string
}

const vehicles: Vehicle[] = [
  {
    id: "1",
    plateNumber: "沪A12345",
    driver: "张三",
    status: "运行中",
    speed: 85,
    location: "G2京沪高速 - 距北京约320km",
    fuel: 65,
    eta: "约4小时",
  },
  {
    id: "2",
    plateNumber: "粤A88888",
    driver: "李四",
    status: "空闲",
    location: "深圳市南山区仓库",
    fuel: 90,
  },
  {
    id: "3",
    plateNumber: "川A77777",
    driver: "赵六",
    status: "运行中",
    speed: 78,
    location: "G5京昆高速 - 距成都约150km",
    fuel: 45,
    eta: "约2小时",
  },
]

const statusColors = {
  运行中: "bg-primary text-primary",
  空闲: "bg-[#666] text-[#666]",
  维护中: "bg-yellow-500 text-yellow-500",
}

export function VehicleStatusCard() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f] h-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">车辆实时状态</h3>
        <p className="text-sm text-[#666]">当前在线车辆监控</p>
      </div>

      <div className="space-y-4">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="p-4 rounded-xl bg-[#1a1a1a] border border-[#252525]"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                  <Truck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">
                      {vehicle.plateNumber}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full border",
                        vehicle.status === "运行中"
                          ? "bg-primary/10 border-primary/20 text-primary"
                          : "bg-[#2a2a2a] border-[#333] text-[#888]"
                      )}
                    >
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          statusColors[vehicle.status].split(" ")[0]
                        )}
                      />
                      {vehicle.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#666]">{vehicle.driver}</p>
                </div>
              </div>
              {vehicle.speed && (
                <div className="text-right">
                  <span className="text-2xl font-bold text-white">
                    {vehicle.speed}
                  </span>
                  <span className="text-sm text-[#666] ml-1">km/h</span>
                </div>
              )}
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 mb-3 text-sm text-[#888]">
              <MapPin className="w-4 h-4 text-[#666]" />
              <span>{vehicle.location}</span>
            </div>

            {/* Fuel & ETA */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 flex-1">
                <Fuel className="w-4 h-4 text-[#666]" />
                <Progress
                  value={vehicle.fuel}
                  className="h-2 flex-1 bg-[#252525]"
                />
                <span className="text-sm text-[#888]">{vehicle.fuel}%</span>
              </div>
              {vehicle.eta && (
                <div className="flex items-center gap-1 text-sm text-[#888]">
                  <Clock className="w-4 h-4 text-[#666]" />
                  <span>{vehicle.eta}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
