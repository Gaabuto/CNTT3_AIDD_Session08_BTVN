// "Hôm nay" theo múi giờ của văn phòng, không theo giờ máy chủ (máy chủ thường chạy UTC).
export function today(tz = 'Asia/Ho_Chi_Minh', now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}
