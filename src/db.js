import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { addDays } from './dates.js';

export function openDb(file, today) {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room_id INTEGER NOT NULL REFERENCES rooms(id),
      booker TEXT NOT NULL,
      date TEXT NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  const count = db.prepare('SELECT COUNT(*) AS n FROM rooms').get().n;
  if (count === 0) seed(db, today);
  return db;
}

// Dữ liệu mẫu. Lịch ngày +30 mô phỏng lịch đặt TRƯỚC khi có quy tắc 14 ngày,
// nên được chèn thẳng vào DB, không đi qua kiểm tra.
function seed(db, today) {
  const room = db.prepare('INSERT INTO rooms (id, name) VALUES (?, ?)');
  room.run(1, 'Phòng A (6 người)');
  room.run(2, 'Phòng B (12 người)');
  room.run(3, 'Phòng C (20 người)');
  const b = db.prepare(
    'INSERT INTO bookings (room_id, booker, date, start_time, end_time) VALUES (?, ?, ?, ?, ?)'
  );
  b.run(1, 'Lan', addDays(today, 1), '09:00', '10:00');
  b.run(2, 'Minh', addDays(today, 3), '14:00', '15:30');
  b.run(3, 'Hùng (lịch cũ, trước quy tắc)', addDays(today, 30), '08:30', '11:00');
}
