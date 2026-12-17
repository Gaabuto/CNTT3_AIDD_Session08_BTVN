# Nhật ký bản 0.1

Link chạy: _(điền sau khi deploy: `https://<tên-dịch-vụ>.onrender.com`)_
Dịch vụ dùng: Render — Web Service, gói Free (xem `docs/deploy.md`)
Commit gắn tag v0.1: _(điền: `git rev-list -n 1 v0.1`; phải trùng commit Render ghi ở Events / `/version.json`)_

Repo: `https://github.com/Gaabuto/CNTT3_AIDD_Session08_BTVN` (tag `v0.1`)

## Ghi chú đầu vào

Repo Session 07 chỉ có spec (`docs/specs/booking-window.md`), chưa có `docs/plans/...`, `AGENTS.md` và chưa có mã app. Vì vậy Task 0 giao agent viết plan và `AGENTS.md` từ spec đã duyệt, sau đó mới làm theo plan. App được dựng từ đầu (Express + `node:sqlite`, giao diện HTML/JS thuần).

Thư mục `.git` ở máy bị xóa sau khi làm xong. Lịch sử được dựng lại thành từng commit theo task, nội dung mỗi commit đúng như lúc kiểm (test chạy lại ở mỗi bước: Task 2: 7/7, Task 3: 15/15, Task 4: 18/18). Mã commit trong bảng là mã sau khi dựng lại.

## Từng task trong plan

| Task | Lời giao (tóm tắt) | Bạn kiểm bằng cách | Kết quả | Chỗ agent làm lệch |
|---|---|---|---|---|
| 0 — Plan, AGENTS.md | "Repo chưa có plan: viết `docs/plans/booking-window.md` chia task nhỏ, mỗi task có mục *cách kiểm*; viết `AGENTS.md` (nguồn sự thật, quy tắc, lệnh)." | Đọc plan, đối chiếu từng tiêu chí 1–7 của spec có task phủ; mục "ngoài phạm vi" không thêm quy tắc mới. | Đạt — commit `2d44ef5` | Agent tự thêm vào plan ô "Tắt chặn ở giao diện" (Task 5) — không có trong spec. Giữ lại vì chỉ là công cụ kiểm tiêu chí 6 trên điện thoại, không đổi quy tắc; ghi rõ ở đây. |
| 1 — Khung app, dữ liệu mẫu | "Làm Task 1: Express phục vụ giao diện và API, SQLite bảng rooms/bookings, dữ liệu mẫu có một lịch cũ ở ngày +30 chèn thẳng vào DB." | `npm start`, mở `/api/rooms`, `/api/bookings`: 3 phòng, 3 lịch, lịch cũ ngày 16/01/2027 (= 17/12/2026 + 30). | Đạt — `2c77941` | Không lệch. |
| 2 — Quy tắc 14 ngày | "Làm Task 2: module thuần `bookingWindow.js` (today, maxDate, checkDate) + test." | `npm test`: 7/7 — hôm nay, +14 đạt; hôm qua, +15, ngày sai định dạng, 30/02 bị từ chối; lời báo có 31/12/2026. | Đạt — `31ba84d` | Agent tự đưa vào "hôm nay theo múi giờ `Asia/Ho_Chi_Minh`" (spec không nói múi giờ). Chấp nhận và ghi vào `AGENTS.md`: máy chủ Render chạy UTC, nếu theo giờ máy thì từ 0h–7h sáng VN "hôm nay" sẽ lệch một ngày. Có test riêng cho trường hợp này. |
| 3 — Máy chủ từ chối khi tạo | "Làm Task 3: `POST /api/bookings` gọi `checkDate`; sai thì 422, kèm `error` và `maxDate`." | Test API gọi thẳng máy chủ (không qua giao diện): +14, hôm nay → 201; hôm qua, +15 → 422, lỗi có "31/12/2026"; lịch bị từ chối không được lưu. 15/15 đạt. | Đạt — `4120f95` | Agent làm luôn cả PATCH (Task 4) trong cùng một lần sửa. Bắt được khi xem diff; tách lại cho đúng một commit một task (commit Task 3 chỉ có POST, test vẫn chạy đạt trước khi commit). |
| 4 — Đổi giờ / đổi ngày | "Làm Task 4: `PATCH /api/bookings/:id`; chỉ đổi giờ giữ ngày thì không kiểm cửa sổ; đổi ngày thì kiểm ngày mới." | Test: đổi giờ lịch cũ +30 → 200, ngày vẫn 16/01/2027; đổi ngày sang +15 → 422 có ngày tối đa; sang +14 → 200. 18/18 đạt. | Đạt — `b85d1b8` | Không lệch. |
| 5 — Giao diện | "Làm Task 5: form đặt (min/max lấy từ API), danh sách, sửa từng lịch, hiện nguyên lời báo của máy chủ, dùng được trên điện thoại." | Bấm qua giao diện trong Chrome khung 390×844 bằng kịch bản `evidence/ui-check.mjs`, xem ảnh `evidence/local-ui-criteria.png`. | Đạt — `72ad721` | Nhãn "ngoài 14 ngày, giữ nguyên" bị ngắt dòng xấu trên khung hẹp; phát hiện qua ảnh chụp, sửa CSS trước khi commit. |
| 6 — Chuẩn bị chạy thật | Nguyên văn `prompt-deploy.txt`: "Chuẩn bị app để đưa lên một dịch vụ web có gói miễn phí (một tiến trình Node duy nhất): npm run build rồi npm start chạy được cả giao diện lẫn API trên cổng lấy từ biến môi trường PORT. Ghi các bước đưa lên và cách quay lại bản trước vào docs/deploy.md, nêu rõ giới hạn dữ liệu SQLite. Tự chạy thử ở máy. Chưa đưa lên mạng, chưa commit." | Xóa `node_modules`, `dist`, `data` → `npm ci`, `npm test` (18/18), `npm run build`, `TZ=UTC PORT=4321 npm start`: `/`, `/app.js`, `/api/health`, `/api/booking-window`, `/version.json` đều 200; `curl` POST +15 → 422, +14 → 201; thiếu `dist/` thì `npm start` báo cần build. Đọc lại `docs/deploy.md`. | Đạt — commit sau khi tự kiểm | Lời giao bảo "chưa commit"; agent dừng ở trạng thái chưa commit đúng như giao. Commit do người làm bài quyết định sau khi kiểm (đúng quy trình "đạt thì commit"). Agent thêm `render.yaml` và `/api/health` ngoài lời giao — giữ vì giúp deploy và health check, không ảnh hưởng spec. |

