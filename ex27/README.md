# 27 · Danh lam thắng cảnh

Bootstrap 6, Dialog, Accordion

![Giao diện bài 27 trên máy tính](images/preview.jpg)

## Cài đặt

Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 qua jsDelivr. Từ thư mục gốc của kho, chạy lệnh sau với npm và Python 3.

    npm run serve

Mở [bài 27 trên máy](http://127.0.0.1:8000/ex27/) bằng Cốc Cốc. Nhấn Ctrl+C trong Terminal để dừng máy chủ.

## Sử dụng

Mở Chi tiết lần lượt trên cả ba thẻ. Tên và lịch trình minh họa thay đổi theo thẻ. Mở Chi phí dự kiến để kiểm tra mục đầu tự đóng.

Mở cả ba hộp thoại và đối chiếu tiêu đề, lịch trình, giá vé với địa danh đã chọn. Thử đóng bằng Esc.

## Cấu trúc

[index.html](index.html) · [css/style.css](css/style.css) · [js/script.js](js/script.js) · [images](images)

## Kiểm tra trên trình duyệt

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Đóng hộp thoại rồi mở địa danh khác | Sự kiện show.bs.dialog cập nhật cả tên, lịch trình và giá vé minh họa |
| Mở Chi tiết ở thẻ thứ hai | Tiêu đề đúng Đồng bằng sông Cửu Long |
| Đóng hộp thoại rồi mở thẻ cuối | Lịch trình thay đổi, không còn nội dung thẻ trước |

## Xem trên điện thoại

Mở lần lượt cả ba thẻ, đối chiếu tên điểm đến với tiêu đề hộp thoại. Khi chiều cao cửa sổ nhỏ, cuộn trong hộp để đến nút đóng.

<details>
<summary>Cốc Cốc · 390 × 900 px · chế độ tối</summary>

<img src="images/mobile-dark.jpg" width="295" alt="Bài 27 ở chiều rộng 390 px" />

</details>

## Tác giả

[Nguyễn Hoà Đông](https://github.com/dong1729) · 2551261003 · CSE122
