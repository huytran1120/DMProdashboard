import ReplitQuickStats from "@/components/dashboards/modern/replit-quick-stats";
import ReplitResourceUsage from "@/components/dashboards/modern/replit-resource-usage";
import ReplitAgentTasks from "@/components/dashboards/modern/replit-agent-tasks";
import ReplitRecentProjects from "@/components/dashboards/modern/replit-recent-projects";
import { Bell, RefreshCw, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

const ModernDashboardPage = () => {
  const today = new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6 pb-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-border/60">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Bảng Điều Khiển Tổng Hợp
          </h1>
          <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
            <CalendarDays className="w-3.5 h-3.5 text-primary" />
            <span>{today}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" className="text-xs gap-1.5 border-border hover:border-primary/40 cursor-pointer">
            <RefreshCw className="w-3.5 h-3.5 text-primary" />
            <span className="hidden sm:inline">Làm mới dữ liệu</span>
          </Button>
          <Button variant="outline" size="sm" className="text-xs gap-1.5 relative border-border hover:border-primary/40 cursor-pointer">
            <Bell className="w-3.5 h-3.5 text-primary" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground rounded-full text-[9px] flex items-center justify-center font-bold">3</span>
          </Button>
        </div>
      </div>

      {/* 4 Thẻ KPI Cốt lõi: Doanh Thu, Đơn Hàng, Nhân Sự Đi Làm, Doanh Số TB */}
      <ReplitQuickStats />

      {/* Phân hệ Doanh Thu / Doanh Số (Trái) & Điểm Danh / Nhân Sự Đi Làm (Phải) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 col-span-12">
          <ReplitResourceUsage />
        </div>
        <div className="lg:col-span-5 col-span-12">
          <ReplitAgentTasks />
        </div>
      </div>

      {/* Bảng Quản Lý Đơn Hàng & Doanh Số Theo Nhân Sự Phụ Trách */}
      <ReplitRecentProjects />
    </div>
  );
};

export default ModernDashboardPage;
