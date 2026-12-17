import express from 'express';
import { today, maxDate, checkDate } from './bookingWindow.js';

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export function createApp({ db, staticDir, tz = 'Asia/Ho_Chi_Minh', now = () => new Date() }) {
  const app = express();
  app.use(express.json());
  const todayNow = () => today(tz, now());

  app.get('/api/health', (req, res) => res.json({ ok: true }));

  app.get('/api/booking-window', (req, res) => {
    const t = todayNow();
    res.json({ today: t, maxDate: maxDate(t), tz });
  });

  app.get('/api/rooms', (req, res) => {
    res.json(db.prepare('SELECT id, name FROM rooms ORDER BY id').all());
  });

  app.get('/api/bookings', (req, res) => {
    res.json(listBookings(db));
  });

  // Tạo đặt phòng: máy chủ luôn kiểm cửa sổ 14 ngày, bất kể giao diện đã chặn hay chưa.
  app.post('/api/bookings', (req, res) => {
    const { roomId, booker, date, startTime, endTime } = req.body ?? {};
    const room = db.prepare('SELECT id FROM rooms WHERE id = ?').get(Number(roomId));
    if (!room) return res.status(400).json({ error: 'Phòng không tồn tại.' });
    if (typeof booker !== 'string' || !booker.trim()) return res.status(400).json({ error: 'Cần nhập tên người đặt.' });
    const timeErr = checkTimes(startTime, endTime);
    if (timeErr) return res.status(400).json({ error: timeErr });

    const check = checkDate(date, todayNow());
    if (!check.ok) return res.status(422).json({ error: check.message, maxDate: check.maxDate });

    const r = db.prepare(
      'INSERT INTO bookings (room_id, booker, date, start_time, end_time) VALUES (?, ?, ?, ?, ?)'
    ).run(room.id, booker.trim(), date, startTime, endTime);
    res.status(201).json(getBooking(db, r.lastInsertRowid));
  });

  // Sửa lịch. Chỉ đổi giờ (giữ ngày) thì không kiểm lại cửa sổ; đổi ngày thì kiểm ngày mới.
  app.patch('/api/bookings/:id', (req, res) => {
    const cur = getBooking(db, Number(req.params.id));
    if (!cur) return res.status(404).json({ error: 'Không tìm thấy lịch.' });
    const body = req.body ?? {};
    const date = body.date ?? cur.date;
    const startTime = body.startTime ?? cur.startTime;
    const endTime = body.endTime ?? cur.endTime;

    const timeErr = checkTimes(startTime, endTime);
    if (timeErr) return res.status(400).json({ error: timeErr });

    if (date !== cur.date) {
      const check = checkDate(date, todayNow());
      if (!check.ok) return res.status(422).json({ error: check.message, maxDate: check.maxDate });
    }

    db.prepare('UPDATE bookings SET date = ?, start_time = ?, end_time = ? WHERE id = ?')
      .run(date, startTime, endTime, cur.id);
    res.json(getBooking(db, cur.id));
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'Không có API này.' }));
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Dữ liệu gửi lên không phải JSON hợp lệ.' });
    console.error(err);
    res.status(500).json({ error: 'Lỗi máy chủ.' });
  });

  if (staticDir) app.use(express.static(staticDir));
  return app;
}

function checkTimes(start, end) {
  if (!TIME.test(start ?? '') || !TIME.test(end ?? '')) return 'Giờ phải có dạng HH:MM.';
  if (start >= end) return 'Giờ kết thúc phải sau giờ bắt đầu.';
  return null;
}

const SELECT = `
  SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.booker, b.date,
         b.start_time AS startTime, b.end_time AS endTime
  FROM bookings b JOIN rooms r ON r.id = b.room_id`;

export function listBookings(db) {
  return db.prepare(`${SELECT} ORDER BY b.date, b.start_time`).all();
}

function getBooking(db, id) {
  return db.prepare(`${SELECT} WHERE b.id = ?`).get(id);
}
