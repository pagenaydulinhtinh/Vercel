# Luna Library — Galaxy Pastel

Website thư viện nội dung tổng hợp với tìm kiếm, lọc thể loại/trạng thái, trang chi tiết dạng modal và form thêm mục.

## Chạy trên máy
1. Cài Node.js (bản LTS).
2. Mở terminal tại thư mục dự án.
3. Chạy `npm install`
4. Chạy `npm run dev`
5. Mở http://localhost:3000

## Deploy miễn phí lên Vercel
1. Tạo tài khoản GitHub và Vercel.
2. Tạo repository mới trên GitHub.
3. Upload toàn bộ file trong thư mục dự án lên repository (giữ nguyên cấu trúc).
4. Vercel → Add New → Project → Import repository.
5. Framework tự nhận diện là Next.js; giữ thiết lập mặc định.
6. Nhấn Deploy. Website sẽ có địa chỉ dạng `ten-du-an.vercel.app`.

## Lưu ý dữ liệu
Bản đầu tiên lưu dữ liệu mẫu và mục mới thêm trong state trên trình duyệt. Dữ liệu mới sẽ mất khi tải lại trang. Để lưu dữ liệu lâu dài, nhiều người dùng cùng truy cập và có trang quản trị đăng nhập, hãy kết nối Supabase ở bước tiếp theo.

## Chỉnh nội dung mẫu
Mở `app/page.tsx`, sửa mảng `initialEntries`. Mỗi mục gồm:
- `name`: Tên
- `category`: Thể loại
- `status`: Đang theo dõi / Hoàn thành / Để dành
- `description`: Mô tả
