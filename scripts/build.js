// Build giao diện: chép public/ sang dist/ (giao diện thuần HTML/CSS/JS, không cần bundler).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'public');
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });
const sha = process.env.RENDER_GIT_COMMIT || process.env.GIT_COMMIT || '';
fs.writeFileSync(path.join(out, 'version.json'), JSON.stringify({ version: process.env.npm_package_version, commit: sha, builtAt: new Date().toISOString() }));
console.log(`Đã build giao diện vào ${path.relative(root, out)}/`);
