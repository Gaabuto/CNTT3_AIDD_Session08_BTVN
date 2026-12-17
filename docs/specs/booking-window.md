# Spec: Giới hạn đặt phòng trước

## Vấn đề
Có người giữ chỗ trước cả quý rồi không dùng.

## Phạm vi
- Làm: giới hạn ngày đặt phòng trong khoảng từ hôm nay đến 14 ngày kể từ hôm nay, tính cả hai đầu mút.
- Không làm: không có màn quản trị để thay đổi giới hạn.

## Hành vi
- Ngày hôm nay được đặt.
- Ngày thứ 14 kể từ hôm nay được đặt.
- Ngày trước hôm nay không được đặt.
- Ngày từ ngày thứ 15 trở đi không được đặt.
- Việc kiểm tra và từ chối phải được thực hiện ở máy chủ; chặn sớm trên giao diện chỉ là phản hồi hỗ trợ và không thay thế kiểm tra của máy chủ.
- Khi bị từ chối, lỗi phải ghi rõ ngày xa nhất còn đặt được, theo công thức: 14 ngày kể từ hôm nay.
- Lịch đã đặt từ trước được giữ nguyên, kể cả khi ngày đặt nằm ngoài cửa sổ đặt mới.

## Trường hợp biên
- Ngày cuối cùng của khoảng cho phép là ngày thứ 14 kể từ hôm nay và được tính là hợp lệ.
- Khi sửa chỉ giờ mà giữ nguyên ngày đã đặt, không kiểm lại quy tắc cửa sổ đặt phòng vì thao tác không tạo một lần đặt ngày mới.
- Khi sửa ngày của lịch đã đặt, ngày mới phải trải qua kiểm tra máy chủ như một lần đặt mới.

**Ghi chú:** Quyết định không kiểm lại cửa sổ khi chỉ đổi giờ nhằm giữ nguyên lịch đã đặt thay vì tạo điều kiện kiểm tra lại theo một ngày không thay đổi. Nếu ngày bị thay đổi, cần áp dụng giới hạn mới với ngày mới.

## Tiêu chí nghiệm thu
1. Tạo đặt phòng cho ngày thứ 14 kể từ hôm nay thì thành công.
2. Tạo đặt phòng cho hôm nay thì thành công.
3. Tạo đặt phòng cho một ngày trước hôm nay thì máy chủ từ chối.
4. Tạo đặt phòng cho ngày thứ 15 kể từ hôm nay thì máy chủ từ chối.
5. Với mọi lần tạo hoặc thay đổi ngày bị máy chủ từ chối, hệ thống trả lỗi có ghi rõ ngày xa nhất còn đặt được (ngày thứ 14 kể từ hôm nay).
6. Giao diện không được là cơ chế duy nhất chặn đặt ngoài cửa sổ; máy chủ phải từ chối độc lập các yêu cầu ngoài cửa sổ.
7. Lịch đã đặt trước khi quy tắc này áp dụng vẫn giữ nguyên ngay cả khi ngày lịch nằm ngoài cửa sổ đặt 14 ngày.
