# 16 · Danh sách việc cần làm

![Giao diện máy tính](images/preview.jpg)

**DOM, Flexbox** · Nguyễn Hoà Đông · 2551261003

Mở `index.html` bằng Cốc Cốc. Thu cửa sổ xuống 390 px để xem bố cục điện thoại.

Nhập một việc và nhấn Enter. Đánh dấu việc mới rồi xoá nó. Bộ đếm phải tăng, giảm rồi giữ nguyên. Tải lại để kiểm tra danh sách đã lưu, kể cả khi xoá hết.

## Sử dụng và kiểm tra

Tên việc tối đa 150 ký tự. Thử nhập toàn dấu cách, sau đó nhập hai việc trùng tên và xoá một việc. Danh sách lưu trong localStorage với khóa ex16.tasks.v1. Khi bị chặn lưu trữ, ứng dụng vẫn chạy trong phiên hiện tại. Để khôi phục ba việc mẫu, xoá khóa này rồi tải lại trang. Khi nhập việc, nội dung người dùng được hiển thị dưới dạng văn bản.

Để chạy bằng máy chủ cục bộ, mở Terminal tại thư mục `ex16`, chạy `python3 -m http.server 8000` rồi nhập `localhost:8000` vào thanh địa chỉ Cốc Cốc. Không cần cài thư viện.

## Kiểm tra trên trình duyệt

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Nhấn Enter với toàn khoảng trắng | Hiện lỗi ngay dưới ô, bộ đếm không đổi |
| Thêm hai việc trùng tên và đánh dấu một việc | Chỉ dòng được chọn bị gạch ngang |
| Xoá hết rồi thêm lại | Gợi ý trống biến mất, bộ đếm trở về 1 |

Từ thư mục gốc, chạy `npm run serve` với Python 3 và npm đã cài đặt. Mở `127.0.0.1:8000/ex16/`.

[Nguyễn Hoà Đông · GitHub](https://github.com/dong1729)

## Cấu trúc

- index.html chứa biểu mẫu và danh sách.
- css/style.css định dạng hai chế độ màu và ô đánh dấu.
- js/script.js quản lý trạng thái, bộ đếm và lưu trữ.
- images/preview.jpg minh hoạ giao diện.
