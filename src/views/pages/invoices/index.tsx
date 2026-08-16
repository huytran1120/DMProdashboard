import React, { useState } from "react";
import {
  Receipt,
  Search,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Printer,
  Send,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface InvoiceItem {
  id: string;
  invoiceCode: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  issueDate: string;
  dueDate: string;
  amount: string;
  tax: string;
  total: string;
  paymentMethod: string;
  status: "paid" | "pending" | "overdue";
}

const INVOICES: InvoiceItem[] = [
  { id: "inv-1", invoiceCode: "INV-2026-0881", orderCode: "#ORD-8821", customerName: "Công ty CP Công Nghệ Alpha", customerPhone: "0908 123 456", issueDate: "16/08/2026", dueDate: "23/08/2026", amount: "$4,250.00", tax: "$425.00", total: "$4,675.00", paymentMethod: "Chuyển khoản", status: "paid" },
  { id: "inv-2", invoiceCode: "INV-2026-0882", orderCode: "#ORD-8822", customerName: "Trần Bảo Long", customerPhone: "0912 789 123", issueDate: "16/08/2026", dueDate: "23/08/2026", amount: "$899.00", tax: "$89.90", total: "$988.90", paymentMethod: "COD", status: "pending" },
  { id: "inv-3", invoiceCode: "INV-2026-0883", orderCode: "#ORD-8823", customerName: "Tập đoàn Bất Động Sản Nova", customerPhone: "0988 555 666", issueDate: "16/08/2026", dueDate: "23/08/2026", amount: "$5,980.00", tax: "$598.00", total: "$6,578.00", paymentMethod: "Thẻ tín dụng", status: "paid" },
  { id: "inv-4", invoiceCode: "INV-2026-0879", orderCode: "#ORD-8820", customerName: "Phạm Minh Đức", customerPhone: "0901 999 888", issueDate: "15/08/2026", dueDate: "22/08/2026", amount: "$6,400.00", tax: "$640.00", total: "$7,040.00", paymentMethod: "Chuyển khoản", status: "paid" },
  { id: "inv-5", invoiceCode: "INV-2026-0878", orderCode: "#ORD-8819", customerName: "Hoàng Thị Lan", customerPhone: "0922 333 444", issueDate: "15/08/2026", dueDate: "22/08/2026", amount: "$1,599.00", tax: "$159.90", total: "$1,758.90", paymentMethod: "COD", status: "overdue" },
  { id: "inv-6", invoiceCode: "INV-2026-0877", orderCode: "#ORD-8818", customerName: "Công ty TNHH Việt Phát", customerPhone: "024 3333 4444", issueDate: "14/08/2026", dueDate: "21/08/2026", amount: "$3,750.00", tax: "$375.00", total: "$4,125.00", paymentMethod: "Thẻ tín dụng", status: "paid" },
  { id: "inv-7", invoiceCode: "INV-2026-0870", orderCode: "#ORD-8812", customerName: "Nguyễn Thị Bảo Châu", customerPhone: "0966 111 222", issueDate: "12/08/2026", dueDate: "19/08/2026", amount: "$2,200.00", tax: "$220.00", total: "$2,420.00", paymentMethod: "Ví điện tử", status: "overdue" },
];

const STATUS_CFG = {
  paid: { label: "Đã thanh toán", icon: CheckCircle2, cls: "bg-emerald-500/15 text-emerald-500 border-emerald-500/20" },
  pending: { label: "Chờ thanh toán", icon: Clock, cls: "bg-amber-500/15 text-amber-500 border-amber-500/20" },
  overdue: { label: "Quá hạn", icon: AlertCircle, cls: "bg-red-500/15 text-red-500 border-red-500/20" },
};

export default function InvoicesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = INVOICES.filter((inv) => {
    const matchSearch = inv.invoiceCode.toLowerCase().includes(search.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(search.toLowerCase()) ||
      inv.orderCode.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPaid = INVOICES.filter((i) => i.status === "paid").reduce((s, i) => s + parseFloat(i.total.replace(/[$,]/g, "")), 0);
  const totalPending = INVOICES.filter((i) => i.status === "pending" || i.status === "overdue").reduce((s, i) => s + parseFloat(i.total.replace(/[$,]/g, "")), 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
            <Receipt className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Hóa Đơn & Thanh Toán</h1>
            <p className="text-xs text-muted-foreground">Quản lý hóa đơn, theo dõi công nợ và lịch sử thanh toán</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-xs border-border hover:border-primary/40 cursor-pointer gap-1.5">
            <Download className="w-3.5 h-3.5 text-primary" />Xuất Excel
          </Button>
          <Button size="sm" className="text-xs bg-primary hover:bg-primary/90 text-primary-foreground font-semibold cursor-pointer gap-1.5">
            <Receipt className="w-3.5 h-3.5" />Tạo hóa đơn
          </Button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Tổng hóa đơn", value: `${INVOICES.length}`, color: "text-foreground" },
          { label: "Đã thu tiền", value: `${INVOICES.filter((i) => i.status === "paid").length}`, color: "text-emerald-500" },
          { label: "Chưa thanh toán / Quá hạn", value: `${INVOICES.filter((i) => i.status !== "paid").length}`, color: "text-red-500" },
          { label: "Tổng đã thu", value: `$${totalPaid.toLocaleString()}`, color: "text-primary" },
        ].map((kpi, i) => (
          <div key={i} className="p-3.5 rounded-xl border border-border/70 bg-card">
            <p className="text-xs text-muted-foreground">{kpi.label}</p>
            <p className={`text-xl font-extrabold mt-1 ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Public debt alert */}
      {totalPending > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-xl border border-red-500/30 bg-red-500/10">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-500">Cảnh báo công nợ</p>
            <p className="text-xs text-muted-foreground">
              Còn <strong className="text-red-400">${totalPending.toLocaleString()}</strong> chưa được thanh toán ({INVOICES.filter((i) => i.status !== "paid").length} hóa đơn) — bao gồm {INVOICES.filter((i) => i.status === "overdue").length} hóa đơn <strong className="text-red-400">quá hạn</strong>. Cần liên hệ khách hàng ngay.
            </p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Tìm mã hóa đơn, khách hàng, mã đơn hàng..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition"
          />
        </div>
        <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/60">
          {(["all", "paid", "pending", "overdue"] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${statusFilter === s ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-card"}`}>
              {s === "all" ? "Tất cả" : s === "paid" ? "Đã thu" : s === "pending" ? "Chờ TT" : "Quá hạn"}
            </button>
          ))}
        </div>
      </div>

      {/* Invoice Table */}
      <div className="rounded-xl border border-border/70 bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border/60 bg-muted/30 text-muted-foreground font-semibold text-[11px] uppercase tracking-wide">
                <th className="p-3.5 pl-5">Mã Hóa Đơn</th>
                <th className="p-3.5">Mã Đơn Hàng</th>
                <th className="p-3.5">Khách Hàng</th>
                <th className="p-3.5">Ngày Lập</th>
                <th className="p-3.5">Hạn TT</th>
                <th className="p-3.5">Phương Thức</th>
                <th className="p-3.5">Tổng (Có VAT)</th>
                <th className="p-3.5">Trạng Thái</th>
                <th className="p-3.5 pr-5 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="p-10 text-center text-muted-foreground">Không tìm thấy hóa đơn phù hợp</td></tr>
              )}
              {filtered.map((inv) => {
                const cfg = STATUS_CFG[inv.status];
                const Icon = cfg.icon;
                return (
                  <tr key={inv.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="p-3.5 pl-5">
                      <div className="font-bold text-primary font-mono">{inv.invoiceCode}</div>
                      <div className="text-[10px] text-muted-foreground">VAT 10%: {inv.tax}</div>
                    </td>
                    <td className="p-3.5">
                      <span className="font-mono text-muted-foreground">{inv.orderCode}</span>
                    </td>
                    <td className="p-3.5">
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{inv.customerName}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{inv.customerPhone}</div>
                    </td>
                    <td className="p-3.5 text-muted-foreground">{inv.issueDate}</td>
                    <td className="p-3.5">
                      <span className={inv.status === "overdue" ? "text-red-500 font-semibold" : "text-muted-foreground"}>
                        {inv.dueDate}
                      </span>
                    </td>
                    <td className="p-3.5 text-muted-foreground">{inv.paymentMethod}</td>
                    <td className="p-3.5 font-mono font-bold text-foreground">{inv.total}</td>
                    <td className="p-3.5">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${cfg.cls}`}>
                        <Icon className="w-3 h-3" />
                        {cfg.label}
                      </span>
                    </td>
                    <td className="p-3.5 pr-5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border hover:border-primary/40 text-muted-foreground hover:text-primary transition-colors cursor-pointer" title="In hóa đơn">
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                        <button className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border hover:border-primary/40 text-muted-foreground hover:text-primary transition-colors cursor-pointer" title="Gửi email khách hàng">
                          <Send className="w-3.5 h-3.5" />
                        </button>
                        <button className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border hover:border-primary/40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer" title="Xem chi tiết">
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
                  Hiển thị {filtered.length} / {INVOICES.length} hóa đơn
                </td>
                <td className="p-3.5 font-mono font-bold text-primary text-sm">
                  ${filtered.reduce((s, i) => s + parseFloat(i.total.replace(/[$,]/g, "")), 0).toLocaleString()}
                </td>
                <td colSpan={2} className="p-3.5 pr-5 text-right">
                  <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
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
