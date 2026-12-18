# 15 · Máy tính bỏ túi

![Giao diện máy tính](images/preview.jpg)

Mở `index.html` trực tiếp trong trình duyệt. Bấm nút hoặc nhập phép tính bằng bàn phím. Dùng Enter để tính, Backspace để sửa và Esc để xóa toàn bộ.

Phím `()` đóng ngoặc khi đã có toán hạng trong ngoặc mở. Có thể gõ trực tiếp từng dấu ngoặc. Phím `%` chia số đứng trước cho 100.

| Thử nhập | Kết quả |
| --- | --- |
| 12 + 8 × 3 | 36 |
| (2 + (3 × 5)) ÷ 2 | 8.5 |
| 120 × 25% | 30 |
| 7 ÷ 0 | Chia cho 0 |

Bộ tính đọc từng số và toán tử theo thứ tự ưu tiên. Kết quả hiển thị tối đa 14 chữ số có nghĩa.

## Sử dụng và kiểm tra

Nguyễn Hoà Đông · 2551261003. Thử 2(3+4) để kiểm tra phép nhân ngầm. Với 7÷0, nhấn Backspace rồi nhập 2 để sửa phép tính mà không xoá cả dòng.

Để chạy bằng máy chủ cục bộ, mở Terminal tại thư mục `ex15`, chạy `python3 -m http.server 8000` rồi nhập `localhost:8000` vào thanh địa chỉ Cốc Cốc. Không cần cài thư viện.
