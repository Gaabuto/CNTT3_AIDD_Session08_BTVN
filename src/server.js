import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDb } from './db.js';
import { today } from './bookingWindow.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tz = process.env.APP_TZ || 'Asia/Ho_Chi_Minh';
const dbFile = process.env.DB_FILE || path.join(root, 'data', 'app.sqlite');
const port = Number(process.env.PORT) || 3000;

const dist = path.join(root, 'dist');
if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('Chưa có dist/. Chạy "npm run build" trước "npm start".');
  process.exit(1);
}

const db = openDb(dbFile, today(tz));
const app = createApp({ db, staticDir: dist, tz });
app.listen(port, '0.0.0.0', () => console.log(`Đang chạy trên cổng ${port} (APP_TZ=${tz}, DB=${dbFile})`));
