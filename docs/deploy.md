# Đưa app lên mạng (bản 0.1)

App là **một tiến trình Node**: `npm run build` chép giao diện vào `dist/`, `npm start` phục vụ cả giao diện lẫn API (`/api/...`) trên cổng lấy từ biến môi trường `PORT` (mặc định 3000). Dữ liệu là tệp SQLite `data/app.sqlite`, dùng `node:sqlite` có sẵn trong Node ≥ 22.13, không cần thư viện biên dịch.

Ví dụ dưới đây dùng **Render** (gói Free). Dịch vụ khác chạy được Node (Railway, Fly.io, Koyeb…) dùng cùng hai lệnh build/start.

## 0. Chạy thử ở máy trước

```bash
npm ci
npm test
npm run build
PORT=4321 npm start        # PowerShell: $env:PORT=4321; npm start
```

Mở `http://localhost:4321`. Kiểm `http://localhost:4321/api/health` trả `{"ok":true}`.

## 1. Đẩy code lên GitHub

```bash
git push origin main
git push origin v0.1       # sau khi đã gắn tag, xem mục 4
```

## 2. Tạo dịch vụ trên Render

1. Tự tạo tài khoản ở `render.com` (đăng nhập bằng GitHub là nhanh nhất). Không dán mật khẩu/token vào repo hay nhật ký.
2. **New → Web Service** → chọn repo `CNTT3_AIDD_Session08_BTVN`.
3. Điền:

   | Mục | Giá trị |
   |---|---|
   | Language / Runtime | Node |
   | Branch | `main` |
   | Build Command | `npm ci && npm run build` |
   | Start Command | `npm start` |
   | Instance Type | Free |
   | Health Check Path | `/api/health` (mục Advanced) |
   | Environment Variables | `APP_TZ` = `Asia/Ho_Chi_Minh` (tùy chọn, đã là mặc định) |

   Không cần đặt `PORT`: Render tự cấp và app đọc từ biến này. Phiên bản Node lấy từ `.node-version` (22).
   Cách khác: **New → Blueprint** và chọn repo, Render đọc `render.yaml` có sẵn các giá trị trên.
4. **Create Web Service**, chờ log báo `Đang chạy trên cổng ...` và trạng thái **Live**.
5. Mở địa chỉ `https://<tên-dịch-vụ>.onrender.com`. Kiểm `/api/health` và `/version.json` (cho biết commit đang chạy).

## 3. Kiểm bản trên mạng

Mở link bằng điện thoại, chạy lại hai tiêu chí chính:
- Đặt ngày xa nhất hiển thị trên đầu trang (ngày thứ 14) → thành công.
- Tick "Tắt chặn ở giao diện", chọn ngày sau đó một ngày (ngày thứ 15) → thấy "Máy chủ từ chối (422) … Ngày xa nhất còn đặt được là …".

Kiểm máy chủ trực tiếp, không qua giao diện (thay ngày cho đúng hôm kiểm):

```bash
curl -i -X POST https://<tên-dịch-vụ>.onrender.com/api/bookings \
  -H "content-type: application/json" \
  -d '{"roomId":1,"booker":"curl","date":"2099-01-01","startTime":"09:00","endTime":"10:00"}'
# mong đợi: HTTP 422 và "Ngày xa nhất còn đặt được là ..."
```

## 4. Gắn tag cho bản đã đưa lên

```bash
git tag -a v0.1 -m "Bản 0.1: giới hạn đặt trước 14 ngày" <commit-đang-chạy>
git push origin v0.1
```

`<commit-đang-chạy>` là commit Render ghi ở trang **Events** (hoặc trường `commit` trong `/version.json`).

## 5. Quay lại bản trước

Chọn một trong các cách, từ nhanh đến chắc:

1. **Rollback trên Render:** dịch vụ → **Events** (hoặc **Deploys**) → chọn lần deploy tốt trước đó → **Rollback**. Lưu ý: rollback chỉ đổi code đang chạy; nhánh `main` vẫn giữ commit lỗi, lần push sau sẽ deploy lại nó, nên cần làm tiếp cách 2.
2. **Hoàn tác bằng git, giữ lịch sử:**
   ```bash
   git revert <commit-lỗi>      # tạo commit đảo ngược
   git push origin main         # Render tự deploy lại (Auto-Deploy bật mặc định)
   ```
3. **Deploy đúng một tag:** Render → **Manual Deploy → Deploy a specific commit**, chọn commit của tag (ví dụ `v0.1`: `git rev-list -n 1 v0.1`).

Ở máy, chạy lại bản cũ: `git checkout v0.1 && npm ci && npm run build && npm start`.

## 6. Giới hạn dữ liệu SQLite (cần báo người dùng thử)

Theo tài liệu Render Free (`render.com/docs/free`, nên đọc lại trước khi dùng vì điều kiện có thể đổi):

- Dịch vụ Free **ngủ sau 15 phút không có truy cập**; lần mở kế tiếp chờ khoảng **một phút**.
- Đĩa của dịch vụ Free **không bền**: tệp `data/app.sqlite` **mất** khi dịch vụ ngủ, khởi động lại hoặc deploy lại.
- Khi mất, app tự tạo lại **dữ liệu mẫu** (3 phòng, 3 lịch, trong đó một lịch cũ ở ngày +30). Ngày của dữ liệu mẫu tính theo hôm nay lúc khởi động.
- Gói Free chỉ có một instance; không chạy nhiều bản cùng lúc (SQLite là tệp cục bộ).

Bản 0.1 chấp nhận điều này; trang chủ có dòng báo cho người dùng thử. Muốn giữ dữ liệu cần gói có Persistent Disk (đặt `DB_FILE` vào đường dẫn ổ đó) hoặc chuyển sang cơ sở dữ liệu ngoài — ngoài phạm vi bản này.

## Biến môi trường

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `PORT` | `3000` | Cổng lắng nghe (dịch vụ web tự cấp). |
| `APP_TZ` | `Asia/Ho_Chi_Minh` | Múi giờ dùng để tính "hôm nay". Máy chủ Render chạy UTC nên không dựa vào giờ máy. |
| `DB_FILE` | `data/app.sqlite` | Đường dẫn tệp SQLite. |

Không có khóa bí mật nào cần cấu hình.
