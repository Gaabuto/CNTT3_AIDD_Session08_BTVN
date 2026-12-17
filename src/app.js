import express from 'express';

export function createApp({ db, staticDir }) {
  const app = express();
  app.use(express.json());

  app.get('/api/rooms', (req, res) => {
    res.json(db.prepare('SELECT id, name FROM rooms ORDER BY id').all());
  });

  app.get('/api/bookings', (req, res) => {
    res.json(listBookings(db));
  });

  if (staticDir) app.use(express.static(staticDir));
  return app;
}

export function listBookings(db) {
  return db.prepare(`
    SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.booker, b.date,
           b.start_time AS startTime, b.end_time AS endTime
    FROM bookings b JOIN rooms r ON r.id = b.room_id
    ORDER BY b.date, b.start_time
  `).all();
}
