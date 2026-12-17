'use strict';
const $ = (s, el = document) => el.querySelector(s);
let win = null;

const vi = (ymd) => ymd.split('-').reverse().join('/');

async function api(method, path, body) {
  const res = await fetch(path, {
    method,
    headers: body ? { 'content-type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({ error: 'Máy chủ trả về dữ liệu lạ.' }));
  return { ok: res.ok, status: res.status, data };
}

function say(el, text, ok) {
  el.textContent = text;
  el.className = 'msg ' + (ok ? 'ok' : 'err');
}

// Chặn sớm ở giao diện: chỉ để phản hồi nhanh. Máy chủ vẫn kiểm lại.
function uiCheck(date) {
  if ($('#no-ui-limit').checked) return null;
  if (!date) return 'Hãy chọn ngày.';
  if (date < win.today || date > win.maxDate) {
    return `Chỉ đặt được từ ${vi(win.today)} đến ${vi(win.maxDate)}. Ngày xa nhất còn đặt được là ${vi(win.maxDate)}.`;
  }
  return null;
}

function applyLimits(input) {
  const off = $('#no-ui-limit').checked;
  input.min = off ? '' : win.today;
  input.max = off ? '' : win.maxDate;
}

async function loadWindow() {
  win = (await api('GET', '/api/booking-window')).data;
  $('#window-info').textContent =
    `Hôm nay ${vi(win.today)}. Đặt được đến hết ${vi(win.maxDate)} (14 ngày, tính cả ngày cuối).`;
  applyLimits($('#date'));
  if (!$('#date').value) $('#date').value = win.today;
}

async function loadRooms() {
  const rooms = (await api('GET', '/api/rooms')).data;
  $('#room').replaceChildren(...rooms.map((r) => new Option(r.name, r.id)));
}

async function loadList() {
  const items = (await api('GET', '/api/bookings')).data;
  const list = $('#list');
  if (!items.length) { list.innerHTML = '<li class="muted">Chưa có lịch nào.</li>'; return; }
  list.replaceChildren(...items.map(renderItem));
}

function renderItem(b) {
  const li = $('#item-tpl').content.firstElementChild.cloneNode(true);
  const when = $('.when', li);
  when.textContent = `${vi(b.date)} · ${b.startTime}–${b.endTime}`;
  if (b.date > win.maxDate) {
    const tag = document.createElement('span');
    tag.className = 'badge';
    tag.textContent = 'ngoài 14 ngày, giữ nguyên';
    when.append(tag);
  }
  $('.who', li).textContent = `${b.roomName} — ${b.booker}`;

  const form = $('form.edit', li);
  const msg = $('.msg', form);
  form.date.value = b.date;
  form.startTime.value = b.startTime;
  form.endTime.value = b.endTime;

  $('.edit-btn', li).onclick = () => { form.hidden = !form.hidden; };
  $('.cancel', li).onclick = () => { form.hidden = true; };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const body = { startTime: form.startTime.value, endTime: form.endTime.value };
    if (form.date.value !== b.date) {
      const err = uiCheck(form.date.value);
      if (err) return say(msg, err, false);
      body.date = form.date.value;
    }
    const r = await api('PATCH', `/api/bookings/${b.id}`, body);
    if (!r.ok) return say(msg, `Máy chủ từ chối (${r.status}): ${r.data.error}`, false);
    await loadList();
  };
  return li;
}

$('#no-ui-limit').onchange = () => applyLimits($('#date'));

$('#book-form').onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target;
  const msg = $('#form-msg');
  const err = uiCheck(f.date.value);
  if (err) return say(msg, err, false);
  const r = await api('POST', '/api/bookings', {
    roomId: Number(f.roomId.value),
    booker: f.booker.value,
    date: f.date.value,
    startTime: f.startTime.value,
    endTime: f.endTime.value,
  });
  if (!r.ok) return say(msg, `Máy chủ từ chối (${r.status}): ${r.data.error}`, false);
  say(msg, `Đã đặt ${r.data.roomName} ngày ${vi(r.data.date)}, ${r.data.startTime}–${r.data.endTime}.`, true);
  await loadList();
};

(async () => {
  try {
    await loadWindow();
    await Promise.all([loadRooms(), loadList()]);
  } catch {
    $('#window-info').textContent = 'Không kết nối được máy chủ. Thử tải lại trang sau ít giây.';
  }
})();
