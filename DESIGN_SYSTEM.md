# Our Story · Chúng mình

Giao diện trình duyệt là một cuốn album đọc theo chiều dọc. Trang bìa dùng tranh hoàng hôn tạo bằng AI, hai nhân vật hư cấu. Sau đăng nhập, ảnh hero riêng của hai người chiếm trọn khung mở đầu. Bốn chương tiếp theo là ngày đặc biệt, hành trình, album và thư.

## Quy ước

- Nền chocolate #120D10, bề mặt #1E151A, lớp nổi #2A1D23. Chữ ivory #FFF5F7, chữ phụ #CFB8C1, nhấn #F5B8C6 và champagne #D8B88C. Nút chính dùng chữ tối trên nền blush. Dùng đường viền đậm hơn cho trường nhập.
- Playfair Display cho tiêu đề và số ngày, Be Vietnam Pro cho điều hướng, văn bản và biểu mẫu, Dancing Script cho nét bút trang trí. Font WOFF2 tự lưu trữ gồm tập ký tự Latin và tiếng Việt từ Fontsource, giấy phép trong public/story/fonts.
- Nhịp 4, 8, 12, 16, 24, 32, 48, 64 px. Cột nội dung tối đa 1280 px. Màn hình hẹp chuyển sang thanh dưới, lưới ảnh hai cột và bộ lọc dạng bottom sheet.
- Mỗi chương có số thứ tự, tiêu đề và một hành động chính. Ảnh sự kiện có khung giấy, ảnh album phủ nền, thư có nếp gấp và dấu niêm phong. Icon SVG dùng nét mảnh và nhãn văn bản.
- Phản hồi 180 ms, chuyển thành phần 320 ms, xuất hiện 560 ms. Tắt chuyển động khi prefers-reduced-motion. Thứ tự đọc vẫn theo DOM. Focus rõ, vùng chạm tối thiểu 44 px cho điều khiển ứng dụng.
- Giao diện chỉ áp dụng trong browser. App shell của Capacitor và PWA standalone giữ stylesheet và điều hướng cũ. Không lưu dữ liệu riêng trong service worker hoặc URL. Thư khóa dựa trên phản hồi server. Bản nháp dùng trạng thái draft của API hiện có.

## Cơ sở thiết kế

UI UX Pro Max đề xuất kể chuyện theo cuộn và phối script với serif. Chỉ dùng script cho chi tiết ngắn để đọc tiếng Việt dễ hơn. Dùng nền tối theo brief, ưu tiên độ tương phản, thao tác chạm và khả năng giảm chuyển động. Kiểm tra cả khi ảnh chưa tải, không có dữ liệu và dịch vụ bản đồ lỗi.
