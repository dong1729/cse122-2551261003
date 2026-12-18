# Bài 14 · 6 kỳ quan thiên nhiên Việt Nam

**CSE122 · Nguyễn Hoà Đông · 2551261003**

JavaScript tạo sáu thẻ kỳ quan từ mảng dữ liệu. Ảnh cao 150 px có đường viền xanh ở chân.

![Giao diện 6 kỳ quan thiên nhiên Việt Nam trên Cốc Cốc](images/preview.jpg)

## Chạy trên máy

Mở trực tiếp `index.html` hoặc chạy từ thư mục bài bằng Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Truy cập `127.0.0.1:8000` và nhấn Ctrl+C để dừng máy chủ.

## Mã nguồn

[index.html](index.html) · [css/style.css](css/style.css) · [js/data.js](js/data.js) · [js/script.js](js/script.js)

Giữ nguyên đường dẫn tương đối và chữ hoa, chữ thường của các tệp khi chuyển máy.

## Sử dụng và kiểm tra

Dùng Tab di chuyển qua sáu thẻ theo thứ tự. Đổi chiều rộng qua 800 và 540 px để xem lưới ba, hai và một cột. Ở chiều rộng tối đa 540 px, ba ảnh cuối có thể tải trễ.

Hai tệp JavaScript dùng `defer` theo thứ tự dữ liệu trước, giao diện sau để trang vẫn chạy khi mở trực tiếp từ máy.

## Tác giả và liên hệ

[Nguyễn Hoà Đông trên GitHub](https://github.com/dong1729)
