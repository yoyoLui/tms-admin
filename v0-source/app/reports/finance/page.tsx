"use client"

import { SidebarNav } from "@/components/sidebar-nav"
import { HeaderNav } from "@/components/header-nav"
import { FinanceStatsCards } from "@/components/reports/finance-stats-cards"
import { RevenueChart } from "@/components/reports/revenue-chart"
import { CostBreakdown } from "@/components/reports/cost-breakdown"
import { ProfitTrend } from "@/components/reports/profit-trend"
import { InvoiceTable } from "@/components/reports/invoice-table"
import { Download, Calendar, Filter, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function FinanceReportPage() {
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
                <h1 className="text-2xl font-bold text-white">财务报表</h1>
                <p className="text-[#666] mt-1">
                  查看收入支出、成本分析与财务趋势
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Select defaultValue="month">
                  <SelectTrigger className="w-[140px] h-10 bg-[#1a1a1a] border-[#2a2a2a] text-white">
                    <Calendar className="w-4 h-4 mr-2 text-[#666]" />
                    <SelectValue placeholder="选择时间" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                    <SelectItem value="today" className="text-white focus:bg-[#2a2a2a] focus:text-white">今日</SelectItem>
                    <SelectItem value="week" className="text-white focus:bg-[#2a2a2a] focus:text-white">本周</SelectItem>
                    <SelectItem value="month" className="text-white focus:bg-[#2a2a2a] focus:text-white">本月</SelectItem>
                    <SelectItem value="quarter" className="text-white focus:bg-[#2a2a2a] focus:text-white">本季度</SelectItem>
                    <SelectItem value="year" className="text-white focus:bg-[#2a2a2a] focus:text-white">本年</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  筛选
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  生成对账单
                </Button>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Download className="w-4 h-4 mr-2" />
                  导出报表
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <FinanceStatsCards />

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RevenueChart />
              </div>
              <div className="lg:col-span-1">
                <CostBreakdown />
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ProfitTrend />
              <InvoiceTable />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
