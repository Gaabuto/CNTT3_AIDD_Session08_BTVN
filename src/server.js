import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDb } from './db.js';
import { today } from './bookingWindow.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tz = process.env.APP_TZ || 'Asia/Ho_Chi_Minh';
const dbFile = process.env.DB_FILE || path.join(root, 'data', 'app.sqlite');
const port = Number(process.env.PORT) || 3000;

const db = openDb(dbFile, today(tz));
const app = createApp({ db, staticDir: path.join(root, 'public'), tz });
app.listen(port, () => console.log(`Đang chạy ở http://localhost:${port} (APP_TZ=${tz})`));
