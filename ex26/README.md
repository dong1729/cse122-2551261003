# 26 · Đăng ký Câu lạc bộ Lập trình Web

Bootstrap 6, Validation

![Giao diện bài 26 trên máy tính](images/preview.jpg)

## Cài đặt

Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 qua jsDelivr. Từ thư mục gốc của kho, chạy lệnh sau với npm và Python 3.

    npm run serve

Mở [bài 26 trên máy](http://127.0.0.1:8000/ex26/) bằng Cốc Cốc. Nhấn Ctrl+C trong Terminal để dừng máy chủ.

## Sử dụng

Nhập họ tên, mã sinh viên và email hợp lệ. Chọn lớp, kỹ năng và giữ dấu cam kết. Khi đăng ký, đối chiếu kết quả rồi nhấn Nhập lại để ẩn thông báo. Đây là biểu mẫu thực hành cục bộ.

Thử bỏ trống tên, nhập chữ vào mã sinh viên hoặc nhập email thiếu tên miền. Sửa lại rồi gửi và kiểm tra tên, lớp, kỹ năng trong thông báo.

## Cấu trúc

[index.html](index.html) · [css/style.css](css/style.css) · [js/script.js](js/script.js)

## Kiểm tra trên trình duyệt

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Nhập tên chỉ có dấu cách rồi sửa và đăng ký lại | Chỉ hiện thông báo thành công sau khi thông tin hợp lệ |
| Nhập mã có số 0 ở đầu | Kết quả không làm mất chữ số đầu |
| Bỏ cam kết hoặc nhập tên toàn dấu cách | Không hiện xác nhận thành công |

## Xem trên điện thoại

Nhập toàn dấu cách vào tên, thử gửi rồi sửa lại. Khi đặt lại biểu mẫu, lỗi cũ và kết quả đăng ký phải biến mất.

<details>
<summary>Cốc Cốc · 390 × 900 px · chế độ tối</summary>

<img src="images/mobile-dark.jpg" width="295" alt="Bài 26 ở chiều rộng 390 px" />

</details>

## Tác giả

[Nguyễn Hoà Đông](https://github.com/dong1729) · 2551261003 · CSE122
