"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, Download, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const invoices = [
  {
    id: "INV-2024-0521",
    customer: "上海物流有限公司",
    amount: 125680,
    date: "2024-05-21",
    status: "已付款",
    statusType: "success",
  },
  {
    id: "INV-2024-0520",
    customer: "北京运达物流",
    amount: 89450,
    date: "2024-05-20",
    status: "待付款",
    statusType: "warning",
  },
  {
    id: "INV-2024-0519",
    customer: "广州速运科技",
    amount: 156320,
    date: "2024-05-19",
    status: "已付款",
    statusType: "success",
  },
  {
    id: "INV-2024-0518",
    customer: "深圳快捷货运",
    amount: 72890,
    date: "2024-05-18",
    status: "已逾期",
    statusType: "error",
  },
  {
    id: "INV-2024-0517",
    customer: "杭州联运物流",
    amount: 98760,
    date: "2024-05-17",
    status: "已付款",
    statusType: "success",
  },
]

const statusColors = {
  success: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  warning: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  error: "bg-red-500/10 text-red-500 border-red-500/20",
}

export function InvoiceTable() {
  return (
    <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">最近账单</h3>
          <p className="text-sm text-[#666]">最近5笔账单记录</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="border-[#2a2a2a] bg-transparent text-[#888] hover:bg-[#2a2a2a] hover:text-white"
        >
          查看全部
        </Button>
      </div>
      <div className="space-y-3">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="flex items-center justify-between p-3 rounded-lg bg-[#1a1a1a] border border-[#1f1f1f] hover:border-[#2a2a2a] transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="min-w-0">
                <div className="text-sm font-medium text-white truncate">
                  {invoice.customer}
                </div>
                <div className="text-xs text-[#666]">{invoice.id}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-semibold text-white">
                  ¥{invoice.amount.toLocaleString()}
                </div>
                <div className="text-xs text-[#666]">{invoice.date}</div>
              </div>
              <Badge
                variant="outline"
                className={`${
                  statusColors[invoice.statusType as keyof typeof statusColors]
                } text-xs`}
              >
                {invoice.status}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-[#666] hover:text-white hover:bg-[#2a2a2a]"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="bg-[#1a1a1a] border-[#2a2a2a]"
                >
                  <DropdownMenuItem className="text-white focus:bg-[#2a2a2a] focus:text-white">
                    <Eye className="w-4 h-4 mr-2" />
                    查看详情
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-white focus:bg-[#2a2a2a] focus:text-white">
                    <Download className="w-4 h-4 mr-2" />
                    下载账单
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
