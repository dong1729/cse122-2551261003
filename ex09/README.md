# Bài 09 · Hồ sơ cá nhân trực tuyến

**Nguyễn Hoà Đông · 2551261003 · CSE122**

Trang CV của Nguyễn Văn An, sinh viên CNTT khóa 67. Hồ sơ dùng HTML và CSS thuần. Chữ **NA** nằm trong vòng tròn tạo bằng CSS nên trang vẫn hiển thị đầy đủ khi mở ngoại tuyến.

![CV hai cột trên Cốc Cốc ở chiều rộng 892 px](images/desktop.png)

<details>
<summary>Xem giao diện điện thoại ở chế độ tối · 390 px</summary>

![Thông tin liên hệ phía trên và bốn mục chi tiết phía dưới](images/mobile-dark.png)

</details>

## Chạy thử

Mở [index.html](index.html) trên máy bằng Cốc Cốc. Giữ [css/style.css](css/style.css) đúng vị trí để trang nạp được giao diện. Hai ảnh trong `images/` chỉ dùng để minh họa README.

Nếu máy đã có npm và Python 3, có thể chạy `npm start` trong thư mục `ex09/`, rồi mở `127.0.0.1:8009`. Dừng máy chủ bằng `Ctrl+C`.

## Bố cục theo đề

| Thành phần | Cách trình bày |
| --- | --- |
| `article.the-cv` | Grid `280px 1fr`, rộng tối đa 860 px, bo góc 12 px |
| `aside.cot-trai` | Nền chuyển từ `#1565C0` đến `#0D3F7A`. Tên và avatar căn giữa, thông tin liên hệ căn trái |
| `.avatar` | Vòng tròn trắng 110 × 110 px, chữ xanh căn giữa bằng Flexbox |
| `.cot-phai h3` | Bốn tiêu đề màu `#1565C0` với đường kẻ dưới 2 px màu `#E3EBF5` ở giao diện sáng |
| `.skills` | Năm thẻ kỹ năng bo góc 999 px, tự xuống hàng khi thiếu chỗ |

Các tên `the-cv`, `cot-trai`, `cot-phai` và `avatar` giữ theo bảng selector của đề. Các class bổ sung là `contact-list`, `skills` và `visually-hidden`.

Họ tên là `h1`. Tiêu đề `h2` “Thông tin chi tiết” dành cho trình đọc màn hình, nhóm bốn mục `h3` mà vẫn giữ bố cục mẫu. Email và số điện thoại dùng `mailto:` và `tel:`. Đề chỉ cho tên Portfolio, Facebook và LinkedIn nên ba đường dẫn này mang tính minh họa.

## Kiểm tra trên Cốc Cốc

- Ở 320, 390 và 640 px, hai cột xếp dọc. Ở 641 và 892 px, thông tin cá nhân nằm bên trái.
- Khi tăng cỡ chữ gốc lên 200% ở 320 và 641 px, chữ NA vẫn nằm trong vòng tròn và các thẻ kỹ năng tự xuống hàng.
- Phím `Tab` đi lần lượt qua email, số điện thoại, GitHub, Portfolio, Facebook và LinkedIn. Viền chọn cho biết liên kết đang được chọn.
- Giao diện tự đổi theo chế độ sáng hoặc tối của thiết bị. Bản in dùng nền trắng và gói gọn trong một trang.

## Liên kết trong CV

Thông tin Nguyễn Văn An và các liên kết mạng xã hội là dữ liệu minh hoạ. Khi dùng CV thật, thay cả nội dung hiển thị lẫn đích mailto, tel và hồ sơ cá nhân. [Mã nguồn bài 09](https://github.com/dong1729/cse122-2551261003/tree/main/ex09) · [Tác giả](https://github.com/dong1729).
