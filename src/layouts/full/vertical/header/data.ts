





//   Message Data
interface MessageType {
  title: string;
  avatar: string;
  subtitle: string;
  color: string;
  time: string;
  badgeColor: string;
  isRead?: boolean;
}

import user1 from "@/assets/images/profile/user-1.png";
import user2 from "@/assets/images/profile/user-2.png";
import user3 from "@/assets/images/profile/user-3.png";
import user4 from "@/assets/images/profile/user-4.png";
import user5 from "@/assets/images/profile/user-5.png";

const MessagesLink: MessageType[] = [
  {
    avatar: user1,
    color: "bg-destructive",
    title: "Michell Flintoff",
    subtitle: "You: Yesterdy was great...",
    time: "just now",
    badgeColor: "bg-destructive",
    isRead: false,
  },
  {
    avatar: user2,
    color: "bg-primary",
    title: "Bianca Anderson",
    subtitle: "Nice looking dress you...",
    time: "5 mins ago",
    badgeColor: "bg-primary",
    isRead: false,
  },
  {
    avatar: user3,
    color: "bg-secondary",
    title: "Andrew Johnson",
    subtitle: "Sent a photo",
    time: "10 mins ago",
    badgeColor: "bg-chart-2",
    isRead: false,
  },
  {
    avatar: user4,
    color: "bg-chart-2",
    title: "Jolly Cummins",
    subtitle: "If I don't like something",
    time: "5 days ago",
    badgeColor: "bg-chart-4",
    isRead: true,
  },
  {
    avatar: user5,
    color: "bg-chart-1",
    title: "Josh Macklow",
    subtitle: "$230 deducted from account",
    time: "year ago",
    badgeColor: "bg-chart-2",
    isRead: true,
  },
];


//   Notification Data
import { ShoppingBag, UserCheck, AlertCircle, Clock, LucideIcon, Home, User, Files, Settings } from 'lucide-react';

interface NotificationType {
  title: string;
  icon: LucideIcon;
  subtitle: string;
  bgcolor: string;
  color: string;
  time: string;
  isRead?: boolean;
}

const Notification: NotificationType[] = [
  {
    icon: ShoppingBag,
    bgcolor: "bg-primary/10",
    color: 'text-primary',
    title: "Đơn hàng mới #ORD-8825",
    subtitle: "Vũ Hải Đăng vừa đặt đơn giá trị $1,140",
    time: "10 phút trước",
    isRead: false,
  },
  {
    icon: UserCheck,
    bgcolor: "bg-emerald-500/10",
    color: 'text-emerald-500',
    title: "Điểm danh hoàn tất",
    subtitle: "48/52 nhân sự đã có mặt đúng giờ",
    time: "08:30 AM",
    isRead: false,
  },
  {
    icon: AlertCircle,
    bgcolor: "bg-red-500/10",
    color: 'text-red-500',
    title: "Cảnh báo công nợ",
    subtitle: "2 hóa đơn quá hạn cần thanh toán",
    time: "Hôm nay",
    isRead: false,
  },
  {
    icon: Clock,
    bgcolor: "bg-cyan-500/10",
    color: 'text-cyan-500',
    title: "Lịch phân ca tuần mới",
    subtitle: "Đã cập nhật ca làm việc cho Phòng Sales A",
    time: "Hôm qua",
    isRead: true,
  },
];

interface profileType {
  avatar: LucideIcon;
  title: string;
  href: string;
  badge: boolean;
}

const profileDD: profileType[] = [
  {
    avatar: Home,
    title: 'Trang chủ',
    href: '/',
    badge: false
  },
  {
    avatar: User,
    title: 'Hồ sơ cá nhân',
    href: '/pages/user-profile',
    badge: false
  },
  {
    avatar: Files,
    title: 'Hóa đơn & Thanh toán',
    href: '/pages/invoices',
    badge: true
  },
  {
    avatar: Settings,
    title: 'Cài đặt hệ thống',
    href: '/pages/form',
    badge: false
  }
];

export {
  MessagesLink,
  Notification,
  profileDD,
};

