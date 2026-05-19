import { SidebarNav } from "@/components/sidebar-nav"
import { HeaderNav } from "@/components/header-nav"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { OrderTrendChart } from "@/components/dashboard/charts"
import { VehicleStatusCard } from "@/components/dashboard/vehicle-status"
import { Plus, Upload, Download, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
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
                <h1 className="text-2xl font-bold text-white">仪表盘</h1>
                <p className="text-[#666] mt-1">
                  欢迎回来，这是今日运营概览
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Plus className="w-4 h-4 mr-2" />
                  新建订单
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  导入数据
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <Download className="w-4 h-4 mr-2" />
                  导出报表
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  同步状态
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <StatsCards />

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3">
                <OrderTrendChart />
              </div>
              <div className="lg:col-span-2">
                <VehicleStatusCard />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
