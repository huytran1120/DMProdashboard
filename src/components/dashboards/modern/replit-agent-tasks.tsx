import React from "react";
import {
  UserCheck,
  Clock,
  Plus,
  CheckCircle2,
  AlertCircle,
  Calendar,
} from "lucide-react";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DashboardCard } from "../../shared/dashboard-card";
import { Button } from "@/components/ui/button";

interface StaffAttendanceItem {
  id: string;
  name: string;
  role: string;
  department: string;
  checkInTime: string;
  shift: string;
  status: "on-time" | "late" | "leave";
  salesToday?: string;
}

const ATTENDANCE_LIST: StaffAttendanceItem[] = [
  {
    id: "emp-01",
    name: "Nguyễn Văn Hùng",
    role: "Trưởng nhóm Kinh doanh",
    department: "Phòng Sales A",
    checkInTime: "07:55 AM",
    shift: "Ca sáng (08:00 - 17:00)",
    status: "on-time",
    salesToday: "$3,450",
  },
  {
    id: "emp-02",
    name: "Trần Thị Mai",
    role: "Chuyên viên Tư vấn",
    department: "Phòng Sales B",
    checkInTime: "08:01 AM",
    shift: "Ca sáng (08:00 - 17:00)",
    status: "on-time",
    salesToday: "$2,890",
  },
  {
    id: "emp-03",
    name: "Lê Hoàng Nam",
    role: "Quản lý Giao vận & Kho",
    department: "Kho vận Logistics",
    checkInTime: "08:20 AM",
    shift: "Ca sáng (08:00 - 17:00)",
    status: "late",
    salesToday: "48 đơn xuất",
  },
  {
    id: "emp-04",
    name: "Phạm Thu Trang",
    role: "Chăm sóc Khách hàng",
    department: "Bộ phận CSKH",
    checkInTime: "07:48 AM",
    shift: "Ca sáng (08:00 - 17:00)",
    status: "on-time",
    salesToday: "34 tickets",
  },
  {
    id: "emp-05",
    name: "Đặng Minh Quân",
    role: "Chuyên viên Kinh doanh",
    department: "Phòng Sales A",
    checkInTime: "--:--",
    shift: "Nghỉ phép năm (Có lương)",
    status: "leave",
  },
];

export const ReplitAgentTasks: React.FC = () => {
  return (
    <DashboardCard className="h-full flex flex-col justify-between">
      <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between border-b border-border/60 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-500 flex items-center justify-center border border-cyan-500/20">
            <UserCheck className="w-4 h-4" />
          </div>
        <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-base font-bold text-foreground">
                Điểm Danh & Nhân Sự Đi Làm
              </CardTitle>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/15 text-emerald-500 rounded-full border border-emerald-500/25 shrink-0">
                48/52
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Giám sát giờ vào ca, chuyên cần và hiệu suất nhân viên trong ngày
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="text-xs flex items-center gap-1.5 border-border hover:border-primary/40 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-primary" />
          <span className="hidden sm:inline">Chấm công thủ công</span>
        </Button>
      </CardHeader>

      <CardContent className="p-5 space-y-3">
        {ATTENDANCE_LIST.map((emp) => {
          return (
            <div
              key={emp.id}
              className="p-3.5 rounded-xl border border-border/70 bg-card hover:bg-muted/40 hover:border-border transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-xs text-primary shrink-0">
                  {emp.name.split(" ").slice(-1)[0].charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-xs md:text-sm text-foreground">
                      {emp.name}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-medium">
                      {emp.department}
                    </span>
                  </div>
                  <div className="text-[11px] text-muted-foreground flex items-center gap-2 mt-0.5">
                    <span>{emp.role}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      {emp.shift}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                {emp.status === "on-time" && (
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-500 border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      {emp.checkInTime}
                    </span>
                    {emp.salesToday && (
                      <div className="text-[11px] font-mono font-semibold text-primary">
                        {emp.salesToday}
                      </div>
                    )}
                  </div>
                )}

                {emp.status === "late" && (
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-orange-500/15 text-orange-500 border border-orange-500/20">
                      <AlertCircle className="w-3 h-3" />
                      Muộn {emp.checkInTime}
                    </span>
                    {emp.salesToday && (
                      <div className="text-[11px] font-mono text-muted-foreground">
                        {emp.salesToday}
                      </div>
                    )}
                  </div>
                )}

                {emp.status === "leave" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-muted text-muted-foreground border border-border">
                    <Calendar className="w-3 h-3" />
                    Nghỉ phép
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </DashboardCard>
  );
};

export default ReplitAgentTasks;
