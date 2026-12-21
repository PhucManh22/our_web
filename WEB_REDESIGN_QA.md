# Our Story · Báo cáo giao diện web

## Phạm vi

So sánh phiên bản gốc df917e1 với giao diện trên nhánh design/our-story-web. Thử bằng Playwright trên Chrome Linux, dữ liệu và API giả lập ở 127.0.0.1. Ảnh minh họa được tạo bằng AI, dùng lặp lại để mô phỏng ảnh cá nhân. Bộ ảnh trước thay đổi dùng font dự phòng vì chặn Google Fonts trong môi trường thử. Bản mới dùng font WOFF2 tại chỗ. Lớp nền bản đồ trong ảnh thử là ô minh họa hoặc trạng thái mất kết nối.

| Khu vực | Thay đổi và kiểm tra |
|---|---|
| Đăng nhập | Nền riêng, hiện mật khẩu, trạng thái chờ và lỗi 401. Không có yêu cầu /api/media trước khi đăng nhập trong lần kiểm tra. |
| Trang chủ | Bộ đếm dùng phép tính giờ Việt Nam hiện có. Ảnh hero vẫn tải qua Bearer. Thử phát và dừng âm thanh mẫu. |
| Timeline | Nhóm năm, ảnh kiểu Polaroid và bố cục một sự kiện. Mở chi tiết và form nhật ký, thử giữ nội dung hoặc bỏ thay đổi khi nhấn Escape. |
| Bản đồ | Mở rộng và thu nhỏ, chọn marker, mở chi tiết địa điểm. Giả lập lỗi 503, kiểm tra fallback rồi thử lại. |
| Album | Tìm theo tên, lọc năm, mở album, lưới theo tháng, chuyển sang 3D, chuyển ảnh bằng phím, zoom, chọn ảnh và hủy xóa. |
| Tải ảnh | Gửi một WebP và hai HEIC tạo bằng phần mềm qua xử lý client và multipart đến API giả. Kiểm tra báo lỗi khi JPEG hỏng. |
| Thư | Mở thư và thư khóa, kiểm tra giới hạn thao tác, mở form viết thư. Bản nháp dùng trường status hiện có, cần bấm Lưu. |
| Form | Mở form sự kiện, nhật ký, album, chuyến đi, viết thư và đổi mật khẩu. Không gửi thay đổi lên máy chủ thật. |
| Lỗi và trạng thái rỗng | Kiểm tra thư viện chậm, API library trả 500 rồi thử lại, dữ liệu rỗng, ảnh không hợp lệ và sai mật khẩu. |
| Tách app | Mô phỏng Capacitor và navigator.standalone trong Chrome. Kiểm tra stylesheet mới không được nạp, điều hướng từng màn hình của Capacitor vẫn hoạt động. |

## Responsive và accessibility

Kiểm tra chiều rộng tài liệu và biên của các phần tử trên trang có dữ liệu mẫu. Không phát hiện tràn ngang tài liệu ở 11 viewport.

- Desktop gồm 1920×1080, 1536×864, 1440×900, 1366×768 và 1280×720.
- Tablet gồm 1024×768 và 768×1024.
- Mobile gồm 430×932, 390×844, 375×812 và 320×568.

Kiểm tra bổ sung form, bottom navigation, filter và lightbox ở 768, 390 và 320 px. Chạy với chế độ giảm chuyển động và mặc định. Axe-core không báo vi phạm với các tag wcag2a, wcag2aa, wcag21aa, wcag22aa trên trang đã đăng nhập 1440 px và màn khóa 390 px. Các lỗi HTTP 401, 500 và 503 được tạo chủ động khi thử lỗi. Không ghi nhận ngoại lệ JavaScript chưa xử lý trong lần chạy cuối.

## Giới hạn

Chưa chứng nhận WCAG, kiểm thử bằng trình đọc màn hình, thiết bị thật, Safari hoặc Firefox. Chưa kiểm tra dịch vụ bản đồ thật hoạt động trọn vẹn, mạng production, ghi dữ liệu D1/R2, liên kết tệp thực tế, đăng nhập thật, đổi mật khẩu, xóa thật, kéo thả từ hệ điều hành hoặc HEIC chụp trên iPhone. Không chạy sync, migration hay deploy.

## Xem local

Trong thư mục dự án có package.json, dùng Node và các dependency đã cài, chạy `npm run dev` rồi mở http://localhost:8788 trong tab trình duyệt thông thường. Nếu chưa có dependency thì chạy `npm ci` trước. Đăng nhập cần môi trường Wrangler local đã cấu hình secret, D1 và mật khẩu local. Dữ liệu R2 production không tự xuất hiện. Xem bộ ảnh so sánh riêng nếu máy chưa có dữ liệu thử.

## Tệp

- public/index.html chọn font và stylesheet theo nền tảng.
- public/app.js nối các hàm hiển thị với luồng dữ liệu sẵn có.
- public/story/web.js và public/story/web.css chứa thành phần và giao diện trình duyệt.
- public/story/dusk.webp là nền minh họa công khai. public/story/fonts.css và public/story/fonts/ chứa font và giấy phép.
- DESIGN_SYSTEM.md ghi lại quy ước. WEB_REDESIGN_QA.md là báo cáo này.
