# 29 · Bảng kết quả học tập

Bootstrap 6, Pagination

![Giao diện bài 29 trên máy tính](images/preview.jpg)

## Cài đặt

Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 qua jsDelivr. Từ thư mục gốc của kho, chạy lệnh sau với npm và Python 3.

    npm run serve

Mở [bài 29 trên máy](http://127.0.0.1:8000/ex29/) bằng Cốc Cốc. Nhấn Ctrl+C trong Terminal để dừng máy chủ.

## Sử dụng

Cuộn ngang bảng trên điện thoại. Phân trang mô phỏng trạng thái chọn từ 1 đến 3 theo đề. Năm sinh viên mẫu được giữ nguyên.

Chọn trang cuối rồi bấm Trước. Kiểm tra nút Sau được bật lại và chỉ một liên kết có aria-current.

## Cấu trúc

[index.html](index.html) · [css/style.css](css/style.css) · [js/script.js](js/script.js)

## Kiểm tra trên trình duyệt

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Dùng Home, End hoặc phím mũi tên rồi nhấn Enter | Tiêu điểm chuyển tới số trang, Enter xác nhận trang đang chọn |
| Đưa tiêu điểm tới bảng trên điện thoại | Cuộn ngang trong bảng mà trang không tràn |
| Chọn trang 3 rồi Trước | Nút Sau bị khoá ở trang 3 và hoạt động lại ở trang 2 |

## Xem trên điện thoại

Từ trang 2 chọn Sau. Khi đến trang 3, tiêu điểm chuyển về số 3 vì nút Sau bị vô hiệu hoá. Dữ liệu năm dòng là mẫu tĩnh.

<details>
<summary>Cốc Cốc · 390 × 900 px · chế độ tối</summary>

<img src="images/mobile-dark.jpg" width="295" alt="Bài 29 ở chiều rộng 390 px" />

</details>

## Tác giả

[Nguyễn Hoà Đông](https://github.com/dong1729) · 2551261003 · CSE122
