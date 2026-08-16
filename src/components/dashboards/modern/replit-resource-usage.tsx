import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DollarSign, TrendingUp, Target, Award } from "lucide-react";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DashboardCard } from "../../shared/dashboard-card";

const REVENUE_DATA: Record<string, { time: string; revenue: number; target: number; orders: number }[]> = {
  "24h": [
    { time: "07:00", revenue: 1200, target: 1000, orders: 12 },
    { time: "09:00", revenue: 4800, target: 3500, orders: 42 },
    { time: "11:00", revenue: 7900, target: 6000, orders: 68 },
    { time: "13:00", revenue: 6400, target: 5500, orders: 55 },
    { time: "15:00", revenue: 8900, target: 7000, orders: 76 },
    { time: "17:00", revenue: 11200, target: 9000, orders: 98 },
    { time: "19:00", revenue: 14500, target: 12000, orders: 124 },
    { time: "21:00", revenue: 18200, target: 15000, orders: 152 },
  ],
  "7d": [
    { time: "Thứ 2", revenue: 16800, target: 15000, orders: 145 },
    { time: "Thứ 3", revenue: 19200, target: 17000, orders: 168 },
    { time: "Thứ 4", revenue: 24500, target: 20000, orders: 215 },
    { time: "Thứ 5", revenue: 28900, target: 25000, orders: 250 },
    { time: "Thứ 6", revenue: 26400, target: 24000, orders: 232 },
    { time: "Thứ 7", revenue: 34500, target: 30000, orders: 305 },
    { time: "Chủ Nhật", revenue: 31200, target: 28000, orders: 278 },
  ],
  "30d": [
    { time: "Tuần 1", revenue: 82000, target: 75000, orders: 720 },
    { time: "Tuần 2", revenue: 98000, target: 90000, orders: 860 },
    { time: "Tuần 3", revenue: 119000, target: 110000, orders: 1040 },
    { time: "Tuần 4", revenue: 142500, target: 135000, orders: 1280 },
  ],
};

export const ReplitResourceUsage: React.FC = () => {
  const [range, setRange] = useState<"24h" | "7d" | "30d">("7d");
  const data = REVENUE_DATA[range];

  return (
    <DashboardCard className="h-full flex flex-col justify-between">
      <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between border-b border-border/60 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/15 text-primary flex items-center justify-center border border-primary/20">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <CardTitle className="text-base font-bold text-foreground">
              Doanh Thu Thực Tế vs Chỉ Tiêu
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Theo dõi biến động doanh số và tiến độ hoàn thành kế hoạch
            </p>
          </div>
        </div>

        {/* Range Selector */}
        <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/60">
          {(["24h", "7d", "30d"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                range === r
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-card"
              }`}
            >
              {r === "24h" ? "24 Giờ" : r === "7d" ? "7 Ngày" : "30 Ngày"}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-4">
        {/* Metric summary badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="p-3 rounded-lg border border-border/70 bg-card/60">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <DollarSign className="w-3.5 h-3.5 text-primary" />
              <span>Doanh thu TB / ngày</span>
            </div>
            <p className="text-lg font-bold text-foreground mt-1">$20.3k</p>
          </div>

          <div className="p-3 rounded-lg border border-border/70 bg-card/60">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Target className="w-3.5 h-3.5 text-emerald-500" />
              <span>Tỷ lệ đạt KPI</span>
            </div>
            <p className="text-lg font-bold text-emerald-500 mt-1">105.5%</p>
          </div>

          <div className="p-3 rounded-lg border border-border/70 bg-card/60">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Award className="w-3.5 h-3.5 text-cyan-500" />
              <span>Giá trị đơn TB</span>
            </div>
            <p className="text-lg font-bold text-foreground mt-1">$111.30</p>
          </div>
        </div>

        {/* Recharts Area */}
        <div className="h-[220px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="actualRevGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff5500" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#ff5500" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="targetRevGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/40" />
              <XAxis
                dataKey="time"
                stroke="currentColor"
                className="text-muted-foreground text-[11px]"
                tickLine={false}
              />
              <YAxis
                stroke="currentColor"
                className="text-muted-foreground text-[11px]"
                tickLine={false}
                tickFormatter={(val) => (val >= 1000 ? `$${val / 1000}k` : `$${val}`)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                }}
                formatter={(value: any, name: any) => [`$${Number(value).toLocaleString()}`, name]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Doanh thu thực tế"
                stroke="#ff5500"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#actualRevGradient)"
              />
              <Area
                type="monotone"
                dataKey="target"
                name="Mục tiêu kế hoạch"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#targetRevGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </DashboardCard>
  );
};

export default ReplitResourceUsage;
