# 17 · Đăng ký tài khoản

![Giao diện máy tính](images/preview.jpg)

**HTML5, JavaScript** · Nguyễn Hoà Đông · 2551261003

Mở `index.html` bằng Cốc Cốc. Thu cửa sổ xuống 390 px để xem bố cục điện thoại.

Thử tên một ký tự, email thiếu tên miền và mật khẩu dưới sáu ký tự. Sau khi xác nhận đúng, sửa lại mật khẩu để kiểm tra lỗi khớp. Dữ liệu chỉ được kiểm tra trên máy.

## Sử dụng và kiểm tra

Dùng Tab để nhập lần lượt họ tên, email, mật khẩu và xác nhận. Nhấn Đăng ký khi bỏ trống để đưa con trỏ về trường lỗi đầu tiên. Chỉnh mật khẩu sau khi xác nhận để kiểm tra lại hai ô. Không dùng mật khẩu thật.

Để chạy bằng máy chủ cục bộ, mở Terminal tại thư mục `ex17`, chạy `python3 -m http.server 8000` rồi nhập `localhost:8000` vào thanh địa chỉ Cốc Cốc. Không cần cài thư viện.

## Kiểm tra trên trình duyệt

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Gửi khi cả bốn ô trống | Bốn lỗi xuất hiện, con trỏ về họ tên |
| Thử a..b@example.org và an@tlu.edu.vn | Địa chỉ thứ nhất bị từ chối, địa chỉ sau hợp lệ |
| Đổi mật khẩu sau khi đã xác nhận | Thông báo thành công bị xoá ngay và ô xác nhận báo không khớp |

Từ thư mục gốc, chạy `npm run serve` với Python 3 và npm đã cài đặt. Mở `127.0.0.1:8000/ex17/`.

[Nguyễn Hoà Đông · GitHub](https://github.com/dong1729)

## Kiểm tra phản hồi

Nhập sáu dấu cách vào mật khẩu rồi thay bằng sáu ký tự. Phân biệt lỗi toàn khoảng trắng với lỗi quá ngắn. Đổi giao diện hệ thống sang tối và kiểm tra cả ô đúng, sai và chưa nhập. Các lớp the-dk, tb, loi và ok giữ theo bảng selector trong đề.
