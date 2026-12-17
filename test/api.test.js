import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { openDb } from '../src/db.js';

// Cố định "bây giờ" = 10:00 ngày 17/12/2026 giờ VN.
const NOW = new Date('2026-12-17T03:00:00Z');
const TODAY = '2026-12-17', D14 = '2026-12-31', D15 = '2027-01-01', YESTERDAY = '2026-12-16';

async function start() {
  const db = openDb(':memory:', TODAY);
  const app = createApp({ db, now: () => NOW });
  const server = await new Promise((r) => { const s = app.listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (method, path, body) => {
    const res = await fetch(base + path, {
      method, headers: { 'content-type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    return { status: res.status, body: await res.json() };
  };
  return { call, close: () => server.close() };
}

const book = (date) => ({ roomId: 1, booker: 'Test', date, startTime: '10:00', endTime: '11:00' });

test('API: tiêu chí 1–7', async (t) => {
  const { call, close } = await start();
  t.after(close);

  await t.test('cửa sổ: hôm nay và +14', async () => {
    const r = await call('GET', '/api/booking-window');
    assert.deepEqual([r.body.today, r.body.maxDate], [TODAY, D14]);
  });
  await t.test('TC1: +14 thành công', async () => {
    const r = await call('POST', '/api/bookings', book(D14));
    assert.equal(r.status, 201); assert.equal(r.body.date, D14);
  });
  await t.test('TC2: hôm nay thành công', async () => {
    assert.equal((await call('POST', '/api/bookings', book(TODAY))).status, 201);
  });
  await t.test('TC3 + TC5: hôm qua bị máy chủ từ chối, lỗi nêu ngày +14', async () => {
    const r = await call('POST', '/api/bookings', book(YESTERDAY));
    assert.equal(r.status, 422); assert.equal(r.body.maxDate, D14); assert.match(r.body.error, /31\/12\/2026/);
  });
  await t.test('TC4 + TC5 + TC6: +15 gửi thẳng API bị từ chối, lỗi nêu ngày +14', async () => {
    const r = await call('POST', '/api/bookings', book(D15));
    assert.equal(r.status, 422); assert.match(r.body.error, /31\/12\/2026/);
  });
  await t.test('bị từ chối thì không lưu', async () => {
    const all = (await call('GET', '/api/bookings')).body;
    assert.ok(!all.some((b) => b.date === D15 || b.date === YESTERDAY));
  });
  await t.test('TC7: lịch cũ +30 vẫn còn; chỉ đổi giờ thì giữ ngày', async () => {
    const legacy = (await call('GET', '/api/bookings')).body.find((b) => b.date === '2027-01-16');
    assert.ok(legacy, 'có lịch cũ +30');
    const r = await call('PATCH', `/api/bookings/${legacy.id}`, { startTime: '13:00', endTime: '14:00' });
    assert.equal(r.status, 200); assert.equal(r.body.date, '2027-01-16'); assert.equal(r.body.startTime, '13:00');
  });
  await t.test('đổi ngày sang +15 bị từ chối, TC5 lỗi nêu ngày +14', async () => {
    const r = await call('PATCH', '/api/bookings/1', { date: D15 });
    assert.equal(r.status, 422); assert.match(r.body.error, /31\/12\/2026/);
  });
  await t.test('đổi ngày sang +14 thành công', async () => {
    const r = await call('PATCH', '/api/bookings/1', { date: D14 });
    assert.equal(r.status, 200); assert.equal(r.body.date, D14);
  });
  await t.test('dữ liệu sai', async () => {
    assert.equal((await call('POST', '/api/bookings', { ...book(TODAY), roomId: 99 })).status, 400);
    assert.equal((await call('POST', '/api/bookings', { ...book(TODAY), endTime: '09:00' })).status, 400);
    assert.equal((await call('POST', '/api/bookings', { ...book('2026-02-30') })).status, 422);
    assert.equal((await call('PATCH', '/api/bookings/999', { date: TODAY })).status, 404);
  });
});
