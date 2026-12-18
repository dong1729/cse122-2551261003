# Bài 12 · In lịch tờ

**CSE122 · Nguyễn Hoà Đông · 2551261003**

Thử 29/02/2024 và 29/02/2025. Ngày sai giữ nguyên kết quả trước. Nền dùng họa tiết CSS thay cho Nen.gif.

![Giao diện In lịch tờ trên Cốc Cốc](images/preview.jpg)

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

Nhập ngày, tháng, năm từ 1 đến 9999 rồi nhấn Enter. Thử 29/02/2000 và 29/02/1900 để phân biệt năm nhuận thế kỷ. Lời chào dùng giờ máy, độc lập với ngày tra cứu.

Để chạy bằng máy chủ cục bộ, mở Terminal tại thư mục `ex12`, chạy `python3 -m http.server 8000` rồi nhập `localhost:8000` vào thanh địa chỉ Cốc Cốc. Không cần cài thư viện.
