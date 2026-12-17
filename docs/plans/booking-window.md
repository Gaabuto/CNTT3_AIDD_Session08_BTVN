# Plan: Giới hạn đặt phòng trước (bản 0.1)

Theo spec `docs/specs/booking-window.md`. Mỗi task là một commit riêng; chỉ sang task sau khi "cách kiểm" đạt.

## Task 1 — Khung app, dữ liệu mẫu
- Express phục vụ `public/` và API; SQLite (`node:sqlite`) với bảng `rooms`, `bookings`.
- Dữ liệu mẫu tạo khi khởi động nếu DB rỗng, gồm **một lịch cũ ở ngày +30** (chèn thẳng, mô phỏng lịch đặt trước khi có quy tắc).
- `GET /api/rooms`, `GET /api/bookings`.
- **Cách kiểm:** `npm start`, mở `/api/rooms` và `/api/bookings` thấy dữ liệu mẫu, có lịch +30 ngày.

## Task 2 — Quy tắc cửa sổ 14 ngày (thuần logic)
- `src/bookingWindow.js`: `today(tz)`, `maxDate(today)` = hôm nay + 14, `checkDate(date, today)` trả `{ok}` hoặc `{ok:false, maxDate, message}`.
- Lời báo nêu ngày xa nhất còn đặt được.
- `GET /api/booking-window` trả `{ today, maxDate }`.
- **Cách kiểm:** `npm test` — hôm nay, +14 đạt; hôm qua, +15 bị từ chối; lời báo chứa ngày +14; ngày sai định dạng bị từ chối.

## Task 3 — Tạo đặt phòng, máy chủ từ chối
- `POST /api/bookings` kiểm ngày bằng Task 2; sai → `422` kèm `error` và `maxDate`.
- **Cách kiểm:** gọi API trực tiếp (không qua giao diện): +14 → 201; hôm nay → 201; hôm qua, +15 → 422 với lời báo có ngày +14.

## Task 4 — Sửa lịch: đổi giờ / đổi ngày
- `PATCH /api/bookings/:id`. Chỉ đổi giờ, giữ ngày → không kiểm cửa sổ. Đổi ngày → kiểm ngày mới như đặt mới.
- Không có thao tác nào tự hủy/sửa lịch cũ ngoài cửa sổ.
- **Cách kiểm:** đổi giờ lịch +30 → 200, ngày vẫn +30; đổi ngày sang +15 → 422; đổi ngày sang +14 → 200.

## Task 5 — Giao diện
- Form đặt: chọn phòng, tên, ngày (`min`=hôm nay, `max`=+14 lấy từ API), giờ bắt đầu/kết thúc. Hiện lời báo của máy chủ.
- Danh sách lịch; sửa giờ/ngày từng lịch.
- Ô "Tắt chặn ở giao diện" để người kiểm gửi ngày ngoài cửa sổ thẳng lên máy chủ (kiểm tiêu chí 6 trên điện thoại).
- **Cách kiểm:** bấm tay từng tiêu chí nghiệm thu 1–7 trên trình duyệt.

## Task 6 — Chuẩn bị chạy thật (theo `prompt-deploy.txt`)
- `npm run build` tạo `dist/`; `npm start` phục vụ `dist/` + API trên `PORT`.
- `docs/deploy.md`: các bước đưa lên, cách quay lại bản trước, giới hạn SQLite.
- **Cách kiểm:** `npm ci && npm run build && PORT=4321 npm start`, mở `http://localhost:4321`.

## Ngoài phạm vi
Màn quản trị; hạn mức theo người; duyệt ngoại lệ; đăng nhập.
