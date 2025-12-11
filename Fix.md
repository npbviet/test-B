I. Cần fix:
- Dark Mode: ăn ở biến global, nhưng dùng .dark & { ... }, html.dark && {...} trong module thì không ăn
- Chỉnh lại UI, màu, biến khi đổi các mode
- Chức năng reroll bài AI > disable nút + màn hình render Ui loading...
- Fix icon + màu trong component Alert
- Chuột not allow ở Button
- Sửa lỗi nút đăng xuất





Fix tạm ổn:
- Promt nối tiếp nhau               ok (đang dùng history lưu ở client để tiết kiệm dung lượng firebase)
-> có time nên đổi lại lịch sử promt ở server để render nhanh hơn
- Dùng cho nhiều người dùng khác: Do APP đang ở test mode cần cài đặt thêm role

II. Tính năng thêm:


- Chức năng lấy data mẫu tự tạo chủ đề
- Chức năng hẹn giờ đăng bài 
- Chức năng điều hướng link shopee
- Dùng voice + hình ảnh để gợi ý
