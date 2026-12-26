/* app.js – điều hướng, giao diện chính, thẻ ghi nhớ, tự luận, quà, hiệu ứng, âm thanh */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nl = s => esc(s).replace(/\n/g, '<br>');
  const App = window.App = { esc: esc, nl: nl, ui: {} };
  App.mon = id => CATALOG.mon.find(m => m.id === id);
  const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  const EMOJIS = ['🦁', '🐯', '🐼', '🦊', '🐨', '🐸', '🐵', '🦄', '🐙', '🦖', '🚀', '⚽', '🎮', '🌟', '🍀', '🐱', '🐶', '🐰', '🦉', '🐧', '🤖', '👦', '👧', '😎'];

  /* ===================== Tiện ích giao diện ===================== */
  App.render = function (html, mau) {
    const el = $('#app'); el.innerHTML = html; el.style.setProperty('--mau', mau || '#4f46e5');
  };
  App.toast = function (msg, ms) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(App._tt); App._tt = setTimeout(() => t.classList.remove('show'), ms || 2300);
  };
  App.go = function (path) {
    const h = '#/' + path;
    if (location.hash === h || (path === '' && (location.hash === '' || location.hash === '#/'))) route(); else location.hash = h;
  };
  App.modal = function (html) { const m = $('#modal'); m.innerHTML = '<div class="box">' + html + '</div>'; m.hidden = false; };
  App.closeModal = function () { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; App._cb = null; };
  App.confirm = function (msg, yes, cb) {
    App._cb = cb;
    App.modal('<p style="font-size:1.1rem"><b>' + esc(msg) + '</b></p><div class="row"><button class="btn bad" data-act="modalYes">' + esc(yes || 'Đồng ý') + '</button><button class="btn" data-act="modalNo">Hủy</button></div>');
  };
  App.askPin = function (msg, cb) {
    App._cb = cb;
    App.modal('<h3>🔒 ' + esc(msg) + '</h3><input id="pinIn" class="input big" type="password" inputmode="numeric" maxlength="8" placeholder="Mã PIN phụ huynh" autocomplete="off" data-enter="pinOk"><p id="pinErr" class="muted" role="alert"></p>' +
      '<div class="row"><button class="btn pri" data-act="pinOk">Xác nhận</button><button class="btn" data-act="modalNo">Hủy</button></div>');
    const i = $('#pinIn'); if (i) i.focus();
  };

  /* ----- Âm thanh (Web Audio API, không dùng file ngoài) ----- */
  let ac = null;
  function tone(f, t0, dur, type, vol) {
    const o = ac.createOscillator(), g = ac.createGain(); const t = ac.currentTime + t0;
    o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  App.sound = function (name) {
    if (!Store.get().caiDat.amThanh) return;
    try { ac = ac || (window.Music && Music.getCtx()) || new (window.AudioContext || window.webkitAudioContext)(); if (!ac) return; if (ac.state === 'suspended') ac.resume(); } catch (e) { return; }
    if (name === 'ok') { tone(660, 0, .12, 'triangle'); tone(880, .1, .22, 'triangle'); }
    else if (name === 'bad') { tone(240, 0, .22, 'sawtooth', .09); tone(180, .15, .25, 'sawtooth', .08); }
    else if (name === 'level') { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .28, 'triangle')); }
    else { tone(520, 0, .05, 'square', .04); }
  };

  /* ----- Pháo giấy tự viết (canvas) ----- */
  App.confetti = function (n, burst) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = $('#confetti'); c.width = innerWidth; c.height = innerHeight; const ctx = c.getContext('2d');
    const cols = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#eab308'];
    const ps = [];
    for (let i = 0; i < n; i++) {
      ps.push(burst
        ? { x: c.width / 2, y: c.height * 0.55, vx: (Math.random() - .5) * 11, vy: -(4 + Math.random() * 9), s: 6 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, col: cols[i % cols.length] }
        : { x: Math.random() * c.width, y: -10 - Math.random() * c.height * .4, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, s: 6 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .3, col: cols[i % cols.length] });
    }
    cancelAnimationFrame(App._cf);
    (function frame() {
      ctx.clearRect(0, 0, c.width, c.height); let alive = false;
      ps.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += .12; p.r += p.vr;
        if (p.y < c.height + 20) alive = true;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); ctx.restore();
      });
      if (alive) App._cf = requestAnimationFrame(frame); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  };
  App.floatXP = function (text) {
    const d = document.createElement('div'); d.className = 'floatxp'; d.textContent = text; document.body.appendChild(d); setTimeout(() => d.remove(), 1300);
  };
  App.milestone = function (m) { App.sound('level'); App.confetti(140); App.toast('🎉 Lên mốc ' + m + ' XP! Quá đỉnh!', 3200); };
  App.celebrate = function (msg, m) { App.sound('level'); App.confetti(120); App.toast(msg, 3000); if (m) setTimeout(() => App.milestone(m), 900); App.refreshChrome(); };

  /* ===================== Khung (thanh trên + thanh dưới) ===================== */
  App.refreshChrome = function () {
    const L = Store.current();
    const sound = Store.get().caiDat.amThanh, nhac = Store.get().caiDat.nhac !== false;
    $('#topright').innerHTML = (L ? '<button class="chip" data-act="doiNguoi" aria-label="Đổi người học">' + esc(L.avatar) + '<span class="nm"> ' + esc(L.ten) + '</span> ⭐' + L.xp + '</button>' : '') +
      '<button class="icon-btn' + (nhac ? '' : ' off') + '" data-act="moNhac" aria-label="Nhạc nền: ' + (nhac ? 'đang bật' : 'đang tắt') + '">🎵</button>' +
      '<button class="icon-btn" data-act="amThanh" aria-label="Bật tắt âm thanh">' + (sound ? '🔊' : '🔇') + '</button>';
    const tb = $('#tabbar');
    if (!L || Quiz.inExam()) { tb.hidden = true; return; }
    const seg = parseHash(); let on = seg[0];
    if (on === 'chon') on = seg[1] === 'thi' ? 'thi' : 'hoc'; else if (on === 'bai') on = 'hoc';
    const sai = Store.saiList().length;
    const items = [['home', '🏠', 'Trang chủ', '#/home'], ['hoc', '📚', 'Học bài', '#/chon/hoc'], ['thi', '📝', 'Thi thử', '#/chon/thi'], ['sai', '📕', 'Sổ sai', '#/sai'], ['qua', '🎁', 'Đổi quà', '#/qua']];
    tb.innerHTML = items.map(i => '<a class="' + (on === i[0] ? 'on' : '') + '" href="' + i[3] + '"><span>' + i[1] + '</span>' + i[2] + (i[0] === 'sai' && sai ? '<em class="badge">' + sai + '</em>' : '') + '</a>').join('');
    tb.hidden = false;
  };

  /* ===================== Điều hướng ===================== */
  function parseHash() { const h = location.hash.replace(/^#\/?/, ''); return h ? h.split('/').map(decodeURIComponent) : []; }
  /* Nhạc nền chỉ phát khi đang học (bài có bước), làm trắc nghiệm, thi thử, sổ câu sai */
  function sceneOf(seg, L) {
    if (!L) return null;
    if (seg[0] === 'bai' && seg[2]) return 'hoc';
    if (seg[0] === 'thi' && seg[1]) return 'thi';
    if (seg[0] === 'sai') return 'hoc';
    return null;
  }
  function route() {
    Quiz.stop();
    const seg = parseHash(); const L = Store.current();
    if (window.Music) Music.setScene(sceneOf(seg, L));
    if (seg[0] !== 'pp') Parent.locked = true;
    try {
      if (seg[0] === 'pp') Parent.view(seg[1]);
      else if (seg[0] === 'chiase') screenChiase();
      else if (!L || seg[0] === 'nguoi') screenNguoi();
      else switch (seg[0]) {
        case 'chon': screenChon(seg[1], seg[2], seg[3], seg[4]); break;
        case 'bai': seg[2] === 'lt' ? stepLT(seg[1]) : seg[2] === 'tn' ? Quiz.startLesson(seg[1]) : seg[2] === 'tl' ? stepTL(seg[1]) : screenBai(seg[1]); break;
        case 'thi': screenThi(seg[1]); break;
        case 'sai': Quiz.viewSai(); break;
        case 'qua': screenQua(); break;
        case 'lich': Planner.view(); break;
        default: screenHome();
      }
    } catch (e) {
      console.error(e);
      App.render('<div class="screen"><div class="card empty"><p>Có lỗi nhỏ xảy ra. Bấm để về trang chủ nhé.</p><a class="btn pri" href="#/home">Về trang chủ</a></div></div>');
    }
    App.refreshChrome(); window.scrollTo(0, 0);
  }

  /* ===================== Chọn người học ===================== */
  function screenNguoi() {
    const st = Store.get();
    if (App.ui.formNguoi === undefined && !st.nguoiHoc.length) App.ui.formNguoi = { id: null, ten: '', avatar: EMOJIS[Math.floor(Math.random() * EMOJIS.length)] };   // máy mới: mở sẵn ô gõ tên
    const f = App.ui.formNguoi;
    let html = '<div class="screen center"><h1>🚀 Ôn Thi Siêu Tốc</h1><p>' + (st.nguoiHoc.length ? 'Chọn người học để bắt đầu nhé!' : 'Gõ tên của bạn rồi bấm Lưu là vào học luôn. Không cần tài khoản hay mật khẩu!') + '</p>';
    if (Store.khongLuuDuoc()) html += '<p class="note">⚠️ Trình duyệt đang chặn lưu dữ liệu. Tiến độ sẽ mất khi đóng trang. Hãy mở app bằng Chrome/Edge/Safari thường (không phải chế độ ẩn danh).</p>';
    html += '<div class="grid">' + st.nguoiHoc.map(l => '<div class="tile learner" style="--mau:#4f46e5"><div class="mini"><span role="button" tabindex="0" data-act="suaNguoi" data-arg="' + l.id + '" title="Sửa">✏️</span><span role="button" tabindex="0" data-act="xoaNguoi" data-arg="' + l.id + '" title="Xóa">🗑️</span></div>' +
      '<button style="all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:.2rem;width:100%" data-act="chonNguoi" data-arg="' + l.id + '"><span class="av">' + esc(l.avatar) + '</span><span>' + esc(l.ten) + '</span><small>⭐ ' + l.xp + ' XP</small></button></div>').join('') +
      ((f && !st.nguoiHoc.length) ? '' : '<button class="tile" style="--mau:#16a34a" data-act="moFormNguoi"><span class="big">➕</span>Thêm người học</button>') + '</div>';
    if (f) {
      html += '<div class="card" style="text-align:left"><h3>' + (f.id ? '✏️ Sửa người học' : '➕ Người học mới') + '</h3><label class="lb" for="tenNguoi">Tên</label><input id="tenNguoi" class="input big" maxlength="24" placeholder="Ví dụ: Bin" value="' + esc(f.ten || '') + '" data-enter="luuNguoi">' +
        '<label class="lb">Chọn hình đại diện</label><div class="emojis">' + EMOJIS.map(e => '<button type="button" class="' + (e === f.avatar ? 'on' : '') + '" data-act="chonEmoji" data-arg="' + e + '">' + e + '</button>').join('') + '</div>' +
        '<div class="row"><button class="btn pri" data-act="luuNguoi">Lưu 💾</button><button class="btn" data-act="huyNguoi">Hủy</button></div></div>';
    }
    html += '<p><a class="btn small" href="#/chiase">📲 Chia sẻ app cho bạn bè / nhận hồ sơ từ máy khác</a></p>' +
      '<p><a href="#/pp">🔒 Góc phụ huynh (quà, ngày thi, sao lưu & khôi phục…)</a></p></div>';
    App.render(html);
    if (f) { const i = $('#tenNguoi'); if (i) i.focus(); }
  }

  /* ===================== Trang chủ ===================== */
  function screenHome() {
    const L = Store.current(); const st = Store.get(); const today = Store.today();
    const h = new Date().getHours(); const loi = h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    const next = (Math.floor(L.tongXp / 100) + 1) * 100;
    const cd = CATALOG.mon.map(m => {
      const ds = st.phuHuynh.ngayThi[m.id]; if (!ds) return '';
      const off = Store.diffDays(today, Store.parseDate(ds));
      const txt = off < 0 ? 'đã thi' : off === 0 ? 'HÔM NAY THI!' : 'còn ' + off + ' ngày';
      return '<span class="pill ' + (off >= 0 && off <= 3 ? 'red' : off < 0 ? '' : 'amber') + '">' + m.icon + ' ' + esc(m.ten) + ': ' + txt + '</span>';
    }).join('');
    const sai = Store.saiList().length;
    App.render('<div class="screen"><div class="card hero"><div class="av">' + esc(L.avatar) + '</div><div style="flex:1"><h1>' + loi + ', ' + esc(L.ten) + '! 👋</h1><p>⭐ <b>' + L.xp + ' XP</b> <small>(đã kiếm ' + L.tongXp + ')</small></p>' +
      '<div class="progress"><i style="width:' + (L.tongXp % 100) + '%"></i></div><small>Còn ' + (next - L.tongXp) + ' XP nữa là lên mốc ' + next + ' XP 🎉</small></div></div>' +
      '<div class="card"><h3>⏳ Đếm ngược ngày thi</h3>' + (cd || '<p class="muted">Chưa đặt ngày thi.</p>') + '</div>' +
      Planner.todayHtml() +
      '<div class="grid">' +
      '<a class="tile" style="--mau:#4f46e5" href="#/chon/hoc"><span class="big">📚</span>Học bài</a>' +
      '<a class="tile" style="--mau:#0369a1" href="#/chon/thi"><span class="big">📝</span>Thi thử</a>' +
      '<a class="tile" style="--mau:#dc2626" href="#/sai"><span class="big">📕</span>Sổ câu sai' + (sai ? '<span class="pill red">' + sai + ' câu</span>' : '') + '</a>' +
      '<a class="tile" style="--mau:#b45309" href="#/qua"><span class="big">🎁</span>Đổi quà</a>' +
      '<a class="tile" style="--mau:#15803d" href="#/lich"><span class="big">📅</span>Lịch ôn</a>' +
      '<a class="tile" style="--mau:#0e7490" href="#/chiase"><span class="big">📲</span>Chia sẻ app</a>' +
      '<a class="tile" style="--mau:#6b7280" href="#/pp"><span class="big">🔒</span>Góc phụ huynh</a></div></div>');
  }

  /* ===================== Chọn lớp → học kỳ → môn → bài ===================== */
  function screenChon(mode, lop, hk, mon) {
    mode = mode === 'thi' ? 'thi' : 'hoc';
    const base = '#/chon/' + mode; const title = mode === 'thi' ? '📝 Thi thử – chọn bài' : '📚 Học bài';
    let crumbs = '<a href="' + base + '">Lớp</a>'; let html;
    if (lop) crumbs += ' › <a href="' + base + '/' + lop + '">Lớp ' + esc(lop) + '</a>';
    if (lop && hk) crumbs += ' › <a href="' + base + '/' + lop + '/' + hk + '">Học kỳ ' + esc(hk) + '</a>';
    const m = mon && App.mon(mon);
    if (m) crumbs += ' › ' + m.icon + ' ' + esc(m.ten);
    html = '<div class="screen"><h1>' + title + '</h1><div class="crumbs">' + crumbs + '</div>';
    const tile = (label, big, href, has, mau, extra) => has
      ? '<a class="tile" style="--mau:' + (mau || '#4f46e5') + '" href="' + href + '"><span class="big">' + big + '</span>' + label + (extra || '') + '</a>'
      : '<button class="tile soon" style="--mau:#9ca3af" data-act="sapCo"><span class="big">' + big + '</span>' + label + '<span class="tag">Sắp có</span></button>';
    if (!lop) {
      html += '<p>Bạn học lớp mấy?</p><div class="grid">' + CATALOG.lop.map(l => tile('Lớp ' + l, '🎒', base + '/' + l, Store.hasData(l), '#4f46e5')).join('') + '</div>';
    } else if (!hk) {
      html += '<p>Chọn học kỳ:</p><div class="grid">' + CATALOG.hocKy.map(k => tile('Học kỳ ' + k, k === 1 ? '🍂' : '🌸', base + '/' + lop + '/' + k, Store.hasData(lop, k), '#4f46e5')).join('') + '</div>';
    } else if (!mon) {
      html += '<p>Chọn môn:</p><div class="grid">' + CATALOG.mon.map(x => { const n = Store.listBai(lop, hk, x.id).length; return tile(esc(x.ten), x.icon, base + '/' + lop + '/' + hk + '/' + x.id, n > 0, x.mau, n ? '<small>' + n + ' bài</small>' : ''); }).join('') + '</div>';
    } else {
      const bs = Store.listBai(lop, hk, mon); const L = Store.current();
      if (!bs.length) html += '<div class="card empty"><div style="font-size:3rem">🚧</div><b>Sắp có</b><p>Phần này đang được soạn. Bạn quay lại sau nhé!</p></div>';
      else {
        let last = null; html += '<div class="lessons">';
        bs.forEach(b => {
          if (b.chuong !== last) { last = b.chuong; html += '</div><div class="chuong">' + esc(b.chuong || '') + '</div><div class="lessons">'; }
          const p = L.tienDo[b.id] || {};
          const dots = ['lt', 'tn', 'tl'].map(k => p[k] ? '🟢' : '⚪').join('');
          html += '<a class="lesson" style="--mau:' + m.mau + '" href="#/' + (mode === 'thi' ? 'thi/' : 'bai/') + b.id + '"><span style="font-size:1.6rem">' + m.icon + '</span><span><b>' + esc(b.tenBai) + '</b>' + (p.xong ? '<small>✅ Đã hoàn thành</small>' : '') + '</span><span class="dots">' + (mode === 'thi' ? '▶' : dots) + '</span></a>';
        });
        html += '</div>';
      }
    }
    App.render(html + '</div>', m ? m.mau : null);
  }

  /* ===================== Trang bài học ===================== */
  function screenBai(id) {
    const b = Store.getBai(id); if (!b) { App.toast('Không tìm thấy bài này'); return App.go('home'); }
    const m = App.mon(b.mon), p = Store.prog(id), yt = Store.getYoutube(id);
    const steps = [['lt', '📇', 'Bước 1 – Lý thuyết', b.lyThuyet.length + ' thẻ ghi nhớ'], ['tn', '✏️', 'Bước 2 – Trắc nghiệm', b.tracNghiem.length + ' câu có giải thích'], ['tl', '📝', 'Bước 3 – Tự luận', b.tuLuan.length + ' câu có lời giải mẫu']];
    const done = steps.filter(s => p[s[0]]).length;
    App.render('<div class="screen"><a class="back" href="#/chon/hoc/' + b.lop + '/' + b.hocKy + '/' + b.mon + '">← Danh sách bài</a>' +
      '<div class="card mau"><small>' + m.icon + ' ' + esc(m.ten) + ' · Lớp ' + b.lop + ' · HK' + b.hocKy + (b.chuong ? ' · ' + esc(b.chuong) : '') + '</small><h1>' + esc(b.tenBai) + '</h1>' +
      '<div class="progress" aria-label="Tiến độ bài"><i style="width:' + (done / 3 * 100) + '%"></i></div><div class="row sb"><b>Đã xong ' + done + '/3 bước</b>' + (p.xong ? '<span class="pill green">✅ Hoàn thành +30 XP</span>' : '<span class="pill amber">Xong cả 3 bước: +30 XP</span>') + '</div></div>' +
      (yt && Store.embedUrl(yt) ? '<button class="btn warn block" data-act="video" data-arg="' + id + '">📺 Xem video</button><div id="videoBox" class="video" hidden></div>' : '') +
      '<div class="steps">' + steps.map(s => '<a class="step ' + (p[s[0]] ? 'done' : '') + '" href="#/bai/' + id + '/' + s[0] + '"><span class="ic">' + s[1] + '</span><span><b>' + s[2] + '</b><small>' + s[3] + '</small></span><span class="ck">' + (p[s[0]] ? '✅' : '▶') + '</span></a>').join('') + '</div>' +
      '<a class="btn pri block" href="#/thi/' + id + '">⏱ Thi thử 15 phút bài này</a>' +
      (b.canKiemTra ? '<p class="note">🔍 Nội dung bài này đang chờ giáo viên/phụ huynh rà soát lại.</p>' : '') + '</div>', m.mau);
  }
  function checkLessonDone(id) {
    const p = Store.prog(id);
    if (p.lt && p.tn && p.tl && !p.xong) { p.xong = true; Store.save(); const m = Store.addXP(30); App.celebrate('🏅 Hoàn thành đủ 3 bước! +30 XP', m); App.floatXP('+30 XP'); }
  }
  App.checkLessonDone = checkLessonDone;

  /* ----- Bước 1: thẻ ghi nhớ ----- */
  let LT = null;
  function stepLT(id) {
    const b = Store.getBai(id); if (!b) return App.go('home');
    const p = Store.prog(id);
    if (!b.lyThuyet.length) return App.render('<div class="screen"><a class="back" href="#/bai/' + id + '">← Về bài học</a><div class="card empty">Bài này chưa có thẻ lý thuyết.</div></div>');
    let deck = b.lyThuyet.map((c, i) => i).filter(i => !p.thuoc[b.lyThuyet[i]._key]);
    let ontap = false;
    if (!deck.length) { deck = b.lyThuyet.map((c, i) => i); p.thuoc = {}; Store.save(); ontap = true; }
    LT = { id: id, deck: deck, total: b.lyThuyet.length, flipped: false, ontap: ontap };
    viewLT();
  }
  function viewLT() {
    const b = Store.getBai(LT.id), m = App.mon(b.mon);
    if (!LT.deck.length) {
      const p = Store.prog(LT.id); p.lt = true; Store.save(); Store.markStudied();
      App.render('<div class="screen center"><h1>🎉 Đã thuộc hết thẻ!</h1><div class="card mau"><div style="font-size:4rem">📇✅</div><p>Bạn đã nhớ <b>' + LT.total + '/' + LT.total + '</b> thẻ lý thuyết.</p></div>' +
        '<a class="btn pri block" href="#/bai/' + LT.id + '/tn">Sang bước 2: Trắc nghiệm ✏️</a><button class="btn block" data-act="ltLai">🔁 Ôn lại các thẻ</button><a class="btn block" href="#/bai/' + LT.id + '">Về trang bài học</a></div>', m.mau);
      App.sound('level'); App.confetti(80); checkLessonDone(LT.id); return;
    }
    const c = b.lyThuyet[LT.deck[0]]; const thuoc = LT.total - LT.deck.length;
    App.render('<div class="screen"><a class="back" href="#/bai/' + LT.id + '">← Về bài học</a><h2>📇 Lý thuyết: ' + esc(b.tenBai) + '</h2>' +
      '<div class="row sb"><span class="qcount">Còn ' + LT.deck.length + ' thẻ chưa thuộc</span><span class="pill green">Đã thuộc ' + thuoc + '/' + LT.total + '</span></div><div class="progress"><i style="width:' + (thuoc / LT.total * 100) + '%"></i></div>' +
      '<div class="flip ' + (LT.flipped ? 'on' : '') + '" data-act="ltFlip" role="button" tabindex="0" aria-label="Lật thẻ"><div class="flip-in"><div class="face front"><small>Câu hỏi / khái niệm</small>' + nl(c.truoc) + '</div><div class="face back"><small>Giải thích</small>' + nl(c.sau) + '</div></div></div>' +
      '<p class="hint">👆 Chạm vào thẻ để lật</p>' +
      (LT.flipped ? '<div class="row"><button class="btn bad" style="flex:1" data-act="ltChua">😕 Chưa thuộc</button><button class="btn ok" style="flex:1" data-act="ltThuoc">😎 Đã thuộc</button></div>' : '<button class="btn pri block" data-act="ltFlip">Lật thẻ 🔄</button>') + '</div>', m.mau);
  }

  /* ----- Bước 3: tự luận ----- */
  let TL = null;
  function stepTL(id) {
    const b = Store.getBai(id); if (!b) return App.go('home');
    if (!b.tuLuan.length) return App.render('<div class="screen"><a class="back" href="#/bai/' + id + '">← Về bài học</a><div class="card empty">Bài này chưa có câu tự luận.</div></div>');
    TL = { id: id, i: 0, show: false, ok: 0 }; viewTL();
  }
  function viewTL() {
    const b = Store.getBai(TL.id), m = App.mon(b.mon), q = b.tuLuan[TL.i], n = b.tuLuan.length;
    App.render('<div class="screen"><a class="back" href="#/bai/' + TL.id + '">← Về bài học</a><h2>📝 Tự luận: ' + esc(b.tenBai) + '</h2><div class="qcount">Câu ' + (TL.i + 1) + '/' + n + '</div><div class="progress"><i style="width:' + (TL.i / n * 100) + '%"></i></div>' +
      '<div class="card mau"><div class="qtag">Tự luận – làm ra giấy nháp</div><div class="qtext">' + nl(q.de) + '</div>' +
      (TL.show ? '<h3>✅ Lời giải mẫu</h3><div class="lg">' + nl(q.loiGiai) + '</div><p><b>Bài làm của bạn thế nào?</b></p><div class="row"><button class="btn ok" style="flex:1" data-act="tlKq" data-arg="1">✅ Làm đúng</button><button class="btn bad" style="flex:1" data-act="tlKq" data-arg="0">❌ Chưa đúng</button></div>'
        : '<p class="hint">Hãy tự làm ra giấy trước, rồi mới bấm xem lời giải nhé.</p><button class="btn pri block" data-act="tlXem">👀 Xem lời giải mẫu</button>') + '</div></div>', m.mau);
  }

  /* ===================== Thi thử: trang giới thiệu ===================== */
  function screenThi(id) {
    const b = Store.getBai(id); if (!b) return App.go('chon/thi');
    const m = App.mon(b.mon); const L = Store.current();
    const hist = L.lichSuThi.filter(r => r.baiId === id).slice(-5).reverse();
    const n = Math.min(10, b.tracNghiem.length);
    App.render('<div class="screen"><a class="back" href="#/chon/thi/' + b.lop + '/' + b.hocKy + '/' + b.mon + '">← Chọn bài khác</a><div class="card mau"><small>' + m.icon + ' ' + esc(m.ten) + '</small><h1>⏱ Thi thử 15 phút</h1><h3>' + esc(b.tenBai) + '</h3>' +
      '<ul><li>' + n + ' câu ngẫu nhiên (trộn các dạng trắc nghiệm)</li><li>Đồng hồ đếm ngược 15 phút, hết giờ tự nộp</li><li>Chấm thang điểm 10, xem lại từng câu kèm giải thích</li><li>Đạt từ 8 điểm: <b>+50 XP</b> (1 lần mỗi bài mỗi ngày)</li></ul>' +
      '<button class="btn pri block" data-act="thiBatDau" data-arg="' + id + '">🚀 Bắt đầu thi</button></div>' +
      '<div class="card"><h3>Lịch sử điểm bài này</h3>' + (hist.length ? '<table class="tb">' + hist.map(r => '<tr><td>' + r.ngay.split('-').reverse().slice(0, 2).join('/') + '</td><td>Đúng ' + r.dung + '/' + r.tong + '</td><td><b>' + r.diem + '</b>/10</td></tr>').join('') + '</table>' : '<p class="muted">Chưa thi lần nào.</p>') + '</div></div>', m.mau);
  }

  /* ===================== Đổi quà ===================== */
  function screenQua() {
    const L = Store.current(); const qs = Store.get().phuHuynh.qua;
    App.render('<div class="screen"><h1>🎁 Đổi quà</h1><div class="card hero"><div class="av">⭐</div><div><h2>Bạn đang có ' + L.xp + ' XP</h2><small>Quà do bố/mẹ đặt trong Góc phụ huynh</small></div></div>' +
      (qs.length ? '<div class="grid wide">' + qs.map(q => { const du = L.xp >= q.xp; return '<div class="card center" style="margin:0"><div style="font-size:2.2rem">🎁</div><b>' + esc(q.ten) + '</b><p><span class="pill amber">' + q.xp + ' XP</span></p>' +
        (du ? '<button class="btn pri block" data-act="doiQua" data-arg="' + q.id + '">Đổi quà</button>' : '<button class="btn block" disabled>Cần thêm ' + (q.xp - L.xp) + ' XP</button><div class="progress"><i style="width:' + Math.min(100, L.xp / q.xp * 100) + '%"></i></div>') + '</div>'; }).join('') + '</div>' : '<div class="card empty">Chưa có quà nào. Nhờ phụ huynh thêm quà nhé.</div>') +
      '<h3>📜 Lịch sử đổi quà</h3><div class="card">' + (L.lichSuQua.length ? '<table class="tb">' + L.lichSuQua.map(q => '<tr><td>' + q.ngay.split('-').reverse().join('/') + '</td><td>' + esc(q.ten) + '</td><td>-' + q.xp + ' XP</td></tr>').join('') + '</table>' : '<p class="muted">Chưa đổi quà lần nào.</p>') + '</div></div>');
  }

  /* ===================== Chia sẻ app + chuyển hồ sơ ===================== */
  const tenFile = t => String(t || 'ban').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'ban';
  const laLink = t => /^https?:\/\/[^\s]+\.[^\s]+$/i.test(t);
  function screenChiase() {
    const st = Store.get(); const L = Store.current();
    const here = /^https?:$/.test(location.protocol) ? location.href.split('#')[0] : '';
    const link = here || (st.caiDat.diaChiWeb || '').trim();
    const qr = link ? QR.svg(link, { label: 'Mã QR mở app Ôn Thi Siêu Tốc' }) : '';
    const local = /^(localhost|127\.)/.test(location.hostname);
    let h = '<div class="screen"><p><a href="#/' + (L ? 'home' : 'nguoi') + '">← Quay lại</a></p><h1>📲 Chia sẻ app cho bạn bè</h1>';
    h += '<div class="card"><h3>1. Link và mã QR để mở app</h3>';
    if (link) {
      h += (qr ? '<div class="qrbox">' + qr + '</div><p class="hint">Bạn bè mở camera điện thoại, đưa vào mã này là vào được app.</p>' : '<p class="note">Link dài quá nên không tạo được mã QR. Hãy dùng nút Sao chép link.</p>') +
        '<input id="linkApp" class="input" readonly value="' + esc(link) + '" aria-label="Link mở app">' +
        '<div class="row" style="margin-top:.6rem"><button class="btn pri" data-act="copyLink">📋 Sao chép link</button>' + (navigator.share ? '<button class="btn" data-act="chiaSeLink">📤 Gửi qua Zalo…</button>' : '') + '</div>';
      if (local) h += '<p class="note">⚠️ Link này (localhost) chỉ chạy trên máy này. Bạn bè chỉ mở được khi app đã được đưa lên mạng.</p>';
    } else {
      h += '<p class="note">⚠️ Bạn đang mở app từ file trong máy tính. Link kiểu này <b>chỉ chạy trên máy này</b>, bạn bè không mở được. Cách làm: đưa app lên mạng một lần (xem mục 2 trong README, cách dễ nhất là Netlify Drop). Sau đó dán địa chỉ web nhận được vào ô dưới, app sẽ tạo mã QR cho bạn.</p>';
    }
    if (!here) {
      h += '<label class="lb" for="diaChiWeb">Địa chỉ web của app (sau khi đã đưa lên mạng)</label><input id="diaChiWeb" class="input" inputmode="url" autocapitalize="off" placeholder="https://ten-cua-ban.netlify.app" value="' + esc(st.caiDat.diaChiWeb || '') + '" data-enter="luuDiaChi">' +
        '<div class="row" style="margin-top:.6rem"><button class="btn pri" data-act="luuDiaChi">Lưu & tạo mã QR</button></div>';
    }
    h += '</div>';
    h += '<div class="card"><h3>2. Bạn bè vào học thế nào?</h3><ol class="steps"><li>Quét mã QR bằng camera điện thoại (hoặc bấm vào link được gửi qua Zalo).</li>' +
      '<li>Bấm <b>➕ Thêm người học</b>, gõ tên, bấm <b>Lưu</b>. Không cần tài khoản hay mật khẩu.</li>' +
      '<li>Muốn có biểu tượng ngoài màn hình chính: iPhone mở bằng Safari → nút Chia sẻ → <i>Thêm vào MH chính</i>. Android mở bằng Chrome → menu ⋮ → <i>Thêm vào màn hình chính</i>.</li></ol>' +
      '<p class="hint">Nhiều bạn dùng chung một máy cũng được: mỗi bạn một hồ sơ, bấm vào tên ở góc trên bên phải để đổi người.<br>Tiến độ lưu riêng trên từng thiết bị (không tự đồng bộ).</p></div>';
    h += '<div class="card"><h3>3. Chuyển hồ sơ sang máy khác</h3><p class="muted">Ví dụ: đang học trên máy tính, muốn mang điểm và XP sang điện thoại.</p>';
    if (st.nguoiHoc.length) {
      h += '<label class="lb" for="hsChon">Chọn người học cần chuyển</label><select id="hsChon" class="input">' + st.nguoiHoc.map(l => '<option value="' + l.id + '"' + (L && L.id === l.id ? ' selected' : '') + '>' + esc(l.avatar + ' ' + l.ten) + ' (⭐ ' + l.xp + ')</option>').join('') + '</select>' +
        '<div class="row" style="margin-top:.6rem"><button class="btn pri" data-act="taoMa">🔑 Tạo mã chuyển</button><button class="btn" data-act="taiHoSo">💾 Tải file hồ sơ</button></div><div id="maOut"></div>';
    }
    h += '<label class="lb" for="maIn">Nhận hồ sơ từ máy khác: dán mã vào đây</label><textarea id="maIn" class="input" placeholder="Mã bắt đầu bằng OTSC1:…" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>' +
      '<div class="row" style="margin-top:.6rem"><button class="btn ok" data-act="nhanMa">📥 Nhận hồ sơ</button></div>' +
      '<label class="lb" for="hsFile">Hoặc chọn file hồ sơ đã tải</label><input id="hsFile" class="input" type="file" accept=".json,application/json,text/plain" data-on-change="nhanFile">' +
      '<p class="hint">Mã/file chỉ chứa tên, điểm, XP, sổ câu sai của 1 bạn. Câu hỏi và link video do phụ huynh thêm thì dùng Sao lưu trong Góc phụ huynh.</p></div></div>';
    App.render(h, '#0e7490');
  }
  App.copy = function (text, el) {
    const ok = () => App.toast('✅ Đã sao chép');
    const old = () => { try { if (el) { el.focus(); el.select(); el.setSelectionRange(0, 99999); } const r = document.execCommand('copy'); r ? ok() : App.toast('Hãy bấm giữ vào ô rồi chọn Sao chép nhé', 3500); } catch (e) { App.toast('Hãy bấm giữ vào ô rồi chọn Sao chép nhé', 3500); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, old); else old();
  };
  function xacNhanNhan(text) {
    const r = Store.checkLearner(text);
    if (!r.ok) return App.toast('❌ ' + r.msg, 5000);
    App.confirm(r.trung ? 'Máy này đã có hồ sơ "' + r.l.ten + '". Ghi đè bằng hồ sơ nhận được (⭐ ' + r.l.xp + ' XP)?' : 'Thêm hồ sơ "' + r.l.ten + '" (⭐ ' + r.l.xp + ' XP) vào máy này?', r.trung ? 'Ghi đè' : 'Thêm hồ sơ', () => {
      Store.importLearner(r.l); App.sound('ok'); App.toast('✅ Đã nhận hồ sơ của ' + r.l.ten, 3000); App.go('home');
    });
  }
  function moNhacHtml() {
    const c = Store.get().caiDat; const on = c.nhac !== false; const k = c.nhacKieu === 'bell' ? 'bell' : 'piano';
    App.modal('<h3>🎵 Nhạc nền khi học & thi</h3><p class="muted">Nhạc nhẹ do app tự tạo, chỉ phát khi bạn đang học bài, làm trắc nghiệm hoặc thi thử.</p>' +
      '<button class="btn block ' + (on ? 'ok' : 'warn') + '" data-act="nhacBat">' + (on ? '✅ Đang BẬT (bấm để tắt)' : '🔇 Đang TẮT (bấm để bật)') + '</button>' +
      '<label class="lb">Kiểu nhạc</label><div class="row"><button class="btn small ' + (k === 'piano' ? 'pri' : '') + '" data-act="nhacKieu" data-arg="piano">🎹 Piano nhẹ</button><button class="btn small ' + (k === 'bell' ? 'pri' : '') + '" data-act="nhacKieu" data-arg="bell">🔔 Chuông gió</button></div>' +
      '<label class="lb" for="nhacTo">Âm lượng</label><input id="nhacTo" type="range" min="0" max="100" step="5" value="' + Math.round((typeof c.nhacTo === 'number' ? c.nhacTo : .5) * 100) + '" style="width:100%" data-on-change="nhacTo" data-on-input="nhacTo">' +
      '<p class="hint">Nếu không nghe thấy: kiểm tra loa, và iPhone cần tắt công tắc im lặng.</p>' +
      '<div class="row"><button class="btn pri" data-act="modalNo">Xong</button></div>');
  }

  /* ===================== Các hành động (nút bấm) ===================== */
  const actions = {
    goto(el) { App.go(el.dataset.arg); },
    sapCo() { App.toast('Phần này sắp có, bạn quay lại sau nhé! 🚧'); },
    amThanh() { const s = Store.get(); s.caiDat.amThanh = !s.caiDat.amThanh; Store.save(); App.refreshChrome(); if (s.caiDat.amThanh) App.sound('ok'); App.toast(s.caiDat.amThanh ? '🔊 Đã bật âm thanh' : '🔇 Đã tắt âm thanh'); },
    moNhac() { moNhacHtml(); if (window.Music) Music.preview(); },
    nhacBat() { const c = Store.get().caiDat; c.nhac = c.nhac === false; Store.save(); moNhacHtml(); App.refreshChrome(); if (window.Music) { if (c.nhac) Music.preview(); else Music.sync(); } },
    nhacKieu(el) { Store.get().caiDat.nhacKieu = el.dataset.arg === 'bell' ? 'bell' : 'piano'; Store.save(); moNhacHtml(); if (window.Music) Music.preview(); },
    nhacTo(el) { const v = Math.max(0, Math.min(100, +el.value || 0)) / 100; Store.get().caiDat.nhacTo = v; Store.save(); if (window.Music) Music.update(); },
    copyLink() { const i = $('#linkApp'); if (i) App.copy(i.value, i); },
    chiaSeLink() { const i = $('#linkApp'); if (i && navigator.share) navigator.share({ title: 'Ôn Thi Siêu Tốc', text: 'Vào học cùng mình nhé! 🚀', url: i.value }).catch(() => {}); },
    luuDiaChi() {
      const i = $('#diaChiWeb'); let v = ((i && i.value) || '').trim();
      if (v && !/^https?:\/\//i.test(v)) v = 'https://' + v;
      if (v && !laLink(v)) return App.toast('Địa chỉ chưa đúng. Ví dụ: https://ten-cua-ban.netlify.app', 4000);
      Store.get().caiDat.diaChiWeb = v; Store.save(); screenChiase(); App.toast(v ? '✅ Đã tạo mã QR' : 'Đã xóa địa chỉ');
    },
    taoMa() {
      const sel = $('#hsChon'); const code = sel ? Store.exportLearnerCode(sel.value) : ''; const out = $('#maOut'); if (!out || !code) return;
      out.innerHTML = '<label class="lb" for="maRa">Mã chuyển (gửi cả đoạn này sang máy kia)</label><textarea id="maRa" class="input" readonly>' + esc(code) + '</textarea>' +
        '<div class="row" style="margin-top:.6rem"><button class="btn pri" data-act="copyMa">📋 Sao chép mã</button></div><p class="hint">Mã dài ' + code.length + ' ký tự. Nếu Zalo cắt bớt tin nhắn dài, hãy dùng nút Tải file hồ sơ.</p>';
    },
    copyMa() { const t = $('#maRa'); if (t) App.copy(t.value, t); },
    taiHoSo() {
      const sel = $('#hsChon'); if (!sel) return; const l = Store.get().nguoiHoc.find(x => x.id === sel.value); const txt = Store.exportLearnerFile(sel.value); if (!l || !txt) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = 'ho-so-' + tenFile(l.ten) + '-' + Store.dateStr(new Date()) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); App.toast('⬇️ Đã tải file hồ sơ');
    },
    nhanMa() { const t = $('#maIn'); const v = t ? t.value.trim() : ''; if (!v) return App.toast('Hãy dán mã vào ô trước nhé'); xacNhanNhan(v); },
    nhanFile(el) {
      const f = el.files && el.files[0]; if (!f) return; const rd = new FileReader();
      rd.onload = () => { xacNhanNhan(String(rd.result)); el.value = ''; };
      rd.onerror = () => App.toast('❌ Không đọc được file'); rd.readAsText(f);
    },
    doiNguoi() { Store.setCurrent(null); App.go('nguoi'); },
    chonNguoi(el) { Store.setCurrent(el.dataset.arg); App.sound('click'); App.go('home'); },
    moFormNguoi() { App.ui.formNguoi = { id: null, ten: '', avatar: EMOJIS[Math.floor(Math.random() * EMOJIS.length)] }; screenNguoi(); },
    suaNguoi(el) { const l = Store.get().nguoiHoc.find(x => x.id === el.dataset.arg); App.ui.formNguoi = { id: l.id, ten: l.ten, avatar: l.avatar }; screenNguoi(); },
    chonEmoji(el) { App.ui.formNguoi.avatar = el.dataset.arg; App.ui.formNguoi.ten = ($('#tenNguoi') || {}).value || ''; screenNguoi(); },
    huyNguoi() { App.ui.formNguoi = null; screenNguoi(); },
    luuNguoi() {
      const ten = ($('#tenNguoi').value || '').trim(); const f = App.ui.formNguoi;
      if (!ten) return App.toast('Hãy nhập tên nhé!');
      if (f.id) { Store.updateLearner(f.id, ten, f.avatar); App.ui.formNguoi = null; screenNguoi(); App.toast('✅ Đã lưu'); }
      else { Store.addLearner(ten, f.avatar); App.ui.formNguoi = null; App.sound('ok'); App.go('home'); }
    },
    xoaNguoi(el) {
      const id = el.dataset.arg; const l = Store.get().nguoiHoc.find(x => x.id === id);
      App.askPin('Nhập mã PIN phụ huynh để xóa "' + l.ten + '" (xóa luôn điểm, XP, sổ câu sai)', () => { Store.removeLearner(id); screenNguoi(); App.toast('Đã xóa người học'); });
    },
    modalYes() { const cb = App._cb; App.closeModal(); if (cb) cb(); },
    modalNo() { App.closeModal(); },
    pinOk() {
      const v = ($('#pinIn') || {}).value;
      if (Store.checkPin(v)) { const cb = App._cb; App.closeModal(); if (cb) cb(); }
      else { const e = $('#pinErr'); if (e) e.textContent = '❌ Sai mã PIN'; const i = $('#pinIn'); if (i) { i.value = ''; i.classList.add('shake'); setTimeout(() => i.classList.remove('shake'), 500); } }
    },
    video(el) {
      const box = $('#videoBox'); if (!box) return;
      if (!box.hidden) { box.hidden = true; box.innerHTML = ''; return; }
      const url = Store.getYoutube(el.dataset.arg); const id = Store.ytId(url);
      box.innerHTML = '<div class="ratio"><iframe src="' + Store.embedUrl(url) + '" title="Video bài học" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
        '<p class="hint">Cần có mạng để xem video. Không hiện? <a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">Mở trên YouTube ↗</a></p>';
      box.hidden = false;
    },
    ltFlip() { LT.flipped = !LT.flipped; App.sound('click'); viewLT(); },
    ltThuoc() { const b = Store.getBai(LT.id); const c = b.lyThuyet[LT.deck.shift()]; Store.prog(LT.id).thuoc[c._key] = true; Store.save(); Store.markStudied(); LT.flipped = false; App.sound('ok'); viewLT(); },
    ltChua() { LT.deck.push(LT.deck.shift()); LT.flipped = false; App.sound('bad'); viewLT(); },
    ltLai() { stepLT(LT.id); },
    tlXem() { TL.show = true; viewTL(); },
    tlKq(el) {
      const b = Store.getBai(TL.id); const q = b.tuLuan[TL.i]; const ok = el.dataset.arg === '1';
      Store.prog(TL.id).tlKq[q._key] = ok; if (ok) TL.ok++; Store.save(); Store.markStudied(); App.sound(ok ? 'ok' : 'bad');
      if (TL.i + 1 < b.tuLuan.length) { TL.i++; TL.show = false; viewTL(); return; }
      const p = Store.prog(TL.id); p.tl = true; Store.save();
      App.render('<div class="screen center"><h1>🏁 Xong phần tự luận!</h1><div class="card mau"><div class="score">' + TL.ok + '/' + b.tuLuan.length + '</div><p>câu bạn tự chấm là làm đúng</p><p class="muted">Câu chưa đúng: đọc lại lời giải mẫu và làm lại lần nữa nhé.</p></div>' +
        '<a class="btn pri block" href="#/bai/' + TL.id + '">Về trang bài học</a><a class="btn block" href="#/thi/' + TL.id + '">⏱ Thi thử bài này</a></div>', App.mon(b.mon).mau);
      checkLessonDone(TL.id); App.refreshChrome();
    },
    doiQua(el) {
      const q = Store.get().phuHuynh.qua.find(x => x.id === el.dataset.arg); if (!q) return;
      App.confirm('Đổi "' + q.ten + '" với ' + q.xp + ' XP?', 'Đổi quà', () => {
        if (Store.redeem(q.id)) { App.celebrate('🎁 Đã đổi: ' + q.ten + '! Báo bố/mẹ nhé.'); screenQua(); } else App.toast('Chưa đủ XP');
      });
    }
  };
  Object.assign(actions, Quiz.actions, Planner.actions, Parent.actions);

  /* ===================== Gắn sự kiện ===================== */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act]'); if (!t) return;
    const f = actions[t.dataset.act];
    if (f) { if (t.tagName === 'A') e.preventDefault(); f(t, e); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const t = e.target.closest && e.target.closest('[data-enter]');
      if (t) { e.preventDefault(); const f = actions[t.dataset.enter]; if (f) f(t, e); return; }
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[role=button][data-act]')) { e.preventDefault(); actions[e.target.dataset.act](e.target, e); }
  });
  document.addEventListener('input', e => { const t = e.target.closest && e.target.closest('[data-on-input]'); if (t && actions[t.dataset.onInput]) actions[t.dataset.onInput](t, e); });
  document.addEventListener('change', e => { const t = e.target.closest && e.target.closest('[data-on-change]'); if (t && actions[t.dataset.onChange]) actions[t.dataset.onChange](t, e); });
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') App.closeModal(); });
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => { const c = $('#confetti'); c.width = innerWidth; c.height = innerHeight; });

  route();
})();
