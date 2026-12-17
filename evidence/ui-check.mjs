import { chromium } from 'playwright-core';
const base = process.argv[2];
const shots = process.argv[3];
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto(base);
await page.waitForSelector('#list li');
const win = await (await fetch(base + '/api/booking-window')).json();
const add = (d, n) => new Date(Date.UTC(...d.split('-').map((x, i) => i === 1 ? x - 1 : +x)) + n * 864e5).toISOString().slice(0, 10);
const out = [];
async function book(date, noUi = false) {
  await page.fill('input[name=booker]', 'UI test');
  if (noUi !== await page.isChecked('#no-ui-limit')) await page.click('#no-ui-limit');
  await page.fill('#date', date);
  await page.click('#book-form button[type=submit]');
  await page.waitForTimeout(300);
  return page.textContent('#form-msg');
}
out.push(['TC1 +14', await book(win.maxDate)]);
out.push(['TC2 hôm nay', await book(win.today)]);
out.push(['TC3 hôm qua (UI chặn)', await book(add(win.today, -1))]);
out.push(['TC4 +15 (UI chặn)', await book(add(win.today, 15))]);
out.push(['TC3/6 hôm qua, tắt chặn UI', await book(add(win.today, -1), true)]);
out.push(['TC4/6 +15, tắt chặn UI', await book(add(win.today, 15), true)]);
await page.screenshot({ path: shots + '/ui-reject.png', fullPage: true });
// TC7: lịch cũ +30 còn và đổi giờ được
const legacy = page.locator('#list li', { hasText: 'giữ nguyên' });
out.push(['TC7 lịch cũ hiển thị', (await legacy.textContent()).replace(/\s+/g, ' ').trim().slice(0, 90)]);
await legacy.locator('.edit-btn').click();
await legacy.locator('input[name=startTime]').fill('13:00');
await legacy.locator('input[name=endTime]').fill('14:00');
await legacy.locator('button[type=submit]').click();
await page.waitForTimeout(400);
out.push(['TC7 sau đổi giờ', (await page.locator('#list li', { hasText: 'giữ nguyên' }).locator('.when').textContent())]);
// Đổi ngày lịch đầu tiên sang +15 với tắt chặn UI
const first = page.locator('#list li').first();
await first.locator('.edit-btn').click();
await first.locator('input[name=date]').fill(add(win.today, 15));
await first.locator('button[type=submit]').click();
await page.waitForTimeout(400);
out.push(['TC5 đổi ngày +15', await first.locator('.msg').textContent()]);
await page.screenshot({ path: shots + '/ui-final.png', fullPage: true });
for (const [k, v] of out) console.log(k.padEnd(28), '|', v);
await browser.close();
