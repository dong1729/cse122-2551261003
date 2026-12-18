# Bài 10 · Liên hệ khách hàng

**CSE122 · Nguyễn Hoà Đông · 2551261003**

Thử nhập toàn dấu cách vào tên hoặc nội dung rồi gửi. Nhập lại xóa thông báo và đưa biểu mẫu về ban đầu. Không gửi dữ liệu ra ngoài.

![Giao diện Liên hệ khách hàng trên Cốc Cốc](images/preview.jpg)

## Chạy trên máy

Mở trực tiếp `index.html` hoặc chạy từ thư mục bài bằng Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Truy cập `127.0.0.1:8000` và nhấn Ctrl+C để dừng máy chủ.

## Mã nguồn

[index.html](index.html) · [css/style.css](css/style.css) · [js/contact.js](js/contact.js)

Giữ nguyên đường dẫn tương đối và chữ hoa, chữ thường của các tệp khi chuyển máy.

## Cách sử dụng

Họ tên, email, chủ đề và nội dung là bắt buộc. Email dùng kiểm tra HTML5. Điện thoại có thể bỏ trống hoặc nhập 8–15 chữ số, cho phép dấu + ở đầu. Nhập lại xoá trạng thái kiểm tra. Hai lớp the-form và dong-2-cot giữ đúng bảng thông số PDF.
