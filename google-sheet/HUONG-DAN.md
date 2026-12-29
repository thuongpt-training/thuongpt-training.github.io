# Nối form website với Google Sheet

1. Mở Google Sheet lưu khách hàng, chọn **Tiện ích mở rộng > Apps Script**.
2. Xóa đoạn mã có sẵn, dán toàn bộ `Code.gs`, bấm lưu.
3. Chọn hàm `setup`, bấm **Chạy** và cấp quyền. Email thử sẽ được gửi tới `NOTIFY_EMAIL`.
4. Chọn **Triển khai > Tùy chọn triển khai mới > Ứng dụng web**. Thực thi bằng tư cách: **Tôi**. Người có quyền truy cập: **Bất kỳ ai**.
5. Chép địa chỉ kết thúc bằng `/exec`, dán vào `leadEndpoint` trong `src/data/content.ts`.

Khi sửa mã, vào **Quản lý các tùy chọn triển khai**, sửa bản đang chạy và chọn phiên bản mới để giữ nguyên địa chỉ.
Người có quyền truy cập "Bất kỳ ai" chỉ cho phép gửi form, không cho xem bảng khách hàng.
