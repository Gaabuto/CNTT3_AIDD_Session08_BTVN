# Evidence

- `local-ui-criteria.png` — chụp giao diện ở máy (khung 390×844 như điện thoại) sau khi bấm qua tiêu chí 1–7: đặt +14, đặt hôm nay, tắt chặn giao diện rồi gửi +15 (máy chủ trả 422 kèm ngày xa nhất), lịch cũ 16/01/2027 sau khi đổi giờ vẫn giữ ngày.
- `ui-check.mjs` — kịch bản Playwright đã dùng để bấm qua giao diện (chạy: `node ui-check.mjs http://localhost:3000 <thư-mục-ảnh>`, cần `playwright-core` và Chrome).
- Ảnh chụp bản trên mạng (điện thoại) sẽ do người nộp bài bổ sung sau khi deploy.
