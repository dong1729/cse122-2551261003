# Bài 25 · Du lịch với Navbar và Grid

**CSE122 · Nguyễn Hoà Đông · 2551261003**

Trang dùng Bootstrap 5.3 qua CDN nên cần mạng. Menu thu gọn ở màn hình nhỏ. Ba thẻ điểm đến xếp dọc dưới 768 px.

![Giao diện Du lịch với Navbar và Grid trên Cốc Cốc](images/preview.jpg)

## Chạy trên máy

Mở trực tiếp `index.html` hoặc chạy từ thư mục bài bằng Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Truy cập `127.0.0.1:8000` và nhấn Ctrl+C để dừng máy chủ.

## Mã nguồn

[index.html](index.html) · [css/style.css](css/style.css)

Giữ nguyên đường dẫn tương đối và chữ hoa, chữ thường của các tệp khi chuyển máy.

## Kiểm tra trên trình duyệt

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở menu trên điện thoại | Ba liên kết hiện khi mở và ẩn khi đóng |
| Chọn Điểm đến rồi Trang chủ | Trang lần lượt tới lưới ảnh rồi đầu trang |

Từ thư mục gốc, chạy `npm run serve` với Python 3 và npm đã cài đặt. Mở `127.0.0.1:8000/ex25/`.

[Nguyễn Hoà Đông · GitHub](https://github.com/dong1729)

## Xem trên điện thoại

Dùng Tab để chuyển thẳng đến nội dung chính. Kiểm tra ảnh đầu tiên có các đảo đá vôi trên vịnh và liên kết mở đúng địa danh.

<details>
<summary>Cốc Cốc · 390 × 900 px · chế độ tối</summary>

<img src="images/mobile-dark.jpg" width="295" alt="Bài 25 ở chiều rộng 390 px" />

</details>
