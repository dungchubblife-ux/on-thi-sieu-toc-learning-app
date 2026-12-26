/* planner.js – lịch ôn khoảng 30 phút/ngày (mỗi bài ≈ 15 phút) */
(function () {
  'use strict';
  const esc = s => App.esc(s);
  const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  const ddmm = d => (d.getDate() < 10 ? '0' : '') + d.getDate() + '/' + (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1);

  /* Tạo lịch cho người học hiện tại.
     Quy tắc:
     - Môn thi sớm hơn được xếp học trước.
     - Mỗi môn có một ngày ôn riêng (thường là ngày D-1) dành cho Sổ câu sai + thi thử môn đó; nhiều môn thi cùng ngày thì ngày ôn lùi dần.
     - Mỗi ngày học vài bài (mỗi bài ~15 phút); nếu quá nhiều bài thì tăng số bài/ngày và báo lịch dày. */
  function build() {
    const L = Store.current(); const st = Store.get();
    const ky = st.phuHuynh.kyOn; const today = Store.today();
    const exams = []; const lessons = [];
    CATALOG.mon.forEach((m, mi) => {
      const ds = st.phuHuynh.ngayThi[m.id]; if (!ds) return;
      const off = Store.diffDays(today, Store.parseDate(ds)); if (off < 0) return;
      const pend = Store.listBai(ky.lop, ky.hocKy, m.id).filter(b => !(L.tienDo[b.id] && L.tienDo[b.id].xong));
      exams.push({ mon: m.id, off: off, soBai: pend.length, mi: mi, pend: pend });
    });
    // Mỗi môn có 1 ngày ôn riêng (ngày D-1). Nếu nhiều môn thi cùng ngày thì ngày ôn của các môn sau lùi dần về trước.
    const usedRv = {};
    exams.slice().sort((a, b) => a.off - b.off || a.mi - b.mi).forEach(e => {
      let d = e.off - 1; while (d >= 0 && usedRv[d]) d--;
      if (d < 0) d = Math.max(0, e.off - 1);              // hết chỗ trống: dùng chung ngày
      usedRv[d] = true; e.rv = d;
    });
    exams.forEach(e => {
      const dl = Math.max(0, e.rv - 1);                   // hạn chót học bài = 1 ngày trước ngày ôn
      e.pend.forEach((b, i) => lessons.push({ baiId: b.id, mon: e.mon, dl: dl, mi: e.mi, i: i }));
    });
    if (!exams.length) return { days: [], exams: [], canhBao: '', need: 0 };
    lessons.sort((a, b) => a.dl - b.dl || a.mi - b.mi || a.i - b.i);
    const maxOff = Math.max.apply(null, exams.map(e => e.off));
    const reviewDays = {}; exams.forEach(e => { if (e.off >= 1) (reviewDays[e.rv] = reviewDays[e.rv] || []).push(e.mon); });

    function place(need, strict) {                      // thử xếp với 'need' bài/ngày
      const cap = []; const slots = []; let k = 0; let ok = true;
      for (let d = 0; d <= maxOff; d++) { cap[d] = strict && reviewDays[d] ? Math.max(0, need - 2) : need; slots[d] = []; }
      for (let d = 0; d <= maxOff && k < lessons.length; d++) {
        while (slots[d].length < cap[d] && k < lessons.length) { if (d > lessons[k].dl) ok = false; slots[d].push(lessons[k++]); }
      }
      if (k < lessons.length) ok = false;
      return ok ? slots : null;
    }
    let slots = null, need = 1;
    for (let n = 1; n <= 8 && !slots; n++) { slots = place(n, true); need = n; }
    for (let n = 1; n <= 40 && !slots; n++) { slots = place(n, false); need = n; }
    let canhBao = '';
    if (!slots) {                                         // không xếp kịp: dồn đều tất cả vào các ngày còn lại
      slots = []; for (let d = 0; d <= maxOff; d++) slots[d] = [];
      lessons.forEach((l, i) => { slots[Math.min(maxOff, i % (maxOff + 1))].push(l); });
      need = Math.ceil(lessons.length / (maxOff + 1)); canhBao = 'Ngày thi rất gần nên lịch rất dày. ';
    }
    if (need > 2) canhBao += 'Lịch đang dày hơn 30 phút/ngày (khoảng ' + need + ' bài/ngày, ~' + need * 15 + ' phút). Phụ huynh có thể dời ngày thi trong Góc phụ huynh.';

    const days = [];
    for (let d = 0; d <= maxOff; d++) {
      const date = Store.addDays(today, d); const tasks = [];
      slots[d].forEach(l => tasks.push({ type: 'bai', baiId: l.baiId, mon: l.mon, phut: 15 }));
      (reviewDays[d] || []).forEach(mon => tasks.push({ type: 'on', mon: mon, phut: 30 }));
      const exDay = exams.filter(e => e.off === d);
      let phut = tasks.reduce((s, t) => s + t.phut, 0);
      if (phut < 30 && !(reviewDays[d] || []).length && d < maxOff) { tasks.push({ type: 'loc', phut: 30 - phut }); phut = 30; }
      exDay.forEach(e => tasks.push({ type: 'thi', mon: e.mon, phut: 0 }));
      days.push({ off: d, date: date, ds: Store.dateStr(date), tasks: tasks, phut: phut });
    }
    return { days: days, exams: exams, canhBao: canhBao, need: need };
  }

  function taskHtml(t) {
    const m = App.mon(t.mon) || {};
    if (t.type === 'bai') {
      const b = Store.getBai(t.baiId);
      return '<a class="task" style="--mau:' + m.mau + '" href="#/bai/' + t.baiId + '">' + m.icon + ' <span>' + esc(b ? b.tenBai : t.baiId) + '</span><small>' + t.phut + ' phút</small></a>';
    }
    if (t.type === 'on') return '<a class="task" style="--mau:' + m.mau + '" href="#/sai">🔁 <span>Ôn Sổ câu sai + thi thử môn ' + esc(m.ten) + '</span><small>' + t.phut + ' phút</small></a>';
    if (t.type === 'loc') return '<a class="task" href="#/sai" style="--mau:#6b7280">🔁 <span>Ôn Sổ câu sai / làm thêm 1 đề thi thử</span><small>' + t.phut + ' phút</small></a>';
    return '<div class="task ex">📝 <span>Hôm nay thi môn <b>' + esc(m.ten) + '</b></span></div>';
  }

  function todayHtml() {
    const P = build();
    let inner;
    if (!P.days.length) inner = '<p class="muted">Chưa có lịch vì chưa có ngày thi sắp tới. Phụ huynh nhập ngày thi ở Góc phụ huynh nhé.</p>';
    else {
      const d0 = P.days[0];
      inner = d0.tasks.length ? d0.tasks.map(taskHtml).join('') : '<p>Hôm nay nghỉ ngơi nhẹ nhàng nhé 🌤️</p>';
      inner += '<p class="muted">Tổng khoảng ' + (d0.phut || 0) + ' phút.</p>';
      if (P.canhBao) inner += '<p class="note">⚠️ ' + esc(P.canhBao) + '</p>';
    }
    return '<div class="card"><div class="row sb"><h3>🗓️ Hôm nay học gì?</h3><a class="btn small" href="#/lich">Xem cả lịch</a></div>' + inner + '</div>';
  }

  function view() {
    const L = Store.current(); const P = build(); const today = Store.today();
    let html = '<div class="screen"><a class="back" href="#/home">← Trang chủ</a><h1>📅 Lịch ôn 30 phút mỗi ngày</h1>' +
      '<p class="muted">Môn thi sớm được học trước. Mỗi môn có một ngày ôn riêng (thường là ngày trước hôm thi) dành cho Sổ câu sai và thi thử. Bài nào học xong sẽ tự biến mất khỏi lịch.</p>';
    if (!P.days.length) return App.render(html + '<div class="card empty">Chưa có ngày thi sắp tới. Nhờ phụ huynh nhập ở Góc phụ huynh → Ngày thi.</div></div>');
    if (P.canhBao) html += '<p class="note">⚠️ ' + esc(P.canhBao) + '</p>';

    // lưới lịch: từ 6 ngày trước đến ngày thi cuối
    const start = Store.addDays(today, -6); const end = P.days[P.days.length - 1].date;
    const examDates = {}; P.exams.forEach(e => { examDates[Store.dateStr(Store.addDays(today, e.off))] = true; });
    let cells = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => '<div class="hd">' + x + '</div>').join('');
    const lead = (start.getDay() + 6) % 7; for (let i = 0; i < lead; i++) cells += '<div class="c blank"></div>';
    for (let d = new Date(start); d <= end; d = Store.addDays(d, 1)) {
      const ds = Store.dateStr(d); let c = 'c';
      if (ds === Store.dateStr(today)) c += ' today';
      if (examDates[ds]) c += ' exam'; else if (L.ngayHoc[ds]) c += ' study';
      cells += '<div class="' + c + '">' + d.getDate() + '<br>' + (examDates[ds] ? '📝' : L.ngayHoc[ds] ? '✅' : '') + '</div>';
    }
    html += '<div class="card"><h3>Lịch tổng quan</h3><div class="cal">' + cells + '</div><p class="muted">✅ ngày đã học · 📝 ngày thi · viền xanh đậm là hôm nay</p></div>';

    html += '<h2>Kế hoạch từng ngày</h2>';
    P.days.forEach(d => {
      const studied = L.ngayHoc[d.ds];
      html += '<div class="card day ' + (d.off === 0 ? 'today' : '') + '"><div class="dayh"><b>' + THU[d.date.getDay()] + ', ' + ddmm(d.date) + (d.off === 0 ? ' · Hôm nay' : '') + '</b><span>' +
        (studied ? '<span class="pill green">✅ Đã học</span>' : '') + (d.phut ? '<span class="pill">~' + d.phut + ' phút</span>' : '') + '</span></div>' +
        (d.tasks.length ? d.tasks.map(taskHtml).join('') : '<p class="muted">Nghỉ ngơi 🌤️</p>') + '</div>';
    });
    App.render(html + '</div>');
  }

  window.Planner = { build: build, todayHtml: todayHtml, view: view, actions: {} };
})();
