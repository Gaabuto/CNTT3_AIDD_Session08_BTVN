import { addDays } from './dates.js';

export const WINDOW_DAYS = 14;

// "Hôm nay" theo múi giờ của văn phòng, không theo giờ máy chủ (máy chủ thường chạy UTC).
export function today(tz = 'Asia/Ho_Chi_Minh', now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function maxDate(todayYmd) {
  return addDays(todayYmd, WINDOW_DAYS);
}

export function isValidYmd(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  return addDays(s, 0) === s; // loại 2026-02-30...
}

export function formatVi(ymd) {
  const [y, m, d] = ymd.split('-');
  return `${d}/${m}/${y}`;
}

// Quy tắc: hôm nay <= date <= hôm nay + 14 (tính cả hai đầu).
export function checkDate(date, todayYmd) {
  const max = maxDate(todayYmd);
  const fail = (reason) => ({
    ok: false,
    maxDate: max,
    message: `${reason} Ngày xa nhất còn đặt được là ${formatVi(max)} (14 ngày kể từ hôm nay ${formatVi(todayYmd)}).`,
  });
  if (!isValidYmd(date)) return fail('Ngày không hợp lệ.');
  if (date < todayYmd) return fail('Không đặt được ngày đã qua.');
  if (date > max) return fail('Ngày này quá xa.');
  return { ok: true, maxDate: max };
}
