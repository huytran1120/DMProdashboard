import React from "react";
import {
  ShoppingBag,
  Receipt,
  Download,
  CheckCircle2,
  RefreshCw,
  Clock,
  User,
  ExternalLink,
  Plus,
} from "lucide-react";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DashboardCard } from "../../shared/dashboard-card";
import { Button } from "@/components/ui/button";

interface OrderItem {
  id: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  salesRep: string;
  products: string;
  amount: string;
  status: "completed" | "shipping" | "pending";
  date: string;
}

const ORDER_LIST: OrderItem[] = [
  {
    id: "ord-1",
    orderCode: "#ORD-8821",
    customerName: "Công ty CP Công Nghệ Alpha",
    customerPhone: "0908 123 456",
    salesRep: "Nguyễn Văn Hùng",
    products: "20x Bàn phím cơ công thái học + 20x Chuột không dây",
    amount: "$4,250.00",
    status: "completed",
    date: "Hôm nay 10:30",
  },
  {
    id: "ord-2",
    orderCode: "#ORD-8822",
    customerName: "Trần Bảo Long",
    customerPhone: "0912 789 123",
    salesRep: "Trần Thị Mai",
    products: "1x Màn hình Dell UltraSharp 32'' 4K HDR",
    amount: "$899.00",
    status: "shipping",
    date: "Hôm nay 09:45",
  },
  {
    id: "ord-3",
    orderCode: "#ORD-8823",
    customerName: "Tập đoàn Bất Động Sản Nova",
    customerPhone: "0988 555 666",
    salesRep: "Nguyễn Văn Hùng",
    products: "15x Tai nghe chống ồn Sony WH-1000XM5",
    amount: "$5,980.00",
    status: "completed",
    date: "Hôm nay 08:20",
  },
  {
    id: "ord-4",
    orderCode: "#ORD-8824",
    customerName: "Lê Minh Tuấn",
    customerPhone: "0977 444 333",
    salesRep: "Phạm Thu Trang",
    products: "2x Đồng hồ thông minh Apple Watch Ultra 2",
    amount: "$1,598.00",
    status: "shipping",
    date: "Hôm qua 16:40",
  },
  {
    id: "ord-5",
    orderCode: "#ORD-8825",
    customerName: "Vũ Hải Đăng",
    customerPhone: "0933 222 111",
    salesRep: "Trần Thị Mai",
    products: "3x Loa Marshall Stanmore III",
    amount: "$1,140.00",
    status: "pending",
    date: "Hôm qua 14:15",
  },
];

export const ReplitRecentProjects: React.FC = () => {
  return (
    <DashboardCard>
      <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between border-b border-border/60 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/15 text-primary flex items-center justify-center border border-primary/20">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <CardTitle className="text-base font-bold text-foreground">
              Quản Lý Đơn Hàng & Doanh Số Gần Đây
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Theo dõi đơn hàng theo thời gian thực và nhân sự kinh doanh phụ trách
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-xs border-border hover:border-primary/40 cursor-pointer">
            <Download className="w-3.5 h-3.5 mr-1.5 text-primary" />
            <span>Xuất Báo Cáo Excel</span>
          </Button>
          <Button size="sm" className="text-xs bg-primary hover:bg-primary/90 text-primary-foreground font-semibold cursor-pointer">
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            <span>Tạo Đơn Hàng Mới</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border/60 bg-muted/30 text-muted-foreground font-semibold">
                <th className="p-3.5 pl-5">Mã Đơn & Thời Gian</th>
                <th className="p-3.5">Khách Hàng & Liên Hệ</th>
                <th className="p-3.5">Nhân Viên Phụ Trách</th>
                <th className="p-3.5">Sản Phẩm</th>
                <th className="p-3.5">Tổng Tiền</th>
                <th className="p-3.5">Trạng Thái</th>
                <th className="p-3.5 pr-5 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {ORDER_LIST.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-muted/30 transition-colors group"
                >
                  <td className="p-3.5 pl-5">
                    <div className="font-bold text-primary font-mono text-xs">
                      {order.orderCode}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {order.date}
                    </div>
                  </td>

                  <td className="p-3.5">
                    <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {order.customerName}
                    </div>
                    <div className="text-[11px] text-muted-foreground font-mono">
                      {order.customerPhone}
                    </div>
                  </td>

                  <td className="p-3.5">
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-foreground font-medium text-[11px]">
                      <User className="w-3 h-3 text-primary" />
                      <span>{order.salesRep}</span>
                    </div>
                  </td>

                  <td className="p-3.5">
                    <div className="text-muted-foreground text-[11px] leading-relaxed max-w-[200px]">
                      {order.products}
                    </div>
                  </td>

                  <td className="p-3.5 font-mono font-bold text-foreground text-sm">
                    {order.amount}
                  </td>

                  <td className="p-3.5">
                    {order.status === "completed" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-500 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        Đã giao & Thu tiền
                      </span>
                    )}
                    {order.status === "shipping" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-primary/15 text-primary border border-primary/20">
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        Đang giao hàng
                      </span>
                    )}
                    {order.status === "pending" && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-muted text-muted-foreground border border-border">
                        <Clock className="w-3 h-3" />
                        Chờ xử lý kho
                      </span>
                    )}
                  </td>

                  <td className="p-3.5 pr-5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-[11px] font-medium text-primary hover:text-primary hover:bg-primary/10 cursor-pointer"
                        title="Xem hóa đơn"
                      >
                        <Receipt className="w-3.5 h-3.5 mr-1" />
                        <span>Hóa đơn</span>
                      </Button>
                      <button
                        className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border hover:border-primary/40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        title="Chi tiết đơn hàng"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            {/* Summary footer */}
            <tfoot>
              <tr className="border-t border-border bg-muted/20">
                <td colSpan={4} className="p-3.5 pl-5 text-xs font-semibold text-muted-foreground">
                  Tổng cộng: 5 đơn hàng
                </td>
                <td className="p-3.5 font-mono font-bold text-foreground text-sm text-primary">
                  $13,867.00
                </td>
                <td colSpan={2} className="p-3.5 text-xs text-muted-foreground">
                  3 Hoàn tất · 2 Đang giao
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </CardContent>
    </DashboardCard>
  );
};

export default ReplitRecentProjects;
