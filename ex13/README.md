# Bài 13 · Đồng hồ số

**CSE122 · Nguyễn Hoà Đông · 2551261003**

Đồng hồ 24 giờ dùng ảnh GIF, đổi chữ số mỗi giây và cập nhật ngay khi mở lại thẻ.

![Giao diện Đồng hồ số trên Cốc Cốc](images/preview.jpg)

## Chạy trên máy

Mở trực tiếp `index.html` hoặc chạy từ thư mục bài bằng Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Truy cập `127.0.0.1:8000` và nhấn Ctrl+C để dừng máy chủ.

## Mã nguồn

[index.html](index.html) · [css/style.css](css/style.css) · [js/script.js](js/script.js)

Giữ nguyên đường dẫn tương đối và chữ hoa, chữ thường của các tệp khi chuyển máy.

## Sử dụng và kiểm tra

So sánh giờ với đồng hồ hệ thống. Khi đổi tab, bộ đếm tạm dừng và đồng bộ ngay khi quay lại. Sáu chữ số và hai dấu hai chấm dùng ảnh cục bộ, thời gian đầy đủ có trong nhãn trợ năng.

Để chạy bằng máy chủ cục bộ, mở Terminal tại thư mục `ex13`, chạy `python3 -m http.server 8000` rồi nhập `localhost:8000` vào thanh địa chỉ Cốc Cốc. Không cần cài thư viện.
