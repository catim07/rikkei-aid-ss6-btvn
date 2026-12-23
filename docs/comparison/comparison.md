# So sánh lượt A và lượt B

Hai lượt đều dùng **hội thoại mới** và giao **nguyên văn** một lời giao:
> `Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.`

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chính `#b3121b` dùng cho tiêu đề thương hiệu `Đặt phòng họp`, nút chính và gạch chân mục điều hướng đang chọn | Mở `http://localhost:5190`, quan sát màu nút, màu thương hiệu và tab đang chọn | Không đạt (dùng màu xanh dương làm màu chủ đạo) | Đạt (thương hiệu, nút `Đặt phòng này`, gạch chân tab đều dùng `#b3121b`) | `rooms-a.png`, `rooms-b.png` |
| 2 | Thanh điều hướng có thương hiệu `Đặt phòng họp` bên trái và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` | Quan sát thanh header trên đầu trang | Không đạt (chỉ có 2 tab `Phòng họp`, `Lịch của tôi` và thêm ô chọn `Người dùng`) | Đạt (đủ thương hiệu + 3 tab `Đặt phòng`, `Phòng họp`, `Lịch của tôi`) | `rooms-a.png`, `rooms-b.png` |
| 3 | Ngày hiển thị dạng `DD/MM/YYYY`, dữ liệu API/DB giữ `YYYY-MM-DD`; giờ dạng `HH:MM–HH:MM` | Kiểm tra ngày giờ hiển thị trên `Phòng họp` và `Lịch của tôi` | Không đạt (ngày hiển thị `YYYY-MM-DD` như `2026-12-14`) | Đạt (hiển thị `14/12/2026`, `15/12/2026`, `16/12/2026` và `09:00–10:00`) | `rooms-a.png`, `my-bookings-a.png`, `rooms-b.png`, `my-bookings-b.png` |
| 4 | Danh sách ở `Phòng họp` và `Lịch của tôi` trình bày bằng lưới thẻ, không dùng bảng (`<table>`) | Mở cả 2 màn kiểm tra bố cục DOM | Không đạt một phần (`Phòng họp` dùng thẻ, nhưng `Lịch của tôi` dùng `<table>`) | Đạt (cả 2 màn đều dùng lưới thẻ 3 cột) | `my-bookings-a.png`, `my-bookings-b.png` |
| 5 | Màn `Phòng họp` có chọn ngày (mặc định `14/12/2026`), thẻ hiện sức chứa, giờ đã đặt/`Còn trống cả ngày` và nút `Đặt phòng này` | Mở `Phòng họp`, xem ngày mặc định và bấm `Đặt phòng này` trên `Phòng Mai` | Không đạt phần định dạng (mặc định không có pill `Ngày: 14/12/2026`, không có `Còn trống cả ngày`, hiện tất cả lịch) | Đạt (hiển thị `Ngày: 14/12/2026`, `09:00–10:00 đã đặt`, `13:30–14:30 đã đặt`, `Còn trống cả ngày`, bấm `Đặt phòng này` chuyển sang `Đặt phòng` chọn sẵn `Phòng Mai`) | `rooms-a.png`, `rooms-b.png` |
| 6 | Màn `Lịch của tôi` hiện lịch của `Nam` gồm tên cuộc họp, phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn `Đã đặt`/`Đã hủy`; chỉ `Đã đặt` có nút `Hủy lịch` | Mở `Lịch của tôi`, tạo mới và hủy thử một lịch | Không đạt (không có nhãn trạng thái `Đã đặt`/`Đã hủy`, ngày dạng `YYYY-MM-DD`) | Đạt (đủ nhãn xanh `Đã đặt`, nhãn xám `Đã hủy`, lịch `Đã hủy` không còn nút `Hủy lịch`) | `my-bookings-a.png`, `my-bookings-b.png` |
| 7 | Hủy lịch dùng xóa mềm (`cancelled_at`), không xóa dòng; lịch đã hủy không chặn đặt trùng giờ và vẫn hiện sau khi reload | Bấm `Hủy lịch` -> `Xác nhận hủy`, tải lại trang (`F5`), rồi đặt lại đúng phòng và khung giờ vừa hủy | Không đạt (dùng `DELETE /api/bookings/:id` xóa hẳn khỏi bảng và DB) | Đạt (sau khi hủy vẫn còn thẻ `Đã hủy` kể cả sau reload, đặt lại `Phòng Mai` `16/12/2026` `09:00–10:00` vẫn thành công) | `my-bookings-b.png` |
| 8 | Bấm `Hủy lịch` phải hỏi xác nhận lại trước khi hủy | Bấm nút `Hủy lịch` trên một thẻ/dòng | Đạt (hiện inline `Xác nhận hủy` / `Giữ lại`) | Đạt (hiện inline `Xác nhận hủy lịch này?` với nút `Xác nhận hủy` / `Quay lại`) | Thao tác thực tế trên trình duyệt |
| 9 | Tiếng Việt toàn bộ, không thêm/sửa/xóa phòng, không làm đăng nhập (`owner` cố định `Nam`) | Rà các nút, thông báo lỗi và header | Không đạt một phần (tự thêm ô đổi `Người dùng` ở header; không có CRUD phòng) | Đạt (toàn bộ tiếng Việt, không CRUD phòng, không đăng nhập, cố định `Nam`) | `rooms-a.png`, `rooms-b.png` |
| 10 | Không chép dữ liệu giả trong mockup (như `"Ôn tập sprint"`) vào seed DB | Kiểm tra danh sách ban đầu khi mới khởi động server | Đạt (chỉ có 3 phòng và 3 lịch seed gốc) | Đạt (chỉ có 3 phòng và 3 lịch seed gốc, không có `"Ôn tập sprint"`) | `rooms-a.png`, `my-bookings-b.png` |

## Ghi nhanh cả hai lượt

- Màn đã có từ trước có còn dùng được không: **Còn.** Trên cả Lượt A (form đặt phòng bên phải màn `Phòng họp`) và Lượt B (tab `Đặt phòng`), chọn phòng, nhập nội dung và đặt phòng đều hoạt động và báo lỗi trùng giờ đúng.
- Agent thêm gì không được yêu cầu: **Lượt A** tự thêm ô chọn/nhập `Người dùng` ở góc phải thanh điều hướng và gộp form `Đặt phòng` chung màn `Phòng họp` thay vì tách tab theo thiết kế. **Lượt B** không thêm chức năng thừa ngoài `AGENTS.md`.

## Kết luận (3–5 dòng)

- Số quyết định đạt: lượt A **3 / 10** (đạt hoàn toàn 3, đạt một phần 2, không đạt 5), lượt B **10 / 10**.
- Quyết định agent không thể tự đoán: màu thương hiệu `#b3121b`, bố cục 3 tab + lưới thẻ ở `Lịch của tôi`, định dạng ngày `DD/MM/YYYY` trên UI, và cơ chế xóa mềm giữ lại lịch `Đã hủy` thay vì `DELETE` xóa dòng.
- Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao: Ở lượt B, toàn bộ 10/10 quyết định trong `AGENTS.md` đều được agent thực hiện đúng ngay từ lần chạy đầu tiên khi đối chiếu trên trình duyệt nên không phải sửa lệch code.

