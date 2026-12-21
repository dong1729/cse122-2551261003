# 20 · Hiệu ứng ảnh

![Giao diện máy tính](images/preview.jpg)

**CSS Filter, SVG, DOM** · Nguyễn Hoà Đông · 2551261003

Mở `index.html` bằng Cốc Cốc. Thu cửa sổ xuống 390 px để xem bố cục điện thoại.

Chọn lần lượt 13 nút, từ Gray đến Alpha. Mỗi lần chỉ có một hiệu ứng được áp dụng. Wave dùng bộ lọc SVG nội trang.

## Đối chiếu với đề

Kiểm tra trạng thái ban đầu bằng cách tải lại trang. Gray là nút duy nhất được chọn. Ảnh hoa hồng dùng đúng định dạng PNG. Mã trong js/script.js đồng bộ trạng thái aria-pressed với hiệu ứng trên ảnh.

## Kiểm tra trên trình duyệt

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Chọn Flip H rồi Gray | Ảnh trở lại chiều ban đầu và chuyển xám |
| Chọn Wave bằng Space | Ảnh gợn sóng và chỉ Wave có vạch dưới |

Từ thư mục gốc, chạy `npm run serve` với Python 3 và npm đã cài đặt. Mở `127.0.0.1:8000/ex20/`.

[Nguyễn Hoà Đông · GitHub](https://github.com/dong1729)

## Xem trên điện thoại

Dùng Tab chọn Gray rồi nhấn mũi tên trái để chuyển sang Alpha. Mũi tên phải đưa lựa chọn về Gray.

<details>
<summary>Cốc Cốc · 390 × 900 px · chế độ tối</summary>

<img src="images/mobile-dark.jpg" width="295" alt="Bài 20 ở chiều rộng 390 px" />

</details>
