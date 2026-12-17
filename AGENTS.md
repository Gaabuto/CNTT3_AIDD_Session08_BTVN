# AGENTS.md

Hướng dẫn cho agent làm việc trong repo này.

## Dự án
App đặt phòng họp nhỏ: một tiến trình Node (Express) phục vụ cả giao diện tĩnh (`public/` → `dist/`) và API (`/api/...`), dữ liệu SQLite qua `node:sqlite`.

## Nguồn sự thật
- Spec: `docs/specs/booking-window.md` (đã duyệt). Không tự thêm quy tắc ngoài spec.
- Plan: `docs/plans/booking-window.md`. Làm **một task mỗi lần**, dừng lại để người kiểm.
- Điều team đã chốt: `docs/team-answers.md`.

## Quy tắc
- Mọi kiểm tra cửa sổ đặt phòng phải nằm ở máy chủ (`src/bookingWindow.js`). Giao diện chỉ hỗ trợ.
- "Hôm nay" tính theo múi giờ `APP_TZ` (mặc định `Asia/Ho_Chi_Minh`), không theo giờ máy chủ.
- Ngày dạng `YYYY-MM-DD`, giờ dạng `HH:MM`.
- Không commit, không đưa lên mạng trừ khi người giao việc bảo.
- Không đưa khóa, token, mật khẩu vào repo.

## Lệnh
- `npm install` · `npm test` · `npm run build` · `npm start` (cổng từ `PORT`, mặc định 3000).
