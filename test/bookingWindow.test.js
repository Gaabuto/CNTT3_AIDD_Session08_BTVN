import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDate, maxDate, today } from '../src/bookingWindow.js';

const T = '2026-12-17';

test('hôm nay đặt được', () => assert.equal(checkDate(T, T).ok, true));
test('ngày thứ 14 đặt được', () => assert.equal(checkDate('2026-12-31', T).ok, true));
test('ngày thứ 15 bị từ chối, lời báo nêu ngày +14', () => {
  const r = checkDate('2027-01-01', T);
  assert.equal(r.ok, false);
  assert.equal(r.maxDate, '2026-12-31');
  assert.match(r.message, /31\/12\/2026/);
});
test('hôm qua bị từ chối, lời báo nêu ngày +14', () => {
  const r = checkDate('2026-12-16', T);
  assert.equal(r.ok, false);
  assert.match(r.message, /31\/12\/2026/);
});
test('ngày sai định dạng hoặc không tồn tại bị từ chối', () => {
  for (const d of ['', '17/12/2026', '2026-02-30', null, undefined, 20261217]) {
    assert.equal(checkDate(d, T).ok, false, String(d));
  }
});
test('qua tháng, qua năm nhuận', () => {
  assert.equal(maxDate('2028-02-20'), '2028-03-05');
});
test('hôm nay theo múi giờ VN, không theo UTC', () => {
  // 18:30 UTC ngày 17/12 = 01:30 ngày 18/12 ở VN
  const now = new Date('2026-12-17T18:30:00Z');
  assert.equal(today('Asia/Ho_Chi_Minh', now), '2026-12-18');
  assert.equal(today('UTC', now), '2026-12-17');
});
