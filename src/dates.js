// Tiện ích ngày dạng YYYY-MM-DD, tính toàn bộ theo lịch (không phụ thuộc giờ máy).
export function addDays(ymd, n) {
  const [y, m, d] = ymd.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}
