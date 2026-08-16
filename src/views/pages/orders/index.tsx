import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  Filter,
  Download,
  Plus,
  CheckCircle2,
  RefreshCw,
  Clock,
  User,
  ExternalLink,
  Receipt,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface OrderItem {
  id: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  salesRep: string;
  products: string;
  quantity: number;
  amount: string;
  status: "completed" | "shipping" | "pending" | "cancelled";
  paymentMethod: string;
  date: string;
}

const ALL_ORDERS: OrderItem[] = [
  { id: "o1", orderCode: "#ORD-8821", customerName: "Công ty CP Công Nghệ Alpha", customerPhone: "0908 123 456", salesRep: "Nguyễn Văn Hùng", products: "Bàn phím cơ công thái học + Chuột không dây", quantity: 40, amount: "$4,250.00", status: "completed", paymentMethod: "Chuyển khoản", date: "16/08/2026 10:30" },
  { id: "o2", orderCode: "#ORD-8822", customerName: "Trần Bảo Long", customerPhone: "0912 789 123", salesRep: "Trần Thị Mai", products: "Màn hình Dell UltraSharp 32'' 4K HDR", quantity: 1, amount: "$899.00", status: "shipping", paymentMethod: "COD", date: "16/08/2026 09:45" },
  { id: "o3", orderCode: "#ORD-8823", customerName: "Tập đoàn Bất Động Sản Nova", customerPhone: "0988 555 666", salesRep: "Nguyễn Văn Hùng", products: "Tai nghe chống ồn Sony WH-1000XM5", quantity: 15, amount: "$5,980.00", status: "completed", paymentMethod: "Thẻ tín dụng", date: "16/08/2026 08:20" },
  { id: "o4", orderCode: "#ORD-8824", customerName: "Lê Minh Tuấn", customerPhone: "0977 444 333", salesRep: "Phạm Thu Trang", products: "Apple Watch Ultra 2", quantity: 2, amount: "$1,598.00", status: "shipping", paymentMethod: "Ví điện tử", date: "15/08/2026 16:40" },
  { id: "o5", orderCode: "#ORD-8825", customerName: "Vũ Hải Đăng", customerPhone: "0933 222 111", salesRep: "Trần Thị Mai", products: "Loa Marshall Stanmore III", quantity: 3, amount: "$1,140.00", status: "pending", paymentMethod: "Chuyển khoản", date: "15/08/2026 14:15" },
  { id: "o6", orderCode: "#ORD-8820", customerName: "Phạm Minh Đức", customerPhone: "0901 999 888", salesRep: "Lê Hoàng Nam", products: "Máy tính xách tay MacBook Pro M3", quantity: 2, amount: "$6,400.00", status: "completed", paymentMethod: "Chuyển khoản", date: "15/08/2026 11:00" },
  { id: "o7", orderCode: "#ORD-8819", customerName: "Hoàng Thị Lan", customerPhone: "0922 333 444", salesRep: "Phạm Thu Trang", products: "iPad Pro M4 + Apple Pencil Pro", quantity: 1, amount: "$1,599.00", status: "cancelled", paymentMethod: "COD", date: "15/08/2026 09:10" },
  { id: "o8", orderCode: "#ORD-8818", customerName: "Công ty TNHH Việt Phát", customerPhone: "024 3333 4444", salesRep: "Nguyễn Văn Hùng", products: "Máy in laser màu HP Color LaserJet", quantity: 5, amount: "$3,750.00", status: "completed", paymentMethod: "Thẻ tín dụng", date: "14/08/2026 15:30" },
];

