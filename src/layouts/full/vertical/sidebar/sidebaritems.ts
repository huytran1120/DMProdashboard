import {
  LucideIcon,
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
  UserCheck,
  Users,
  Settings,
  Receipt,
  Clock,
} from "lucide-react";
import { uniqueId } from "lodash";

export interface ChildItem {
  id?: number | string;
  name: string;
  icon?: LucideIcon;
  items?: ChildItem[];
  item?: unknown;
  url?: string;
  color?: string;
  disabled?: boolean;
  subtitle?: string;
  badge?: boolean;
  badgeType?: string;
  badgeContent?: string;
  isActive?: boolean;
  external?: boolean;
  isPro?: boolean;
}

export interface MenuItem {
  heading?: string;
  name?: string;
  icon?: LucideIcon;
  id?: number;
  to?: string;
  item?: MenuItem[];
  items?: ChildItem[];
  url?: string;
  disabled?: boolean;
  subtitle?: string;
  badgeType?: string;
  badge?: boolean;
  badgeContent?: string;
  isActive?: boolean;
  isPro?: boolean;
}

const SidebarContent: MenuItem[] = [
  {
    heading: "TỔNG QUAN HỆ THỐNG",
    items: [
      {
        id: uniqueId(),
        name: "Bảng điều khiển chính",
        icon: LayoutDashboard,
        url: "/",
        badge: true,
        badgeType: "primary",
        badgeContent: "Live",
      },
    ],
  },
  {
    heading: "QUẢN LÝ ĐƠN HÀNG & DOANH SỐ",
    items: [
      {
        id: uniqueId(),
        name: "Danh sách đơn hàng",
        icon: ShoppingBag,
        url: "/pages/orders",
      },
      {
        id: uniqueId(),
        name: "Báo cáo doanh thu",
        icon: TrendingUp,
        url: "/pages/revenue",
      },
      {
        id: uniqueId(),
        name: "Hóa đơn & Thanh toán",
        icon: Receipt,
        url: "/pages/invoices",
      },
    ],
  },
  {
    heading: "QUẢN LÝ NHÂN SỰ & CHẤM CÔNG",
    items: [
      {
        id: uniqueId(),
        name: "Điểm danh & Đi làm",
        icon: UserCheck,
        url: "/apps/notes",
        badge: true,
        badgeType: "primary",
        badgeContent: "48/52",
      },
      {
        id: uniqueId(),
        name: "Lịch làm việc & Phân ca",
        icon: Clock,
        url: "/apps/tickets",
      },
      {
        id: uniqueId(),
        name: "Hồ sơ nhân viên",
        icon: Users,
        url: "/pages/user-profile",
      },
    ],
  },
  {
    heading: "HỆ THỐNG",
    items: [
      {
        id: uniqueId(),
        name: "Cài đặt & Cấu hình",
        icon: Settings,
        url: "/pages/form",
      },
    ],
  },
];

export default SidebarContent;
