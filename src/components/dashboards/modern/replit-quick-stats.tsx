import React from "react";
import { DollarSign, ShoppingBag, UserCheck, TrendingUp, CheckCircle2 } from "lucide-react";
import { CardContent } from "@/components/ui/card";
import { DashboardCard } from "../../shared/dashboard-card";

const FOCUSED_STAT_CARDS = [
  {
    title: "Tổng Doanh Thu (Tháng)",
    value: "$142,500",
    subtitle: "+15.2% so với tháng trước",
    icon: DollarSign,
    color: "from-orange-500/20 to-primary/10",
    iconColor: "text-primary",
    badge: "Đạt 95% KPI",
    badgeColor: "bg-primary/15 text-primary border-primary/20",
  },
  {
    title: "Doanh Số Đơn Hàng",
    value: "1,280 Đơn",
    subtitle: "96.5% tỷ lệ giao thành công",
    icon: ShoppingBag,
    color: "from-emerald-500/20 to-emerald-500/10",
    iconColor: "text-emerald-500",
    badge: "32 Đang giao",
    badgeColor: "bg-emerald-500/15 text-emerald-500 border-emerald-500/20",
  },
  {
    title: "Nhân Sự Đi Làm Hôm Nay",
    value: "48 / 52 Người",
    subtitle: "92.3% đúng giờ (4 nghỉ phép)",
    icon: UserCheck,
    color: "from-cyan-500/20 to-cyan-500/10",
    iconColor: "text-cyan-500",
    badge: "Chuyên cần cao",
    badgeColor: "bg-cyan-500/15 text-cyan-500 border-cyan-500/20",
  },
  {
    title: "Doanh Số TB / Nhân Sự",
    value: "$2,740 / Người",
    subtitle: "+8.4% năng suất tuần này",
    icon: TrendingUp,
    color: "from-purple-500/20 to-purple-500/10",
    iconColor: "text-purple-500",
    badge: "Top: $8.4k",
    badgeColor: "bg-purple-500/15 text-purple-500 border-purple-500/20",
  },
];

export const ReplitQuickStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {FOCUSED_STAT_CARDS.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <DashboardCard key={idx} className="relative overflow-hidden group hover:border-primary/40 transition-all">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${stat.color} rounded-bl-full -z-0 opacity-70 group-hover:opacity-100 transition-opacity`} />
            <CardContent className="p-5 relative z-10 flex flex-col justify-between h-full space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-card border border-border/80 flex items-center justify-center shadow-sm">
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                <span className={`px-2 py-0.5 text-[11px] font-semibold rounded-full border ${stat.badgeColor}`}>
                  {stat.badge}
                </span>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-2xl font-extrabold text-foreground tracking-tight mt-1">{stat.value}</h3>
                <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{stat.subtitle}</span>
                </div>
              </div>
            </CardContent>
          </DashboardCard>
        );
      })}
    </div>
  );
};

export default ReplitQuickStats;
