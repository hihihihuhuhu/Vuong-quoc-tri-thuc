/* Đăng nhập bằng tên + mã PIN, lịch sử làm bài, bảng vàng và Góc giáo viên.
   Dữ liệu gốc nằm trong du-lieu-lop.js; phần phát sinh thêm lưu ở localStorage
   của trình duyệt nên vẫn còn sau khi cập nhật trang web.
   Một dòng lịch sử: [id học sinh, giờ (giây), tuần, số thứ tự câu, câu trả lời, đúng 1 / sai 0] */
(() => {
  const DATA = window.DU_LIEU || { users: [], history: [] };
  const PINS = 'vqtt-pins', HIST = 'vqtt-history', SESSION = 'vqtt-user';

  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { alert('Trình duyệt không cho lưu dữ liệu. Em hãy báo cô giáo nhé!'); return false; }
  };

  const find = id => DATA.users.find(u => u.id === id);
  const students = () => DATA.users.filter(u => u.role === 'student');
  const pinOf = u => u.pin || read(PINS, {})[u.id] || '';

  let user = null;
  try { user = find(sessionStorage.getItem(SESSION)) || null; } catch (e) {}

  function history() {
    const seen = new Set();
    return DATA.history.concat(read(HIST, [])).filter(r => {
      const key = r.slice(0, 4).join('|');
      return !seen.has(key) && seen.add(key);
    });
  }

  /* Sao và câu sai tách riêng cho từng người dùng chung một máy */
  const stateKey = () => user ? 'kingdom-v2:' + user.id : 'kingdom-v2';
  function loadState() {
    state = Object.assign({ stars: 0, done: 0, nick: '', gems: 0 }, read(stateKey(), {}));
    if (user) state.nick = user.name;
  }
  function refreshHeader() {
    document.querySelector('#stats').textContent =
      (user ? `👤 ${user.name} · ` : '') + `⭐ ${state.stars} · 🏅 ${state.done}`;
    const nav = document.querySelector('.topnav button[onclick="teacher()"]');
    if (nav) nav.hidden = !user || user.role !== 'teacher';
  }
  save = function () {
    try { localStorage.setItem(stateKey(), JSON.stringify(state)); } catch (e) {}
    refreshHeader();
  };

  function signIn(u) {
    user = u;
    try { u ? sessionStorage.setItem(SESSION, u.id) : sessionStorage.removeItem(SESSION); } catch (e) {}
    loadState();
    refreshHeader();
  }

  /* ---------- Đăng nhập ---------- */
  const options = role => DATA.users.filter(u => u.role === role)
    .map(u => `<option value="${esc(u.id)}">${esc(u.name)}</option>`).join('');
  const pinInput = (id, label) =>
    `<label for="${id}">${label}</label><input id="${id}" type="password" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="6 chữ số">`;

  account = function () {
    if (user) {
      panel('🎒 Tài khoản', `<p>Đang đăng nhập: <b>${esc(user.name)}</b> (${user.role === 'teacher' ? 'Giáo viên' : 'Học sinh'})</p>
        ${user.role === 'teacher' ? btn('👩‍🏫 Vào Góc giáo viên', 'teacher()', 'primary') : btn('🏆 Xem Bảng vàng', 'ranking()', 'primary')}
        ${btn('Đăng xuất', 'logoutUser()')}`);
      return;
    }
    panel('🎒 Đăng nhập', `<p>Khách vẫn có thể chơi, nhưng kết quả không được ghi lại.</p>
      <form class="login" onsubmit="loginUser();return false">
        <label for="who">Em là ai?</label>
        <select id="who" onchange="pickUser()">
          <option value="">— Chọn tên —</option>
          <optgroup label="Học sinh">${options('student')}</optgroup>
          <optgroup label="Giáo viên">${options('teacher')}</optgroup>
        </select>
        <div id="pinbox"></div>
        <p id="loginmsg" role="alert"></p>
      </form>`);
  };

  window.pickUser = function () {
    const u = find(document.querySelector('#who').value);
    document.querySelector('#loginmsg').textContent = '';
    const box = document.querySelector('#pinbox');
    if (!u) { box.innerHTML = ''; return; }
    box.innerHTML = pinOf(u)
      ? pinInput('pin', 'Mã PIN') + '<button class="primary">Đăng nhập</button>'
      : `<p class="note">${esc(u.name)} chưa có mã PIN. Hãy tạo mã PIN gồm 6 chữ số và ghi nhớ nhé!</p>`
        + pinInput('pin', 'Mã PIN mới') + pinInput('pin2', 'Nhập lại mã PIN')
        + '<button class="primary">Tạo PIN và đăng nhập</button>';
    document.querySelector('#pin').focus();
  };

  window.loginUser = function () {
    const u = find(document.querySelector('#who').value);
    if (!u) return;
    const pin = document.querySelector('#pin').value, msg = document.querySelector('#loginmsg');
    if (!/^\d{6}$/.test(pin)) { msg.textContent = 'Mã PIN phải gồm đúng 6 chữ số.'; return; }
    if (pinOf(u)) {
      if (pin !== pinOf(u)) { msg.textContent = 'Mã PIN chưa đúng, hãy thử lại.'; return; }
    } else {
      if (pin !== document.querySelector('#pin2').value) { msg.textContent = 'Hai lần nhập chưa giống nhau.'; return; }
      if (!write(PINS, Object.assign(read(PINS, {}), { [u.id]: pin }))) return;
    }
    signIn(u);
    u.role === 'teacher' ? teacher() : home();
  };

  window.logoutUser = function () { signIn(null); home(); };

  profile = function () {
    if (user) { account(); return; }
    panel('🎒 Hồ sơ', `<p>Hãy đăng nhập để lưu kết quả của em.</p>${btn('Đăng nhập', 'account()', 'primary')}`);
  };

  /* ---------- Ghi lịch sử ---------- */
  const cell = i => `hàng ${Math.floor(i / 7) + 1} cột ${i % 7 + 1}`;
  function answerText(x, a) {
    if (x.v === 'grid' || x.v === 'vertex') return picked.map(cell).join('; ');
    if (x.v === 'order') return String(a).split(',').map(n => Number(n).toLocaleString('vi-VN')).join(' → ');
    return x.o ? String(x.o[a]) : String(a).trim();
  }
  function correctText(x) {
    if (!x) return '';
    if (x.v === 'grid') return `${cell(10)} (H) và một điểm ở hàng 2`;
    if (x.v === 'vertex') return cell(29);
    if (x.v === 'order') return [98700, 102000, 120000, 201000].map(n => n.toLocaleString('vi-VN')).join(' → ');
    return String(x.o ? x.o[x.a] : x.a);
  }

  const baseJudge = judge;
  judge = function (a) {
    const was = answered;
    baseJudge(a);
    if (was || !answered || !user || user.role !== 'student') return;
    const x = run[pos];
    const ok = document.querySelector('#feedback').textContent.includes('Chính xác!');
    write(HIST, read(HIST, []).concat([[user.id, Math.floor(Date.now() / 1000), W, BANK[W].indexOf(x), answerText(x, a), ok ? 1 : 0]]));
  };
  sendResult = async function () {};

  /* ---------- Bảng vàng: số câu khác nhau đã trả lời đúng ---------- */
  ranking = function (days = 7) {
    const from = days ? Date.now() / 1000 - days * 86400 : 0;
    const rows = history().filter(r => r[1] >= from && r[5]);
    const list = students()
      .map(u => ({ u, score: new Set(rows.filter(r => r[0] === u.id).map(r => r[2] + ':' + r[3])).size }))
      .sort((a, b) => b.score - a.score || a.u.name.localeCompare(b.u.name, 'vi'));
    panel('🏆 Bảng vàng Tri thức',
      btn('7 ngày', 'ranking(7)') + ' ' + btn('30 ngày', 'ranking(30)') + ' ' + btn('Tất cả', 'ranking(0)')
      + list.map(({ u, score }) => {
        const rank = list.findIndex(o => o.score === score);
        const medal = score ? ['🥇', '🥈', '🥉'][rank] || rank + 1 : '–';
        return `<div class="lesson">${medal} ${esc(u.name)} ${user && user.id === u.id ? '(Em)' : ''} · ⭐ ${score}</div>`;
      }).join(''));
  };

  /* ---------- Góc giáo viên ---------- */
  const table = (head, rows) => `<div class="scroll"><table class="log"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.join('')}</table></div>`;

  teacher = function (who = '', onlyWrong = false) {
    if (!user || user.role !== 'teacher') { account(); return; }
    const all = history();
    const summary = students().map(u => {
      const mine = all.filter(r => r[0] === u.id), right = mine.filter(r => r[5]).length;
      const own = !u.pin && read(PINS, {})[u.id];
      const pin = u.pin ? 'Có sẵn' : own ? `Tự tạo <button onclick="resetPin('${esc(u.id)}')">Đặt lại</button>` : 'Chưa tạo';
      return `<tr><td>${esc(u.name)}</td><td>${mine.length}</td><td>${right}</td><td>${mine.length - right}</td><td>${pin}</td></tr>`;
    });
    const detail = all
      .filter(r => (!who || r[0] === who) && (!onlyWrong || !r[5]))
      .sort((a, b) => b[1] - a[1])
      .map(([id, time, week, q, answer, ok]) => {
        const x = BANK[week]?.[q], u = find(id);
        return `<tr><td>${new Date(time * 1000).toLocaleString('vi-VN')}</td><td>${esc(u ? u.name : id)}</td><td>${week}</td>
          <td>${esc(x ? x.t : 'Câu số ' + (q + 1))}</td><td>${esc(answer)}</td><td>${esc(correctText(x))}</td><td>${ok ? '✓ Đúng' : '✗ Sai'}</td></tr>`;
      });
    panel('👩‍🏫 Góc giáo viên', `<h3>Tổng hợp</h3>${table(['Học sinh', 'Lượt trả lời', 'Đúng', 'Sai', 'Mã PIN'], summary)}
      <h3>Lịch sử làm bài</h3>
      <label>Học sinh <select id="f-who" onchange="filterLog()"><option value="">Tất cả</option>${options('student')}</select></label>
      <label><input id="f-wrong" type="checkbox" onchange="filterLog()" ${onlyWrong ? 'checked' : ''}> Chỉ câu sai</label>
      ${detail.length ? table(['Thời gian', 'Học sinh', 'Tuần', 'Câu hỏi', 'Đã trả lời', 'Đáp án đúng', 'Kết quả'], detail) : '<p>Chưa có dữ liệu.</p>'}
      <p>${btn('⬇ Tải file dữ liệu', 'exportData()', 'primary')} ${btn('Đăng xuất', 'logoutUser()')}</p>
      <p class="small">Lịch sử mới chỉ nằm trên máy này. Để lưu cố định vào code, tải file rồi chép đè <b>du-lieu-lop.js</b>.</p>`);
    document.querySelector('#f-who').value = who;
  };

  window.filterLog = () => teacher(document.querySelector('#f-who').value, document.querySelector('#f-wrong').checked);

  window.resetPin = function (id) {
    if (!user || user.role !== 'teacher' || !confirm('Đặt lại mã PIN của ' + find(id).name + '?')) return;
    const pins = read(PINS, {});
    delete pins[id];
    write(PINS, pins);
    teacher();
  };

  window.exportData = function () {
    const lines = list => list.map(item => '    ' + JSON.stringify(item)).join(',\n');
    const text = '/* DỮ LIỆU LỚP: chép đè file du-lieu-lop.js. pin "" = tự tạo ở lần đăng nhập đầu. */\n'
      + 'window.DU_LIEU = {\n  "users": [\n' + lines(DATA.users.map(u => ({ ...u, pin: pinOf(u) })))
      + '\n  ],\n  "history": [\n' + lines(history()) + '\n  ]\n};\n';
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'text/javascript' }));
    link.download = 'du-lieu-lop.js';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  const style = document.createElement('style');
  style.textContent = `
    .login{display:flex;flex-direction:column;gap:10px;max-width:340px}
    #pinbox{display:flex;flex-direction:column;gap:10px}
    .login select,.login input,.panel select{font:inherit;padding:12px;border:1px solid #a5c7d0;border-radius:12px;background:#fff;color:#000}
    #loginmsg{color:#b3261e;font-weight:800;margin:0}
    .scroll{overflow-x:auto;margin:10px 0}
    .log{border-collapse:collapse;width:100%;background:#fff;color:#000;font-size:14px}
    .log th,.log td{border:1px solid #bbb;padding:5px 8px;text-align:left}`;
  document.head.append(style);

  signIn(user);
  home();
})();
