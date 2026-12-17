# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | In a fresh independent review, compare `ex04/docs/specs/booking-window.md` strictly against `ex04/docs/team-answers.md`. Report every ambiguity/open question, unsupported addition, contradiction/change to a decided answer, and omission of a decided requirement. For each, cite exact spec wording and suggested resolution grounded in team-answers. Also identify any unclear acceptance criteria. Do not edit files. Keep the report concise but complete; do not rely on any parent review. | Phát hiện mâu thuẫn về một tháng/14 ngày, ngày thứ 14, xử lý lịch cũ và màn quản trị; nêu phần tự thêm, thiếu kiểm tra máy chủ, thiếu nội dung lỗi, thiếu hôm nay/ngày quá khứ và tiêu chí nghiệm thu mơ hồ. Chỉ ra team answers chưa chốt việc đổi giờ. | Đối chiếu từng phát hiện với `team-answers.md`; ghi bảng từng câu, phân loại và quyết định ở `docs/spec-review.md`. |
| 2 | Edit only `ex04/docs/specs/booking-window.md` to make it deterministic and fully consistent with `ex04/docs/team-answers.md`. Do not write code or change any other file. Preserve the document's Vietnamese style/structure where reasonable. Use these decisions: - Latest bookable date is 14 calendar days from today, inclusive (today is allowed; day 14 is allowed; dates before today and from day 15 onward are rejected). - Existing bookings stay unchanged even if beyond the window. - Server-side enforcement is mandatory; UI-only blocking is insufficient. State clearly that the error identifies the latest allowed date. UI may provide early feedback but must not replace server validation. - No admin screen. Remove the proposed optional admin feature. - Remove unsupported scope declarations about per-person limits and exception approvals; team answers did not decide them. - The team did not decide whether a time-only edit rechecks the window. Resolve this explicitly: changing only the time while keeping the booked date does not recheck the booking-window rule because it creates no new date booking; if the date is changed, the new date must pass server validation. Include the rationale in a concise note so the deliberate resolution is documented. - Replace vague or open-ended acceptance criteria with testable criteria covering allowed boundary, today, past date, day 15, server rejection, error wording, and existing bookings. After editing, report the exact file changed and a concise summary of its substantive changes. Do not claim tests were run. | Sửa spec theo các quyết định đã giao, thay tiêu chí mơ hồ bằng ca có thể kiểm tra. | Đọc lại toàn văn spec đã sửa và so với sáu quyết định trong `team-answers.md`; đóng gói bản spec cùng bảng duyệt này. Không chạy code hoặc test vì yêu cầu chỉ sửa spec. |

## 2. Quyết định đã chốt

| Tình huống | Bạn chọn | Lý do |
|---|---|---|
| Mốc cho phép | Từ hôm nay đến ngày thứ 14, tính cả hai đầu | Team answers quy định rõ 14 ngày và tính cả ngày thứ 14; hôm nay đặt được. |
| Lịch cũ | Giữ nguyên, kể cả lịch xa hơn 14 ngày | Team answers chốt rõ. |
| Kiểm tra và lỗi | Máy chủ từ chối; lỗi nêu ngày tối đa còn đặt | Team answers chốt rõ, tránh chỉ chặn ở giao diện. |
| Màn quản trị | Không làm | Team answers chốt rõ. |
| Chỉ đổi giờ / đổi ngày | Chỉ đổi giờ và giữ ngày thì không kiểm lại; đổi ngày thì kiểm ngày mới ở máy chủ | Chưa có câu trả lời; chọn không coi thao tác đổi giờ là tạo ngày đặt mới, nhưng kiểm ngày mới nếu ngày thay đổi. |
| Hạn mức theo người / duyệt ngoại lệ | Không đưa thành quy tắc trong spec | Chưa có câu trả lời nên không tự đặt thêm ràng buộc sản phẩm. |

## 3. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán

- Lệch gì: Bản spec ban đầu có các câu tự thêm hoặc chưa chốt: hạn mức theo người/duyệt ngoại lệ; chỉ kiểm ở màn Đặt phòng; việc đổi giờ; và lựa chọn hủy lịch cũ. Bản sửa đã bỏ hoặc chốt rõ các điểm này.
- Phát hiện bằng cách nào: Đối chiếu spec ban đầu với `team-answers.md`, sau đó nhờ một agent độc lập rà lại; chi tiết nằm trong `docs/spec-review.md`.
- Đã xử lý và kiểm lại ra sao: Giao agent sửa riêng spec; đọc lại toàn văn và xác nhận các mốc, kiểm tra máy chủ, nội dung lỗi, lịch cũ và tiêu chí nghiệm thu.
- Agent duyệt độc lập tìm thêm các thiếu sót quan trọng, gồm từ chối tại máy chủ, nội dung lỗi và hôm nay/ngày quá khứ. Agent không báo nhầm câu trả lời của team; tuy nhiên bảng này làm rõ “hạn mức theo người/duyệt ngoại lệ” và “chỉ kiểm ở màn Đặt phòng” là nội dung spec tự thêm, không chỉ là thiếu chi tiết.

## 4. Đối chiếu quy tắc agent tự đặt

| STT | Quy tắc trong spec ban đầu | Xử lý |
|---|---|---|
| 1 | Cửa sổ “một tháng” | Thay bằng 14 ngày, tính cả ngày cuối. |
| 2 | Hạn mức theo người; duyệt ngoại lệ | Bỏ vì team chưa chốt. |
| 3 | Có thể thêm màn quản trị | Bỏ; team chốt không làm. |
| 4 | Lịch cũ có thể bị hủy | Chốt giữ nguyên theo team answers. |
| 5 | Ngày cuối có thể được tính hoặc không | Chốt ngày thứ 14 hợp lệ theo team answers. |
| 6 | Chỉ kiểm ở màn Đặt phòng | Thay bằng bắt buộc kiểm và từ chối tại máy chủ. |
| 7 | Chỉ đổi giờ không cần kiểm lại | Ghi nhận đây là điểm chưa có đáp án; tự chốt rõ trong spec. |
