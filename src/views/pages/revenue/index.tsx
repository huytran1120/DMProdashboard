import React, { useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Target,
  Award,
  Download,
  BarChart3,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Button } from "@/components/ui/button";

const MONTHLY_DATA = [
  { month: "T1", revenue: 82000, target: 75000, orders: 720, profit: 28000 },
  { month: "T2", revenue: 91000, target: 80000, orders: 810, profit: 32000 },
  { month: "T3", revenue: 78000, target: 85000, orders: 690, profit: 25000 },
  { month: "T4", revenue: 105000, target: 90000, orders: 950, profit: 38000 },
  { month: "T5", revenue: 118000, target: 100000, orders: 1050, profit: 42000 },
  { month: "T6", revenue: 99000, target: 105000, orders: 890, profit: 34000 },
  { month: "T7", revenue: 128000, target: 110000, orders: 1150, profit: 46000 },
  { month: "T8", revenue: 142500, target: 135000, orders: 1280, profit: 52000 },
];

const TOP_STAFF = [
  { name: "Nguyễn Văn Hùng", dept: "Phòng Sales A", revenue: "$42,800", orders: 387, growth: "+22%", color: "bg-primary/15 text-primary border-primary/20" },
  { name: "Trần Thị Mai", dept: "Phòng Sales B", revenue: "$38,200", orders: 341, growth: "+18%", color: "bg-emerald-500/15 text-emerald-500 border-emerald-500/20" },
  { name: "Phạm Thu Trang", dept: "Bộ phận CSKH", revenue: "$24,500", orders: 218, growth: "+9%", color: "bg-cyan-500/15 text-cyan-500 border-cyan-500/20" },
  { name: "Lê Hoàng Nam", dept: "Kho vận", revenue: "$18,900", orders: 168, growth: "+5%", color: "bg-purple-500/15 text-purple-500 border-purple-500/20" },
];

const PRODUCT_DATA = [
  { name: "Thiết bị điện tử", value: 45 },
  { name: "Phần cứng máy tính", value: 28 },
  { name: "Âm thanh & Tai nghe", value: 15 },
  { name: "Phụ kiện văn phòng", value: 12 },
];

export default function RevenuePage() {
  const [period, setPeriod] = useState<"month" | "quarter" | "year">("month");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Báo Cáo Doanh Thu</h1>
            <p className="text-xs text-muted-foreground">Phân tích hiệu quả kinh doanh và tiến độ KPI tháng này</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/60">
            {(["month", "quarter", "year"] as const).map((p) => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${period === p ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-card"}`}>
                {p === "month" ? "Tháng" : p === "quarter" ? "Quý" : "Năm"}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" className="text-xs border-border hover:border-primary/40 cursor-pointer gap-1.5">
            <Download className="w-3.5 h-3.5 text-primary" />Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Tổng Doanh Thu (T8)", value: "$142,500", sub: "+15.2% vs T7", icon: DollarSign, color: "text-primary", bg: "bg-primary/15 border-primary/20" },
          { label: "Tỷ lệ đạt KPI", value: "105.5%", sub: "Vượt mục tiêu $7.5k", icon: Target, color: "text-emerald-500", bg: "bg-emerald-500/15 border-emerald-500/20" },
          { label: "Lợi nhuận ròng", value: "$52,000", sub: "Biên lợi nhuận 36.5%", icon: Award, color: "text-cyan-500", bg: "bg-cyan-500/15 border-cyan-500/20" },
          { label: "Doanh số đơn hàng", value: "1,280", sub: "+11.3% vs T7", icon: BarChart3, color: "text-purple-500", bg: "bg-purple-500/15 border-purple-500/20" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="p-4 rounded-xl border border-border/70 bg-card hover:border-primary/40 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${kpi.bg}`}>
                  <Icon className={`w-4.5 h-4.5 ${kpi.color}`} />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{kpi.label}</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-1">{kpi.value}</h3>
              <p className="text-xs text-emerald-500 mt-1">↑ {kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Area chart - Revenue vs Target */}
        <div className="lg:col-span-2 p-5 rounded-xl border border-border/70 bg-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">Doanh Thu Thực Tế vs Kế Hoạch</h3>
              <p className="text-xs text-muted-foreground">8 tháng đầu năm 2026</p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-primary inline-block rounded" />Thực tế</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-500 inline-block rounded border-dashed" />Kế hoạch</div>
            </div>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_DATA} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff5500" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#ff5500" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/40" />
                <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis tickLine={false} tick={{ fontSize: 11 }} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => [`$${v.toLocaleString()}`, ""]}
                />
                <Area type="monotone" dataKey="revenue" name="Thực tế" stroke="#ff5500" strokeWidth={2} fill="url(#revGrad)" />
                <Area type="monotone" dataKey="target" name="Kế hoạch" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" fill="url(#tgtGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar chart - Product category breakdown */}
        <div className="p-5 rounded-xl border border-border/70 bg-card">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-foreground">Doanh Thu Theo Danh Mục</h3>
            <p className="text-xs text-muted-foreground">% đóng góp vào tổng doanh thu</p>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PRODUCT_DATA} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                <XAxis type="number" tickLine={false} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                <YAxis type="category" dataKey="name" tickLine={false} tick={{ fontSize: 10 }} width={110} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => [`${v}%`, "Tỷ lệ"]}
                />
                <Bar dataKey="value" fill="#ff5500" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Staff Performance Table */}
      <div className="rounded-xl border border-border/70 bg-card overflow-hidden">
        <div className="p-4 border-b border-border/60 flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground">Bảng Xếp Hạng Doanh Số Nhân Viên (Tháng 8)</h3>
          <span className="text-xs text-muted-foreground">Cập nhật: {new Date().toLocaleDateString("vi-VN")}</span>
        </div>
        <div className="divide-y divide-border/50">
          {TOP_STAFF.map((staff, i) => (
            <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${staff.color}`}>
                  {i + 1}
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{staff.name}</div>
                  <div className="text-[11px] text-muted-foreground">{staff.dept}</div>
                </div>
              </div>
              <div className="flex items-center gap-8 text-right">
                <div>
                  <div className="font-mono font-bold text-foreground">{staff.revenue}</div>
                  <div className="text-[10px] text-muted-foreground">{staff.orders} đơn</div>
                </div>
                <div className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${staff.color}`}>
                  {staff.growth}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
