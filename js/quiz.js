/* quiz.js – trắc nghiệm (3 dạng), thi thử 15 phút, sổ câu sai */
(function () {
  'use strict';
  const LET = ['A', 'B', 'C', 'D'];
  const esc = s => App.esc(s);
  const nl = s => App.nl(s);
  let S = null;        // phiên làm bài hiện tại
  let timer = null;

  /* ---------- Tiện ích ---------- */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* Xáo thứ tự phương án A–D của câu chọn (làm trên bản sao, dữ liệu gốc không đổi) */
  function mix(q) {
    if (q.loai !== 'chon') return q;
    const idx = shuffle([0, 1, 2, 3].slice(0, q.phuongAn.length));
    const c = Object.assign({}, q);
    c.phuongAn = idx.map(i => q.phuongAn[i]);
    c.dapAn = idx.indexOf(q.dapAn);
    return c;
  }
  /* Chuẩn hoá câu trả lời ngắn: bỏ khoảng trắng thừa, không phân biệt hoa/thường, "0,5" = "0.5" */
  function norm(s) {
    s = String(s == null ? '' : s).normalize('NFC').trim().toLowerCase().replace(/[−–]/g, '-').replace(/\s+/g, ' ');
    s = s.replace(/\s*\/\s*/g, '/').replace(/^-\s+/, '-');
    if (/^-?\d+,\d+$/.test(s)) s = s.replace(',', '.');
    return s;
  }
  function check(q, a) {
    if (q.loai === 'chon') return { ok: a === q.dapAn };
    if (q.loai === 'dungsai') {
      a = a || [];
      const det = q.y.map((y, i) => a[i] === y.dung);
      return { ok: det.every(Boolean), det: det };
    }
    const n = norm(a);
    return { ok: n !== '' && q.dapAnChapNhan.some(x => norm(x) === n) };
  }
  function answerText(q) {
    if (q.loai === 'chon') return LET[q.dapAn] + '. ' + q.phuongAn[q.dapAn];
    if (q.loai === 'dungsai') return q.y.map((y, i) => 'abcd'[i] + ') ' + (y.dung ? 'Đúng' : 'Sai')).join(' · ');
    return q.dapAnChapNhan.join('  hoặc  ');
  }
  function userText(q, a) {
    if (a == null || a === '') return '(chưa trả lời)';
    if (q.loai === 'chon') return LET[a] + '. ' + q.phuongAn[a];
    if (q.loai === 'dungsai') return [0, 1, 2, 3].map(i => 'abcd'[i] + ') ' + (a[i] === true ? 'Đúng' : a[i] === false ? 'Sai' : '—')).join(' · ');
    return String(a);
  }
  function qHead(q) {
    const tag = { chon: 'Chọn 1 đáp án đúng', dungsai: 'Đúng hay Sai?', traloingan: 'Trả lời ngắn' }[q.loai];
    return '<div class="qtag">' + tag + '</div><div class="qtext">' + nl(q.loai === 'dungsai' ? q.cauDan : q.cauHoi) + '</div>';
  }
  function controls(q, a, locked) {
    if (q.loai === 'chon') {
      return '<div class="opts">' + q.phuongAn.map((p, i) => {
        let c = 'opt';
        if (locked) c += i === q.dapAn ? ' right' : (a === i ? ' wrong' : ' dim'); else if (a === i) c += ' sel';
        return '<button class="' + c + '" data-act="qChon" data-arg="' + i + '"' + (locked ? ' disabled' : '') + '><b>' + LET[i] + '</b><span>' + esc(p) + '</span></button>';
      }).join('') + '</div>';
    }
    if (q.loai === 'dungsai') {
      const btn = (i, val, label) => {
        let c = 'dsbtn';
        if (a && a[i] === val) c += ' sel';
        if (locked && q.y[i].dung === val) c += ' right'; else if (locked && a && a[i] === val) c += ' wrong';
        return '<button class="' + c + '" data-act="qDs" data-arg="' + i + ':' + val + '"' + (locked ? ' disabled' : '') + '>' + label + '</button>';
      };
      return '<div class="dslist">' + q.y.map((y, i) => {
        const rc = locked ? (a && a[i] === y.dung ? ' right' : ' wrong') : '';
        return '<div class="dsrow' + rc + '"><div class="dstext"><b>' + 'abcd'[i] + ')</b> ' + esc(y.noiDung) + '</div><div class="dsbtns">' + btn(i, true, 'Đúng') + btn(i, false, 'Sai') + '</div></div>';
      }).join('') + '</div>';
    }
    return '<input id="ans" class="input big" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nhập câu trả lời…" value="' + esc(a || '') + '"' + (locked ? ' disabled' : '') + ' data-enter="qNop" data-on-input="qNhap">';
  }
  const dsReady = a => !!a && [0, 1, 2, 3].every(i => typeof a[i] === 'boolean');
  const monColor = id => (App.mon(id) || {}).mau || '#4f46e5';

  /* ---------- Chế độ có phản hồi ngay: bước 2 của bài + sổ câu sai ---------- */
  function begin(type, items, extra) {
    stop();
    S = Object.assign({ type: type, items: items, i: 0, a: null, locked: false, res: null, dung: 0, xpGot: 0, ra: 0 }, extra);
    viewQ();
  }
  function startLesson(baiId) {
    const b = Store.getBai(baiId); if (!b) return App.go('home');
    const items = b.tracNghiem.map(q => ({ q: mix(q), baiId: baiId, key: q._key, mon: b.mon }));
    if (!items.length) {
      App.render('<div class="screen"><a class="back" href="#/bai/' + baiId + '">← Về bài học</a><div class="card empty">Bài này chưa có câu trắc nghiệm.</div></div>');
      return;
    }
    begin('lesson', items, { baiId: baiId, mon: b.mon, title: b.tenBai });
  }
  function startReview(mon) {
    const list = Store.saiList(mon === 'all' ? null : mon);
    if (!list.length) return viewSai();
    const items = shuffle(list).slice(0, 10).map(e => ({ q: mix(e.q), baiId: e.baiId, key: e.key, mon: e.mon }));
    begin('review', items, { mon: mon === 'all' ? null : mon, title: 'Ôn Sổ câu sai', scope: mon });
  }
  function viewQ() {
    const it = S.items[S.i], q = it.q, total = S.items.length;
    const back = S.type === 'lesson' ? '<a class="back" href="#/bai/' + S.baiId + '">← Thoát về bài học</a>' : '<a class="back" href="#/sai">← Thoát về Sổ câu sai</a>';
    let btns = '';
    if (!S.locked && q.loai === 'dungsai') btns = '<button class="btn pri block" data-act="qNop"' + (dsReady(S.a) ? '' : ' disabled') + '>Kiểm tra ✔</button>';
    if (!S.locked && q.loai === 'traloingan') btns = '<button class="btn pri block" data-act="qNop">Kiểm tra ✔</button>';
    let fb = '';
    if (S.locked) {
      const r = S.res;
      fb = '<div class="fb ' + (r.ok ? 'ok' : 'bad') + '"><div class="fbh">' + (r.ok ? '🎉 Chính xác!' : '😅 Chưa đúng rồi, cố lên!') + '</div>' +
        (r.ok ? '' : '<div>Đáp án đúng: <b>' + esc(answerText(q)) + '</b></div>') +
        '<div class="giai">💡 ' + nl(q.giaiThich || 'Chưa có giải thích.') + '</div>' + (S.msg ? '<div class="xpmsg">' + S.msg + '</div>' : '') + '</div>';
    }
    const next = S.locked ? '<button class="btn pri block" data-act="qTiep">' + (S.i + 1 < total ? 'Câu tiếp ➜' : 'Xem kết quả 🏁') + '</button>' : '';
    App.render('<div class="screen">' + back +
      '<h2>' + esc(S.title) + '</h2><div class="row sb"><span class="qcount">Câu ' + (S.i + 1) + '/' + total + '</span><span class="pill green">Đúng: ' + S.dung + '</span></div>' +
      '<div class="progress"><i style="width:' + (S.i / total * 100) + '%"></i></div>' +
      '<div class="card mau ' + (S.locked && S.res.ok ? 'pop' : '') + '">' + qHead(q) + controls(q, S.a, S.locked) + btns + fb + '</div>' + next + '</div>', monColor(it.mon));
    if (!S.locked && q.loai === 'traloingan') { const el = document.getElementById('ans'); if (el) el.focus(); }
  }
  function submitImmediate() {
    const it = S.items[S.i], q = it.q; let a = S.a;
    if (q.loai === 'traloingan') {
      a = (document.getElementById('ans') || {}).value || '';
      if (!norm(a)) { App.toast('Hãy nhập câu trả lời nhé!'); return; }
      S.a = a;
    }
    if (q.loai === 'dungsai' && !dsReady(a)) return;
    const res = check(q, a);
    S.res = res; S.locked = true; S.msg = '';
    Store.recordAnswer(it.mon, res.ok); Store.markStudied();
    let xp = 0;
    if (S.type === 'lesson') {
      const p = Store.prog(it.baiId);
      if (res.ok) {
        S.dung++;
        if (!p.tnDung[it.key]) { p.tnDung[it.key] = true; xp = 10; } else S.msg = 'Câu này bạn đã nhận XP rồi nhé 😉';
        Store.save();
      } else Store.addSai(it.baiId, it.key);
    } else {
      if (res.ok) {
        S.dung++; xp = 20;
        const r = Store.saiCorrect(it.baiId, it.key);
        if (r === 'out') { S.ra++; S.msg = '📕➜✅ Đúng 2 lần liên tiếp: câu này đã ra khỏi Sổ câu sai!'; } else S.msg = 'Đúng thêm 1 lần nữa là câu này ra khỏi sổ.';
      } else { Store.saiWrong(it.baiId, it.key); }
    }
    let m = 0;
    if (xp) { m = Store.addXP(xp); S.xpGot += xp; S.msg = '⭐ +' + xp + ' XP ' + (S.msg ? '· ' + S.msg : ''); }
    viewQ();
    App.refreshChrome();
    if (res.ok) { App.sound('ok'); App.confetti(26, true); if (xp) App.floatXP('+' + xp + ' XP'); } else App.sound('bad');
    if (m) App.milestone(m);
  }
  function viewDone() {
    const total = S.items.length, pc = S.dung / total;
    const msg = pc === 1 ? 'Tuyệt đỉnh! Đúng hết luôn 🏆' : pc >= .7 ? 'Giỏi lắm! 👏' : pc >= .5 ? 'Khá rồi, cố thêm chút nữa nhé 💪' : 'Đừng nản, làm lại là nhớ ngay thôi 🌱';
    let html = '<div class="screen center"><h1>🏁 Hoàn thành!</h1><div class="card mau"><div class="score">' + S.dung + '/' + total + '</div><p><b>' + msg + '</b></p><p>⭐ XP nhận được: <b>' + S.xpGot + '</b></p>';
    if (S.type === 'lesson') {
      const p = Store.prog(S.baiId); p.tn = true; Store.save();
      html += '<p class="muted">Câu sai đã được thêm vào Sổ câu sai để ôn lại.</p></div>' +
        '<button class="btn pri block" data-act="goto" data-arg="bai/' + S.baiId + '/tl">Sang bước 3: Tự luận 📝</button>' +
        '<button class="btn block" data-act="qLai">🔁 Làm lại bước này</button>' +
        '<a class="btn block" href="#/bai/' + S.baiId + '">Về trang bài học</a></div>';
      App.render(html, monColor(S.mon));
      App.checkLessonDone(S.baiId);
    } else {
      html += '<p>Câu đã ra khỏi sổ: <b>' + S.ra + '</b></p></div>' +
        '<button class="btn pri block" data-act="saiOn" data-arg="' + (S.scope || 'all') + '">Ôn tiếp 🔁</button><a class="btn block" href="#/sai">Về Sổ câu sai</a></div>';
      App.render(html);
    }
    App.refreshChrome();
    if (pc >= .7) { App.sound('level'); App.confetti(90); }
  }

  /* ---------- Thi thử 15 phút ---------- */
  function startExam(baiId) {
    const b = Store.getBai(baiId); if (!b) return App.go('home');
    const pool = b.tracNghiem.map(q => ({ q: mix(q), baiId: baiId, key: q._key, mon: b.mon }));
    if (!pool.length) { App.toast('Bài này chưa có câu hỏi để thi.'); return; }
    stop();
    const items = shuffle(pool).slice(0, 10);
    S = { type: 'exam', baiId: baiId, mon: b.mon, title: b.tenBai, items: items, i: 0, ans: items.map(() => null), endAt: Date.now() + 15 * 60 * 1000, submitted: false };
    timer = setInterval(tick, 500);
    App.refreshChrome();
    viewExam();
  }
  const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return (s >= 600 ? '' : '0') + Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); };
  function tick() {
    if (!S || S.type !== 'exam' || S.submitted) return stop();
    const left = S.endAt - Date.now();
    const el = document.getElementById('timer');
    if (el) { el.textContent = '⏱ ' + fmt(left); el.classList.toggle('warn', left < 60000); }
    if (left <= 0) { App.toast('⏰ Hết giờ! Bài đã được nộp tự động.', 3500); submitExam(); }
  }
  const answered = (q, a) => q.loai === 'chon' ? typeof a === 'number' : q.loai === 'dungsai' ? !!a && a.some(v => typeof v === 'boolean') : !!norm(a);
  function viewExam() {
    const it = S.items[S.i], q = it.q, total = S.items.length;
    const dots = S.items.map((x, i) => '<button class="' + (i === S.i ? 'cur' : answered(x.q, S.ans[i]) ? 'done' : '') + '" data-act="eGo" data-arg="' + i + '">' + (i + 1) + '</button>').join('');
    App.render('<div class="screen"><div class="row sb"><b>📝 Thi thử: ' + esc(S.title) + '</b><span id="timer" class="timer">⏱ ' + fmt(S.endAt - Date.now()) + '</span></div>' +
      '<div class="navdots">' + dots + '</div>' +
      '<div class="card mau"><div class="qcount">Câu ' + (S.i + 1) + '/' + total + '</div>' + qHead(q) + controls(q, S.ans[S.i], false) + '</div>' +
      '<div class="row"><button class="btn" data-act="ePrev"' + (S.i === 0 ? ' disabled' : '') + '>⬅ Câu trước</button><button class="btn" data-act="eNext"' + (S.i === total - 1 ? ' disabled' : '') + '>Câu sau ➡</button>' +
      '<button class="btn ok" data-act="eNop" style="margin-left:auto">Nộp bài ✅</button></div>' +
      '<p class="hint">Chưa có đáp án đúng/sai trong lúc làm bài. Nộp xong sẽ xem lại từng câu.</p></div>', monColor(S.mon));
  }
  function saveTyped() { const it = S.items[S.i]; if (it && it.q.loai === 'traloingan') { const el = document.getElementById('ans'); if (el) S.ans[S.i] = el.value; } }
  function submitExam() {
    if (!S || S.type !== 'exam' || S.submitted) return;
    saveTyped();
    clearInterval(timer); timer = null; S.submitted = true;
    let dung = 0;
    S.results = S.items.map((it, i) => {
      const a = S.ans[i]; const res = answered(it.q, a) ? check(it.q, a) : { ok: false };
      if (res.ok) dung++; else Store.addSai(it.baiId, it.key);
      Store.recordAnswer(it.mon, res.ok); return res;
    });
    const tong = S.items.length; const diem = Math.round(dung / tong * 100) / 10;
    const ngay = Store.dateStr(Store.today());
    Store.addThi({ ngay: ngay, baiId: S.baiId, mon: S.mon, diem: diem, dung: dung, tong: tong });
    Store.markStudied();
    S.diem = diem; S.dung = dung; S.xpGot = 0; let m = 0;
    const p = Store.prog(S.baiId);
    if (diem >= 8 && !p.thuongThi[ngay]) { p.thuongThi[ngay] = true; S.xpGot = 50; m = Store.addXP(50); }
    Store.save();
    viewResult();
    App.refreshChrome();
    if (diem >= 8) { App.sound('level'); App.confetti(120); } else App.sound(diem >= 5 ? 'ok' : 'bad');
    if (m) App.milestone(m);
  }
  function viewResult() {
    const d = S.diem;
    const msg = d >= 9 ? 'Xuất sắc! 🏆' : d >= 8 ? 'Giỏi! Rất đáng khen 🎉' : d >= 6.5 ? 'Khá tốt, ôn thêm chút nữa là đẹp 👍' : d >= 5 ? 'Đạt rồi, nhưng còn nhiều chỗ để tiến bộ 💪' : 'Chưa đạt, đừng buồn: xem lại câu sai rồi thi lại nhé 🌱';
    const rv = S.items.map((it, i) => {
      const q = it.q, r = S.results[i];
      return '<details class="rv ' + (r.ok ? 'ok' : 'bad') + '"><summary>' + (r.ok ? '✅' : '❌') + ' Câu ' + (i + 1) + ': ' + esc((q.loai === 'dungsai' ? q.cauDan : q.cauHoi).slice(0, 70)) + '…</summary>' +
        qHead(q) + '<p>Bạn trả lời: <b>' + esc(userText(q, S.ans[i])) + '</b></p><p>Đáp án đúng: <b>' + esc(answerText(q)) + '</b></p><div class="giai">💡 ' + nl(q.giaiThich || '') + '</div></details>';
    }).join('');
    App.render('<div class="screen"><div class="card mau center"><h1>Kết quả thi thử</h1><div class="score">' + d + '<small>/10</small></div>' +
      '<p><b>' + msg + '</b></p><p>Đúng ' + S.dung + '/' + S.items.length + ' câu' + (S.xpGot ? ' · ⭐ +' + S.xpGot + ' XP' : '') + '</p>' +
      '<p class="muted">Các câu sai đã được thêm vào Sổ câu sai.</p></div>' +
      '<h3>Xem lại từng câu</h3>' + rv +
      '<button class="btn pri block" data-act="thiBatDau" data-arg="' + S.baiId + '">🔁 Thi lại</button>' +
      '<a class="btn block" href="#/bai/' + S.baiId + '">Về bài học</a><a class="btn block" href="#/sai">📕 Sổ câu sai</a></div>', monColor(S.mon));
  }

  /* ---------- Sổ câu sai ---------- */
  function viewSai() {
    stop();
    const all = Store.saiList(); const by = {};
    all.forEach(e => { by[e.mon] = (by[e.mon] || 0) + 1; });
    let html = '<div class="screen"><h1>📕 Sổ câu sai</h1><p class="muted">Câu làm sai tự vào đây. Trả lời <b>đúng 2 lần liên tiếp</b> thì câu đó ra khỏi sổ. Mỗi câu đúng được +20 XP.</p>';
    if (!all.length) html += '<div class="card empty"><div style="font-size:3rem">🎉</div><p><b>Sổ câu sai đang trống!</b></p><p>Cứ làm bài, câu nào chưa đúng sẽ xuất hiện ở đây để ôn lại.</p><a class="btn pri" href="#/chon/hoc">Đi học bài 📚</a></div>';
    else {
      html += '<button class="btn pri block" data-act="saiOn" data-arg="all">🔁 Ôn tất cả (' + all.length + ' câu)</button><div class="grid wide">';
      CATALOG.mon.forEach(m => {
        if (!by[m.id]) return;
        html += '<button class="tile" style="--mau:' + m.mau + '" data-act="saiOn" data-arg="' + m.id + '"><span class="big">' + m.icon + '</span>' + esc(m.ten) + '<span class="pill red">' + by[m.id] + ' câu cần ôn</span></button>';
      });
      html += '</div>';
    }
    App.render(html + '</div>');
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } S = null; }

  /* ---------- Các hành động (nút bấm) ---------- */
  const actions = {
    qChon(el) {
      if (!S) return; const v = +el.dataset.arg;
      if (S.type === 'exam') { S.ans[S.i] = v; viewExam(); return; }
      if (S.locked) return; S.a = v; submitImmediate();
    },
    qDs(el) {
      if (!S) return; const p = el.dataset.arg.split(':'); const i = +p[0], v = p[1] === 'true';
      if (S.type === 'exam') { const a = (S.ans[S.i] || []).slice(); a[i] = v; S.ans[S.i] = a; viewExam(); return; }
      if (S.locked) return; S.a = (S.a || []).slice(); S.a[i] = v; viewQ();
    },
    qNhap(el) { if (S && S.type === 'exam') S.ans[S.i] = el.value; },
    qNop() { if (S && !S.locked && S.type !== 'exam') submitImmediate(); },
    qTiep() { if (!S) return; if (S.i + 1 < S.items.length) { S.i++; S.a = null; S.locked = false; S.res = null; S.msg = ''; viewQ(); } else viewDone(); },
    qLai() { if (S && S.type === 'lesson') startLesson(S.baiId); },
    eGo(el) { saveTyped(); S.i = +el.dataset.arg; viewExam(); },
    ePrev() { saveTyped(); if (S.i > 0) S.i--; viewExam(); },
    eNext() { saveTyped(); if (S.i < S.items.length - 1) S.i++; viewExam(); },
    eNop() {
      saveTyped();
      const chua = S.items.filter((it, i) => !answered(it.q, S.ans[i])).length;
      if (chua) App.confirm('Bạn còn ' + chua + ' câu chưa trả lời. Vẫn nộp bài chứ?', 'Nộp bài', submitExam); else submitExam();
    },
    thiBatDau(el) { startExam(el.dataset.arg); },
    saiOn(el) { startReview(el.dataset.arg); }
  };

  window.Quiz = {
    startLesson: startLesson, startExam: startExam, startReview: startReview, viewSai: viewSai, stop: stop,
    inExam: () => !!(S && S.type === 'exam' && !S.submitted),
    check: check, norm: norm, answerText: answerText, actions: actions
  };
})();
