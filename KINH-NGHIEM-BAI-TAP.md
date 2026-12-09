# Rút kinh nghiệm từ kết quả chấm bài 01–06

Các điểm sau là kết quả lần nộp đã chấm tại commit `51a2fe43`; sửa mã sau đó không tự thay đổi điểm cũ.

| Bài | Điểm | Nhận xét chính và xử lý |
| --- | --- | --- |
| 01 | 6,8 | Giới hạn chiều rộng khung tính cả padding, hỗ trợ màn hình nhỏ, bổ sung thẻ main. |
| 02 | 3,6 | Sửa đường dẫn CSS và ảnh thành tương đối, đặt lang tiếng Việt. |
| 03 | 6,7 | Thêm bố cục cho màn hình nhỏ và xử lý ảnh float. |
| 04 | 6,3 | Dùng strong cho hai địa danh, sửa dấu gạch ngang trong tiêu đề phụ và điều chỉnh màn hình nhỏ. |
| 05 | 6,4 | Sửa đường dẫn ảnh đúng chữ hoa/thường: rose.gif (tên tệp cũng được đổi thành chữ thường). |
| 06 | 6,8 | Sửa đường dẫn bat.gif (tên tệp cũng được đổi thành chữ thường), cấu trúc đầu bảng, scope và bố cục màn hình nhỏ. |

README chung đã được bổ sung. Ảnh được khai báo kích thước thực để trình duyệt dự trữ không gian.
Nhận xét AI cho rằng các bài 01–04 thiếu thư mục và kho chỉ có một commit không phù hợp với cây thư mục và lịch sử Git thực tế tại commit được chấm. Cần đối chiếu nhận xét tự động với mã và đề trước khi kết luận; các gợi ý như dark mode, JavaScript hay package.json không mặc nhiên là yêu cầu của bài HTML tĩnh. Việc sửa hiện tại không thay đổi lịch sử nộp hoặc điểm đã chấm.

## Checklist cho bài sau

1. Đọc kỹ đề và kiểm tra đủ thư mục, tên tệp và nội dung bắt buộc.
2. Dùng đường dẫn tương đối; kiểm tra chính xác chữ hoa/thường của từng ảnh và CSS.
3. Mở trang trực tiếp và kiểm tra cả màn hình máy tính lẫn điện thoại.
4. Dùng `lang="vi"`, thẻ ngữ nghĩa, alt cho ảnh, và `scope` cho tiêu đề bảng khi phù hợp.
5. Cập nhật README hướng dẫn chạy; kiểm tra thay đổi bằng `git diff`.
6. Commit các thay đổi thực tế theo từng bước với thông điệp rõ ràng; không tạo lịch sử giả.
7. Trước khi nộp, kiểm tra commit đã được đẩy lên GitHub và hệ thống chọn đúng phiên bản.

## Đối chiếu ngày 09/12/2026

- Tại commit `51a2fe4`, cây Git đã có `ex01/index.html`, `ex01/css/style.css` và các cấu trúc tương ứng của `ex02`–`ex04`, kể cả thư mục ảnh. Hệ thống kiểm tra trước khi nộp báo hợp lệ cho cả bốn bài. Đây là kiểm tra cấu trúc hiện tại, không phải chấm lại lần cũ; chưa biết vì sao nhận xét AI cũ nói thiếu thư mục.
- Commit là ảnh chụp toàn bộ repository, nhưng lịch sử *theo đường dẫn bài* cho biết commit nào thay đổi bài đó: tại `51a2fe4`, bài 01 và 02 có nhiều commit liên quan; bài 03, 04, 05 và 06 mỗi bài có một commit liên quan trong lịch sử hiện có. Không nên tính số commit toàn kho như số commit của từng bài, cũng không nên nói cả kho chỉ có một commit.
- Hãy commit theo các giai đoạn thực sự đã làm: khung HTML, nội dung, CSS, kiểm tra/sửa lỗi và tài liệu. Khi cần tạm dừng, có thể commit trạng thái đang làm với thông điệp mô tả rõ; tiếp tục ở commit sau. Không tạo hoặc sửa lịch sử để giả lập tiến độ trong quá khứ.
- Đề bài 04 yêu cầu `text-transform: uppercase`, không yêu cầu thêm hiệu ứng `transform` độc lập. Tránh thêm hiệu ứng chỉ để chiều theo gợi ý AI khi đề không yêu cầu.
- Xem thực tế: ảnh bài 03 hiện là bãi biển có hàng dừa, không đủ căn cứ xác nhận là Vịnh Hạ Long; ảnh bài 04 là thành phố về đêm nhưng không thấy rõ Cầu Rồng. Cần thay bằng ảnh đúng địa danh có nguồn phù hợp khi có tư liệu xác thực.
- Kiểm tra ảnh và tên tệp thực tế, không chỉ đọc tên tệp; dùng tên chữ thường theo quy chuẩn nộp bài.

## Kiểm tra điện thoại và ảnh

- Sáu trang được xem trên trình duyệt ở khung nhìn khoảng 388 × 840 CSS pixel; ảnh và bố cục hiển thị. Bài 02, 03, 05 và 06 chuyển về một cột ở màn hình nhỏ.
- Ảnh bài 02 trước đây có tuyết, khác ảnh mẫu tông vàng trong đề; ảnh hiện tại là ảnh Vạn Lý Trường Thành thay thế, không xác nhận là bản gốc của đề. Ảnh bài 03 và 04 được thay bằng ảnh có nguồn xác định về Vịnh Hạ Long và Cầu Rồng. Nguồn và giấy phép ghi trong README.
- Đối chiếu hình ảnh với ảnh mẫu và nội dung, không chỉ dựa vào tên tệp hoặc đường dẫn. Kiểm tra hiển thị trên cả màn hình rộng và hẹp.