## Tiêu chí nghiệm thu của spec

Hôm kiểm ở máy: 17/12/2026 → ngày thứ 14 = 31/12/2026, ngày thứ 15 = 01/01/2027.

| Tiêu chí | Ở máy | Trên mạng |
|---|---|---|
| 1. Đặt ngày thứ 14 thành công | Đạt — giao diện: "Đã đặt … ngày 31/12/2026"; API 201 | _(chưa kiểm — điền sau khi deploy, kiểm bằng điện thoại)_ |
| 2. Đặt hôm nay thành công | Đạt — giao diện: "Đã đặt … ngày 17/12/2026"; API 201 | _(chưa kiểm)_ |
| 3. Ngày trước hôm nay → máy chủ từ chối | Đạt — tắt chặn giao diện, gửi 16/12/2026: "Máy chủ từ chối (422): Không đặt được ngày đã qua…" | _(chưa kiểm)_ |
| 4. Ngày thứ 15 → máy chủ từ chối | Đạt — tắt chặn giao diện, gửi 01/01/2027: "Máy chủ từ chối (422): Ngày này quá xa…"; `curl` 422 | _(chưa kiểm)_ |
| 5. Lỗi (tạo hoặc đổi ngày) ghi ngày xa nhất | Đạt — mọi lỗi 422 có "Ngày xa nhất còn đặt được là 31/12/2026"; đổi ngày một lịch sang 01/01/2027 cũng vậy | _(chưa kiểm)_ |
| 6. Giao diện không phải cơ chế chặn duy nhất | Đạt — `curl` gọi thẳng API (không qua giao diện) bị 422; ô "Tắt chặn ở giao diện" gửi được ngày sai và máy chủ vẫn từ chối | _(chưa kiểm)_ |
| 7. Lịch cũ ngoài cửa sổ giữ nguyên | Đạt — lịch 16/01/2027 vẫn hiển thị (nhãn "ngoài 14 ngày, giữ nguyên"); đổi giờ 08:30→13:00 thành công, ngày không đổi | _(chưa kiểm)_ |

Hai tiêu chí chính cần chạy lại trên điện thoại: **1** (ngày thứ 14 đặt được) và **4/6** (ngày thứ 15 bị máy chủ từ chối, kể cả khi tắt chặn giao diện).

Build/test đạt không được tính là đã kiểm: cột "Ở máy" ghi kết quả bấm qua giao diện và gọi thẳng API, không chỉ `npm test`.

## Cách quay lại bản trước

Chi tiết ở `docs/deploy.md` mục 5. Tóm tắt:
1. Render → Events/Deploys → chọn lần deploy tốt → **Rollback** (nhanh nhất; chỉ đổi code đang chạy).
2. Sau đó `git revert <commit-lỗi>` rồi `git push origin main` để `main` không deploy lại bản lỗi.
3. Hoặc Manual Deploy → "Deploy a specific commit" → commit của tag `v0.1` (`git rev-list -n 1 v0.1`).

Dữ liệu không quay lại được: mỗi lần deploy/rollback, SQLite trở về dữ liệu mẫu.

## Giới hạn người dùng thử cần biết

- **Dữ liệu chỉ để thử, có thể mất bất cứ lúc nào**: dịch vụ ngủ sau 15 phút không có truy cập, khởi động lại hoặc deploy lại thì tệp SQLite mất và app quay về dữ liệu mẫu (3 phòng, 3 lịch). Trang chủ có dòng báo điều này.
- Lần mở đầu sau khi dịch vụ ngủ phải chờ khoảng một phút.
- "Hôm nay" tính theo giờ Việt Nam (`Asia/Ho_Chi_Minh`).
- Không có đăng nhập: ai có link cũng đặt/sửa được. Không có hủy lịch, không kiểm trùng giờ giữa các lịch (spec không yêu cầu).
- Ô "Tắt chặn ở giao diện" là để kiểm thử máy chủ; người dùng bình thường không cần tick.
- Điều kiện gói Free của Render có thể đổi — đọc lại `render.com/docs/free` trước khi dùng.
