# Quy ước dự án đặt phòng họp

1. **Màu thương hiệu:** Màu chính `#b3121b` dùng cho tiêu đề thương hiệu `Đặt phòng họp`, nút chính (`Đặt phòng này`, `Đặt phòng`), và gạch chân mục điều hướng đang chọn.
2. **Thanh điều hướng:** Đầu trang có thương hiệu `Đặt phòng họp` bên trái và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; mục đang chọn có chữ và gạch chân màu `#b3121b`.
3. **Định dạng ngày và giờ:** Ngày hiển thị cho người dùng dạng `DD/MM/YYYY` (ví dụ `14/12/2026`), dữ liệu API/DB giữ `YYYY-MM-DD`; khung giờ hiển thị dạng `HH:MM–HH:MM` (dấu en-dash `–`).
4. **Trình bày dạng thẻ:** Mọi danh sách ở màn `Phòng họp` và `Lịch của tôi` đều hiển thị bằng lưới thẻ bo góc, không dùng bảng (`<table>`).
5. **Màn `Phòng họp`:** Có bộ chọn ngày (mặc định `14/12/2026`), mỗi thẻ hiện tên phòng, `Sức chứa: <n> người`, tình trạng giờ đã đặt trong ngày đó (ví dụ `09:00–10:00 đã đặt` hoặc `Còn trống cả ngày`) và nút `Đặt phòng này` chuyển sang màn `Đặt phòng` với phòng đó được chọn sẵn.
6. **Màn `Lịch của tôi`:** Hiển thị các lịch của `Nam`, mỗi thẻ gồm tên cuộc họp, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái (`Đã đặt` hoặc `Đã hủy`); lịch `Đã đặt` có nút `Hủy lịch`, lịch `Đã hủy` không có nút hủy.
7. **Hủy lịch bằng xóa mềm:** Khi hủy lịch, cập nhật trạng thái đã hủy trong DB (`cancelled_at`), không xóa dòng khỏi DB; lịch đã hủy không chặn đặt trùng giờ và vẫn hiển thị ở `Lịch của tôi` với nhãn `Đã hủy`.
8. **Xác nhận trước khi hủy:** Bấm `Hủy lịch` phải hỏi xác nhận lại trước khi gửi lệnh hủy (nút xác nhận ngay trên thẻ hoặc hộp thoại xác nhận rõ ràng).
9. **Ngôn ngữ và phạm vi:** Mọi nhãn và thông báo dùng tiếng Việt; không thêm/sửa/xóa phòng họp và không làm đăng nhập (`owner` cố định là `Nam`).
10. **Không chép dữ liệu giả mockup:** Giữ nguyên dữ liệu seed trong `server/db.js`, không thêm dữ liệu mẫu như `"Ôn tập sprint"` từ ảnh thiết kế.

