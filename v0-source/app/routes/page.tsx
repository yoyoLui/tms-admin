"use client"

import { SidebarNav } from "@/components/sidebar-nav"
import { HeaderNav } from "@/components/header-nav"
import { RouteMap } from "@/components/routes/route-map"
import { RouteList } from "@/components/routes/route-list"
import { RouteDetail } from "@/components/routes/route-detail"
import { Plus, RefreshCw, Settings2, Route } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function RoutesPage() {
  const [selectedRoute, setSelectedRoute] = useState<string | null>("R001")

  return (
    <div className="flex min-h-screen bg-[#0f0f0f]">
      <SidebarNav />
      <div className="flex-1 flex flex-col overflow-hidden">
        <HeaderNav />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">路线规划</h1>
                <p className="text-[#666] mt-1">
                  智能路线规划与调度优化
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Plus className="w-4 h-4 mr-2" />
                  新建路线
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <Route className="w-4 h-4 mr-2" />
                  路线优化
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <Settings2 className="w-4 h-4 mr-2" />
                  调度设置
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  刷新状态
                </Button>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Route List */}
              <div className="xl:col-span-3">
                <RouteList 
                  selectedRoute={selectedRoute} 
                  onSelectRoute={setSelectedRoute} 
                />
              </div>
              
              {/* Map */}
              <div className="xl:col-span-6">
                <RouteMap selectedRoute={selectedRoute} />
              </div>
              
              {/* Route Detail */}
              <div className="xl:col-span-3">
                <RouteDetail routeId={selectedRoute} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
