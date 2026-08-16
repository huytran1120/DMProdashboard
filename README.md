# DMPro Dashboard

Dashboard quản lý nhân sự, chấm công, đơn hàng và doanh thu được xây dựng bằng React + Vite.

## Tổng quan

DMPro là ứng dụng SPA chạy phía client, phù hợp cho việc theo dõi hoạt động vận hành trong một giao diện quản trị tập trung.

Các khu vực chính:

- Dashboard tổng quan với số liệu, biểu đồ và hoạt động gần đây
- Quản lý đơn hàng, doanh thu và hóa đơn
- Điểm danh, lịch làm việc và phân ca
- Hồ sơ nhân viên
- Blog, ghi chú và ticket nội bộ
- Biểu mẫu, bảng dữ liệu và thư viện icon
- Đăng nhập, đăng ký, quên mật khẩu, xác thực hai bước và trang bảo trì
- Hỗ trợ giao diện sáng/tối và responsive cho màn hình nhỏ

## Công nghệ

- React 19 và TypeScript
- Vite 8
- React Router
- Tailwind CSS v4
- Base UI và các primitive theo phong cách shadcn
- Recharts cho biểu đồ
- TanStack Table cho bảng dữ liệu
- SWR và MSW cho dữ liệu mock phía client
- Lucide React và Iconify cho icon
- TipTap cho trình soạn thảo nội dung

## Yêu cầu

- Node.js 20 trở lên
- npm

## Cài đặt và chạy local

```bash
npm install
npm run dev
```

Mở ứng dụng tại [http://localhost:5173](http://localhost:5173).

## Các lệnh thường dùng

| Lệnh | Mô tả |
| --- | --- |
| `npm run dev` | Chạy máy chủ phát triển với hot reload |
| `npm run build` | Type-check TypeScript và tạo bản build production |
| `npm run preview` | Chạy thử bản build production local |
| `npm run lint` | Kiểm tra lỗi ESLint |

## Các route chính

| Route | Màn hình |
| --- | --- |
| `/` | Dashboard tổng quan |
| `/pages/orders` | Đơn hàng |
| `/pages/revenue` | Doanh thu |
| `/pages/invoices` | Hóa đơn và thanh toán |
| `/apps/notes` | Điểm danh và ghi chú |
| `/apps/tickets` | Lịch làm việc và ticket |
| `/pages/user-profile` | Hồ sơ nhân viên |
| `/pages/tables` | Bảng dữ liệu |
| `/pages/form` | Biểu mẫu và cấu hình |
| `/apps/blog/post` | Danh sách bài viết |
| `/auth/auth2/login` | Đăng nhập |

## Cấu trúc thư mục

```text
src/
├── api/          Dữ liệu mock, fetcher và MSW handlers
├── assets/       Hình ảnh, logo và tài nguyên tĩnh
├── components/   Component dùng chung và component theo tính năng
├── context/      Context cho theme và các feature
├── css/          Style toàn cục và style theo trang
├── hooks/        Custom hooks
├── layouts/      Layout dashboard và layout trang auth
├── routes/       Khai báo route React Router
├── types/        Kiểu dữ liệu dùng chung
└── views/        Các màn hình theo route
```

## Dữ liệu mock

Dự án hiện chưa có backend riêng. Các request được xử lý bằng Mock Service Worker và dữ liệu tĩnh trong `src/api`.

Khi thêm feature mới, nên giữ quy trình:

1. Thêm dữ liệu mock trong `src/api/<feature>`.
2. Đăng ký handler trong `src/api/mocks/handlers`.
3. Dùng SWR và fetcher chung để đọc hoặc cập nhật dữ liệu.
4. Tạo view và route tương ứng.

## Build và triển khai

Build production:

```bash
npm run build
npm run preview
```

Dự án hỗ trợ triển khai dạng static với Netlify hoặc Docker/Nginx. File cấu hình liên quan:

- `netlify.toml` cho SPA fallback trên Netlify
- `Dockerfile` để build image
- `nginx.conf` cho máy chủ Nginx

## Đóng góp

Trước khi tạo commit, nên chạy:

```bash
npm run lint
npm run build
```

Giữ thay đổi tập trung theo từng tính năng và ưu tiên component, pattern đã có trong `src`.

## License

Xem chi tiết trong [LICENSE](LICENSE).