# Bảng duyệt spec đặt phòng trước

Đối chiếu `docs/specs/booking-window.md` với `ex04/docs/team-answers.md`, trước khi nhờ agent duyệt.

| STT | Câu trong spec ban đầu | Loại | Chốt lại thế nào |
|---|---|---|---|
| 1 | “chỉ cho đặt trong khoảng một tháng tới” | Đổi điều đã chốt | Cửa sổ là từ hôm nay đến hết ngày thứ 14, tính cả hai đầu mút. |
| 2 | “hạn mức theo người; duyệt ngoại lệ” | Tự thêm | Team answers không chốt hai nội dung này; bỏ khỏi phạm vi thay vì tự tuyên bố không làm. |
| 3 | “Nếu muốn, thêm màn quản trị để đổi số ngày.” | Đổi điều đã chốt | Không làm màn quản trị. |
| 4 | “ngày quá xa hoặc ngày đã qua, web từ chối và báo lỗi phù hợp” | Thiếu | Nêu rõ hôm nay được đặt, ngày trước hôm nay và từ ngày thứ 15 trở đi bị từ chối; máy chủ thực hiện kiểm tra và lỗi nêu ngày xa nhất được đặt. |
| 5 | “Lịch đã đặt từ trước mà vượt giới hạn sẽ bị hủy hoặc giữ nguyên.” | Bỏ ngỏ | Chỉ giữ nguyên lịch đã đặt từ trước; không hủy lịch cũ vì quy tắc mới. |
| 6 | “Ngày cuối cùng của khoảng cho phép có thể được tính hoặc không.” | Bỏ ngỏ | Ngày thứ 14 được tính là hợp lệ. |
| 7 | “Đổi giờ một lịch không cần kiểm giới hạn vì ngày không đổi.” | Tự thêm | Team answers không quyết định trường hợp đổi giờ. Chốt cho spec này: chỉ đổi giờ, giữ nguyên ngày, không chạy lại kiểm tra cửa sổ; nếu đổi ngày thì máy chủ kiểm tra ngày mới. Lý do: thao tác đổi giờ không tạo ngày đặt mới. |
| 8 | “Giới hạn được kiểm ở màn Đặt phòng.” | Tự thêm / thiếu | Câu này tự giới hạn vị trí kiểm tra và không đảm bảo server-side. Bổ sung yêu cầu máy chủ bắt buộc từ chối; kiểm tra giao diện chỉ là hỗ trợ. |
| 9 | “Đặt một ngày trong khoảng cho phép thì thành công” và “ngày quá xa thì hệ thống xử lý hợp lý.” | Thiếu | Tiêu chí mơ hồ; thay bằng ca kiểm thử cụ thể cho hôm nay, ngày thứ 14, ngày quá khứ, ngày thứ 15, lỗi máy chủ và lịch đã đặt trước. |

## Đối chiếu với agent duyệt độc lập

- **Agent tìm thêm được:** bắt đúng mâu thuẫn “một tháng”/14 ngày, lựa chọn bỏ ngỏ ở ngày thứ 14, lựa chọn hủy lịch cũ, đề xuất màn quản trị; nêu thiếu ngày hôm nay, bắt buộc từ chối ở máy chủ và thông tin ngày tối đa trong lỗi; chỉ ra tiêu chí nghiệm thu mơ hồ.
- **Agent báo đúng là chưa chốt:** quy tắc đổi giờ không có trong team answers. Agent đề xuất một cách chốt; đó là đề xuất của agent, không phải câu trả lời đã có của team. Quyết định và lý do được ghi ở dòng 7.
- **Chỗ agent phân loại chưa đủ chính xác:** “hạn mức theo người; duyệt ngoại lệ” không chỉ là phần có thể giữ nếu được xác nhận; đây là các giới hạn phạm vi agent tự thêm vào spec và đã được bỏ. Câu “Giới hạn được kiểm ở màn Đặt phòng” cũng là một ràng buộc triển khai tự thêm, đồng thời bỏ sót yêu cầu kiểm tra máy chủ.
- Không thấy agent duyệt nhầm nội dung đã chốt. Các điểm phân loại nêu trên được hiệu chỉnh trong bảng và spec cuối.

## Các điểm tự chốt chưa có câu trả lời

1. **Chỉ đổi giờ:** không kiểm lại cửa sổ nếu ngày giữ nguyên; nếu ngày đổi thì kiểm ngày mới ở máy chủ. Lý do: không phát sinh ngày đặt mới nếu chỉ đổi giờ.
2. **Hạn mức theo người và duyệt ngoại lệ:** không đưa vào phạm vi spec vì team answers không quyết định; không tự biến chúng thành hành vi sản phẩm.