const STATUS_CONFIG = {
  completed: { label: "Đã giao & Thu tiền", icon: CheckCircle2, className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/20" },
  shipping: { label: "Đang giao hàng", icon: RefreshCw, className: "bg-primary/15 text-primary border-primary/20" },
  pending: { label: "Chờ xử lý kho", icon: Clock, className: "bg-amber-500/15 text-amber-500 border-amber-500/20" },
  cancelled: { label: "Đã hủy", icon: Clock, className: "bg-red-500/15 text-red-500 border-red-500/20" },
};

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = ALL_ORDERS.filter((o) => {
    const matchSearch =
      o.orderCode.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.salesRep.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const total = filtered.reduce((sum, o) => sum + parseFloat(o.amount.replace(/[$,]/g, "")), 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Danh Sách Đơn Hàng</h1>
              <p className="text-xs text-muted-foreground">Quản lý và theo dõi tất cả đơn hàng theo thời gian thực</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-xs border-border hover:border-primary/40 cursor-pointer gap-1.5">
            <Download className="w-3.5 h-3.5 text-primary" />
            Xuất Excel
          </Button>
          <Button size="sm" className="text-xs bg-primary hover:bg-primary/90 text-primary-foreground font-semibold cursor-pointer gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            Tạo đơn mới
          </Button>
        </div>
      </div>

      {/* Summary KPI strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Tổng đơn hàng", value: `${ALL_ORDERS.length}`, color: "text-foreground" },
          { label: "Hoàn tất", value: `${ALL_ORDERS.filter((o) => o.status === "completed").length}`, color: "text-emerald-500" },
          { label: "Đang giao", value: `${ALL_ORDERS.filter((o) => o.status === "shipping").length}`, color: "text-primary" },
          { label: "Doanh thu lọc", value: `$${total.toLocaleString()}`, color: "text-foreground" },
        ].map((kpi, i) => (
          <div key={i} className="p-3.5 rounded-xl border border-border/70 bg-card">
            <p className="text-xs text-muted-foreground">{kpi.label}</p>
            <p className={`text-xl font-extrabold mt-1 ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Tìm theo mã đơn, khách hàng, nhân viên..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/60">
            {(["all", "completed", "shipping", "pending", "cancelled"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${statusFilter === s ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-card"}`}
              >
                {s === "all" ? "Tất cả" : s === "completed" ? "Hoàn tất" : s === "shipping" ? "Đang giao" : s === "pending" ? "Chờ xử lý" : "Đã hủy"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border/70 bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border/60 bg-muted/30 text-muted-foreground font-semibold text-[11px] uppercase tracking-wide">
                <th className="p-3.5 pl-5">Mã Đơn</th>
                <th className="p-3.5">Khách Hàng</th>
                <th className="p-3.5">Nhân Viên</th>
                <th className="p-3.5">Sản Phẩm</th>
                <th className="p-3.5 text-center">SL</th>
                <th className="p-3.5">Thanh Toán</th>
                <th className="p-3.5">Tổng Tiền</th>
                <th className="p-3.5">Trạng Thái</th>
                <th className="p-3.5 pr-5 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="p-10 text-center text-muted-foreground">Không tìm thấy đơn hàng phù hợp</td></tr>
              )}
              {filtered.map((order) => {
                const cfg = STATUS_CONFIG[order.status];
                const Icon = cfg.icon;
                return (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="p-3.5 pl-5">
                      <div className="font-bold text-primary font-mono">{order.orderCode}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">{order.date}</div>
                    </td>
                    <td className="p-3.5">
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{order.customerName}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{order.customerPhone}</div>
                    </td>
                    <td className="p-3.5">
                      <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 font-medium text-[11px]">
                        <User className="w-3 h-3 text-primary" />
                        {order.salesRep}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <div className="text-muted-foreground text-[11px] max-w-[180px] leading-relaxed">{order.products}</div>
                    </td>
                    <td className="p-3.5 text-center font-semibold">{order.quantity}</td>
                    <td className="p-3.5 text-[11px] text-muted-foreground">{order.paymentMethod}</td>
                    <td className="p-3.5 font-mono font-bold text-foreground">{order.amount}</td>
                    <td className="p-3.5">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${cfg.className}`}>
                        <Icon className={`w-3 h-3 ${order.status === "shipping" ? "animate-spin" : ""}`} />
                        {cfg.label}
                      </span>
                    </td>
                    <td className="p-3.5 pr-5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-[11px] text-primary hover:bg-primary/10 cursor-pointer">
                          <Receipt className="w-3.5 h-3.5 mr-1" />Hóa đơn
                        </Button>
                        <button className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border hover:border-primary/40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-border bg-muted/20">
                <td colSpan={6} className="p-3.5 pl-5 text-xs font-semibold text-muted-foreground">
                  Hiển thị {filtered.length} / {ALL_ORDERS.length} đơn hàng
                </td>
                <td className="p-3.5 font-mono font-bold text-primary text-sm">${total.toLocaleString()}</td>
                <td colSpan={2} className="p-3.5 text-xs text-muted-foreground text-right pr-5">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1 rounded border border-border hover:border-primary/40 cursor-pointer"><ChevronLeft className="w-3.5 h-3.5" /></button>
                    <span>Trang 1 / 1</span>
                    <button className="p-1 rounded border border-border hover:border-primary/40 cursor-pointer"><ChevronRight className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
