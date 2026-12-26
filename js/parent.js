/* parent.js – Góc phụ huynh (khóa PIN): thống kê, ngày thi, quà, video, câu hỏi, sao lưu, đổi PIN */
(function () {
  'use strict';
  const esc = s => App.esc(s);
  const P = { locked: true, sel: null, vidMon: null, chMon: null, chBai: null, edit: null, kieu: 'chon' };
  const TABS = [['tk', '📊', 'Thống kê'], ['thi', '📅', 'Ngày thi'], ['qua', '🎁', 'Quà'], ['vid', '📺', 'Video'], ['ch', '❓', 'Câu hỏi'], ['bk', '💾', 'Sao lưu'], ['pin', '🔑', 'Mã PIN']];
  const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
  const ddmm = ds => { const p = ds.split('-'); return p[2] + '/' + p[1]; };

  function view(tab) {
    if (P.locked) {
      P.want = TABS.some(t => t[0] === tab) ? tab : 'tk';   // nhớ tab đang muốn mở để mở khóa xong vào đúng tab
      App.render('<div class="screen center"><a class="back" href="#/">← Quay lại</a><div class="card"><div style="font-size:3rem">🔒</div><h1>Góc phụ huynh</h1><p>Nhập mã PIN để vào (mặc định là <b>1234</b>, có thể đổi trong mục Mã PIN).</p>' +
        '<input id="ppPin" class="input big center" type="password" inputmode="numeric" maxlength="8" placeholder="Mã PIN" autocomplete="off" data-enter="ppMo"><p id="ppErr" class="muted" role="alert"></p>' +
        '<button class="btn pri block" data-act="ppMo">Mở khóa 🔓</button></div></div>');
      const e = document.getElementById('ppPin'); if (e) e.focus();
      return;
    }
    tab = TABS.some(t => t[0] === tab) ? tab : 'tk'; P.tab = tab;
    const nav = '<div class="tabs">' + TABS.map(t => '<a class="' + (t[0] === tab ? 'on' : '') + '" href="#/pp/' + t[0] + '">' + t[1] + ' ' + t[2] + '</a>').join('') + '</div>';
    const body = { tk: tkHtml, thi: thiHtml, qua: quaHtml, vid: vidHtml, ch: chHtml, bk: bkHtml, pin: pinHtml }[tab]();
    App.render('<div class="screen"><a class="back" href="#/">← Thoát Góc phụ huynh</a><h1>🔒 Góc phụ huynh</h1>' + nav + body + '</div>');
  }

  /* ---------- Thống kê ---------- */
  function barChart(L) {
    const by = {};
    L.lichSuThi.forEach(r => { (by[r.ngay] = by[r.ngay] || []).push(r.diem); });
    const days = Object.keys(by).sort().slice(-14);
    if (!days.length) return '<p class="muted">Chưa có bài thi thử nào.</p>';
    const W = Math.max(300, days.length * 52 + 40), H = 190, base = 150, top = 20;
    let svg = '<svg class="bars" role="img" aria-label="Biểu đồ điểm thi thử theo ngày" viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:' + W + 'px">';
    [0, 5, 10].forEach(v => { const y = base - (base - top) * v / 10; svg += '<line x1="30" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" stroke="#e5e7eb"/><text x="4" y="' + (y + 4) + '">' + v + '</text>'; });
    days.forEach((d, i) => {
      const avg = by[d].reduce((a, b) => a + b, 0) / by[d].length; const h = (base - top) * avg / 10; const x = 40 + i * 52;
      svg += '<rect x="' + x + '" y="' + (base - h) + '" width="34" height="' + h + '" rx="6" fill="' + (avg >= 8 ? '#16a34a' : avg >= 5 ? '#4f46e5' : '#dc2626') + '"/>' +
        '<text x="' + (x + 17) + '" y="' + (base - h - 5) + '" text-anchor="middle" font-weight="700">' + (Math.round(avg * 10) / 10) + '</text>' +
        '<text x="' + (x + 17) + '" y="' + (base + 16) + '" text-anchor="middle">' + ddmm(d) + '</text>';
    });
    return svg + '</svg>';
  }
  function tkHtml() {
    const st = Store.get();
    if (!st.nguoiHoc.length) return '<div class="card empty">Chưa có người học nào.</div>';
    if (!P.sel || !st.nguoiHoc.some(l => l.id === P.sel)) P.sel = st.hienTai || st.nguoiHoc[0].id;
    const L = st.nguoiHoc.find(l => l.id === P.sel);
    const opts = st.nguoiHoc.map(l => '<option value="' + l.id + '"' + (l.id === P.sel ? ' selected' : '') + '>' + esc(l.avatar + ' ' + l.ten) + '</option>').join('');
    const raw = Store.allRaw();
    let rows = '', weak = null;
    CATALOG.mon.forEach(m => {
      const bs = raw.filter(b => b.mon === m.id); const done = bs.filter(b => L.tienDo[b.id] && L.tienDo[b.id].xong).length;
      const t = L.thongKe[m.id] || { dung: 0, tong: 0 }; const pc = t.tong ? Math.round(t.dung / t.tong * 100) : null;
      if (t.tong >= 5 && (weak === null || pc < weak.pc)) weak = { m: m, pc: pc, t: t };
      rows += '<tr><td>' + m.icon + ' ' + esc(m.ten) + '</td><td>' + done + '/' + bs.length + '</td><td>' + (pc === null ? '—' : t.dung + '/' + t.tong + ' (' + pc + '%)') + '</td></tr>';
    });
    const recent = L.lichSuThi.slice(-5).reverse().map(r => { const b = Store.getBai(r.baiId); return '<tr><td>' + ddmm(r.ngay) + '</td><td>' + esc(b ? b.tenBai : r.baiId) + '</td><td><b>' + r.diem + '</b>/10</td></tr>'; }).join('');
    const kc = raw.filter(b => b.canKiemTra).length;
    return '<div class="card"><label class="lb" for="ppNg">Chọn người học</label><select id="ppNg" class="input" data-on-change="ppChonNguoi">' + opts + '</select>' +
      '<p>⭐ XP hiện có: <b>' + L.xp + '</b> · Tổng XP đã kiếm: <b>' + L.tongXp + '</b> · Câu trong Sổ câu sai: <b>' + L.soCauSai.length + '</b> · Số ngày đã học: <b>' + Object.keys(L.ngayHoc).length + '</b></p></div>' +
      '<div class="card"><h3>Bài đã xong & độ chính xác từng môn</h3><table class="tb"><tr><th>Môn</th><th>Bài xong</th><th>Câu đúng</th></tr>' + rows + '</table>' +
      '<p>' + (weak ? '⚠️ <b>Môn yếu nhất: ' + weak.m.icon + ' ' + esc(weak.m.ten) + '</b> (đúng ' + weak.pc + '%). Nên ôn Sổ câu sai môn này trước.' : 'Môn yếu nhất: chưa đủ dữ liệu (cần ít nhất 5 câu đã làm mỗi môn).') + '</p></div>' +
      '<div class="card"><h3>Điểm thi thử theo ngày (trung bình)</h3>' + barChart(L) + (recent ? '<h3>5 bài thi gần nhất</h3><table class="tb">' + recent + '</table>' : '') + '</div>' +
      '<div class="card"><h3>🎁 Lịch sử đổi quà</h3>' + (L.lichSuQua.length ? '<table class="tb">' + L.lichSuQua.slice(0, 10).map(q => '<tr><td>' + ddmm(q.ngay) + '</td><td>' + esc(q.ten) + '</td><td>-' + q.xp + ' XP</td></tr>').join('') + '</table>' : '<p class="muted">Chưa đổi quà lần nào.</p>') + '</div>' +
      '<p class="note">🔍 Có ' + kc + ' bài đang đánh dấu "cần kiểm tra": giáo viên/phụ huynh nên rà lại nội dung rồi đổi <code>canKiemTra</code> thành <code>false</code> trong file dữ liệu.</p>';
  }

  /* ---------- Ngày thi ---------- */
  function thiHtml() {
    const st = Store.get(); const ky = st.phuHuynh.kyOn;
    const rows = CATALOG.mon.map(m => '<div class="formrow"><label class="lb" for="d_' + m.id + '">' + m.icon + ' ' + esc(m.ten) + '</label><input class="input" type="date" id="d_' + m.id + '" data-mon="' + m.id + '" value="' + esc(st.phuHuynh.ngayThi[m.id] || '') + '"></div>').join('');
    return '<div class="card"><h3>Ngày thi từng môn</h3><p class="muted">Mặc định là 21 ngày kể từ lần đầu mở app. Đếm ngược ở trang chủ và Lịch ôn dựa vào các ngày này.</p>' + rows +
      '<h3>Kỳ đang ôn (cho Lịch ôn)</h3><div class="row"><select id="kyLop" class="input" style="width:auto">' + CATALOG.lop.map(l => '<option value="' + l + '"' + (l === +ky.lop ? ' selected' : '') + '>Lớp ' + l + '</option>').join('') + '</select>' +
      '<select id="kyHk" class="input" style="width:auto">' + CATALOG.hocKy.map(h => '<option value="' + h + '"' + (h === +ky.hocKy ? ' selected' : '') + '>Học kỳ ' + h + '</option>').join('') + '</select></div>' +
      '<button class="btn pri block" data-act="ppLuuThi">Lưu ngày thi 💾</button></div>';
  }

  /* ---------- Quà ---------- */
  function quaHtml() {
    const qs = Store.get().phuHuynh.qua;
    return '<div class="card"><h3>Danh sách quà</h3>' + (qs.length ? qs.map(q => '<div class="formrow two" data-qid="' + q.id + '"><div><label class="lb">Tên quà</label><input class="input q-ten" value="' + esc(q.ten) + '"></div><div><label class="lb">XP cần</label><input class="input q-xp" type="number" min="1" value="' + q.xp + '"></div>' +
      '<div class="row"><button class="btn small ok" data-act="ppQuaLuu" data-arg="' + q.id + '">Lưu</button><button class="btn small bad" data-act="ppQuaXoa" data-arg="' + q.id + '">Xóa</button></div></div>').join('') : '<p class="muted">Chưa có quà nào.</p>') + '</div>' +
      '<div class="card"><h3>➕ Thêm quà mới</h3><div class="formrow two"><div><label class="lb" for="nqTen">Tên quà</label><input id="nqTen" class="input" placeholder="Ví dụ: Đi ăn kem"></div><div><label class="lb" for="nqXp">XP cần</label><input id="nqXp" class="input" type="number" min="1" placeholder="200"></div><button class="btn pri" data-act="ppQuaThem">Thêm</button></div></div>';
  }

  /* ---------- Video ---------- */
  function monOptions(sel) { return CATALOG.mon.map(m => '<option value="' + m.id + '"' + (m.id === sel ? ' selected' : '') + '>' + m.icon + ' ' + esc(m.ten) + '</option>').join(''); }
  function vidHtml() {
    if (!P.vidMon) P.vidMon = CATALOG.mon[0].id;
    const bs = Store.listBai(null, null, P.vidMon);
    const rows = bs.map(b => {
      const o = Store.get().phuHuynh.youtube[b.id] || '';
      return '<div class="card"><b>' + esc(b.tenBai) + '</b> <small>(Lớp ' + b.lop + ' · HK' + b.hocKy + ')</small>' + (b.youtube && !o ? '<br><small>Link có sẵn trong file dữ liệu: ' + esc(b.youtube) + '</small>' : '') +
        '<div class="formrow two"><input class="input" id="v_' + b.id + '" placeholder="Dán link YouTube (youtube.com/watch?v=… hoặc youtu.be/…)" value="' + esc(o) + '"><button class="btn small ok" data-act="ppVidLuu" data-arg="' + b.id + '">Lưu</button><button class="btn small" data-act="ppVidXoa" data-arg="' + b.id + '">Xóa</button></div></div>';
    }).join('');
    return '<div class="card"><label class="lb" for="vidMon">Môn</label><select id="vidMon" class="input" data-on-change="ppVidMon">' + monOptions(P.vidMon) + '</select><p class="muted">Dán link vào ô của bài rồi bấm Lưu. Bài có link sẽ hiện nút "📺 Xem video".</p></div>' + (rows || '<div class="card empty">Môn này chưa có bài.</div>');
  }

  /* ---------- Câu hỏi ---------- */
  function allBaiOptions(mon, sel) {
    return Store.listBai(null, null, mon).map(b => '<option value="' + b.id + '"' + (b.id === sel ? ' selected' : '') + '>' + esc('L' + b.lop + ' HK' + b.hocKy + ' · ' + b.tenBai) + '</option>').join('');
  }
  const KIEU = { chon: 'Trắc nghiệm: chọn 1 đáp án', dungsai: 'Trắc nghiệm: đúng/sai', traloingan: 'Trắc nghiệm: trả lời ngắn', tuluan: 'Tự luận', lythuyet: 'Thẻ lý thuyết' };
  function summary(x) { const d = x.data; return d.cauHoi || d.cauDan || d.de || d.truoc || ''; }
  function formHtml() {
    const k = P.kieu, d = P.draft || {};
    const ta = (id, lb, v, rows) => '<label class="lb" for="' + id + '">' + lb + '</label><textarea class="input" id="' + id + '" rows="' + (rows || 3) + '">' + esc(v || '') + '</textarea>';
    let f = '<label class="lb" for="chKieu">Dạng câu hỏi</label><select id="chKieu" class="input" data-on-change="ppKieu"' + (P.edit ? ' disabled' : '') + '>' + Object.keys(KIEU).map(x => '<option value="' + x + '"' + (x === k ? ' selected' : '') + '>' + KIEU[x] + '</option>').join('') + '</select>';
    if (k === 'chon') {
      f += ta('f_cauHoi', 'Câu hỏi', d.cauHoi);
      for (let i = 0; i < 4; i++) f += '<label class="lb" for="f_pa' + i + '">Phương án ' + 'ABCD'[i] + '</label><input class="input" id="f_pa' + i + '" value="' + esc((d.phuongAn || [])[i] || '') + '">';
      f += '<label class="lb" for="f_dapAn">Đáp án đúng</label><select id="f_dapAn" class="input">' + [0, 1, 2, 3].map(i => '<option value="' + i + '"' + (d.dapAn === i ? ' selected' : '') + '>' + 'ABCD'[i] + '</option>').join('') + '</select>' + ta('f_giai', 'Giải thích', d.giaiThich);
    } else if (k === 'dungsai') {
      f += ta('f_cauDan', 'Câu dẫn', d.cauDan);
      for (let i = 0; i < 4; i++) { const y = (d.y || [])[i] || {}; f += '<label class="lb" for="f_y' + i + '">Ý ' + 'abcd'[i] + '</label><div class="row"><input class="input" style="flex:1 1 220px" id="f_y' + i + '" value="' + esc(y.noiDung || '') + '"><select class="input" style="width:auto" id="f_yd' + i + '"><option value="1"' + (y.dung !== false ? ' selected' : '') + '>Đúng</option><option value="0"' + (y.dung === false ? ' selected' : '') + '>Sai</option></select></div>'; }
      f += ta('f_giai', 'Giải thích', d.giaiThich);
    } else if (k === 'traloingan') {
      f += ta('f_cauHoi', 'Câu hỏi', d.cauHoi) + ta('f_dapAnCN', 'Các đáp án chấp nhận (mỗi dòng 1 đáp án)', (d.dapAnChapNhan || []).join('\n'), 3) + ta('f_giai', 'Giải thích', d.giaiThich);
    } else if (k === 'tuluan') {
      f += ta('f_de', 'Đề bài', d.de) + ta('f_loiGiai', 'Lời giải mẫu', d.loiGiai, 5);
    } else {
      f += ta('f_truoc', 'Mặt trước (câu hỏi / khái niệm)', d.truoc) + ta('f_sau', 'Mặt sau (giải thích)', d.sau);
    }
    return f + '<div class="row"><button class="btn pri" data-act="ppChLuu">' + (P.edit ? 'Lưu thay đổi' : 'Thêm câu hỏi') + ' 💾</button>' + (P.edit ? '<button class="btn" data-act="ppChHuy">Hủy sửa</button>' : '') + '</div>';
  }
  function chHtml() {
    if (!P.chMon) P.chMon = CATALOG.mon[0].id;
    const bl = Store.listBai(null, null, P.chMon);
    if (!bl.some(b => b.id === P.chBai)) P.chBai = bl[0] ? bl[0].id : null;
    let html = '<div class="card"><label class="lb" for="chMon">Môn</label><select id="chMon" class="input" data-on-change="ppChMon">' + monOptions(P.chMon) + '</select>' +
      '<label class="lb" for="chBai">Bài</label><select id="chBai" class="input" data-on-change="ppChBai">' + allBaiOptions(P.chMon, P.chBai) + '</select></div>';
    if (!P.chBai) return html + '<div class="card empty">Môn này chưa có bài. Hãy thêm bài vào file dữ liệu trước (xem README).</div>';
    const ex = Store.get().phuHuynh.cauHoiThem.filter(x => x.baiId === P.chBai);
    html += '<div class="card"><h3>Câu hỏi đã thêm cho bài này (' + ex.length + ')</h3>' + (ex.length ? ex.map(x => '<div class="task" style="--mau:#4f46e5"><span><small>' + KIEU[x.kieu] + '</small><br>' + esc(summary(x).slice(0, 90)) + '</span><span class="row" style="margin-left:auto"><button class="btn small" data-act="ppChSua" data-arg="' + x.id + '">Sửa</button><button class="btn small bad" data-act="ppChXoa" data-arg="' + x.id + '">Xóa</button></span></div>').join('') : '<p class="muted">Chưa có. Câu hỏi thêm ở đây được gộp với câu hỏi gốc của bài (lưu trong trình duyệt này).</p>') + '</div>';
    return html + '<div class="card"><h3>' + (P.edit ? '✏️ Sửa câu hỏi' : '➕ Thêm câu hỏi') + '</h3>' + formHtml() + '</div>';
  }
  function readForm() {
    const k = P.kieu, t = id => val(id).trim();
    if (k === 'chon') {
      const pa = [0, 1, 2, 3].map(i => t('f_pa' + i));
      if (!t('f_cauHoi') || pa.some(x => !x)) return 'Hãy điền câu hỏi và đủ 4 phương án.';
      return { kieu: k, data: { loai: 'chon', cauHoi: t('f_cauHoi'), phuongAn: pa, dapAn: +val('f_dapAn'), giaiThich: t('f_giai') } };
    }
    if (k === 'dungsai') {
      const y = [0, 1, 2, 3].map(i => ({ noiDung: t('f_y' + i), dung: val('f_yd' + i) === '1' }));
      if (!t('f_cauDan') || y.some(v => !v.noiDung)) return 'Hãy điền câu dẫn và đủ 4 ý a, b, c, d.';
      return { kieu: k, data: { loai: 'dungsai', cauDan: t('f_cauDan'), y: y, giaiThich: t('f_giai') } };
    }
    if (k === 'traloingan') {
      const dap = val('f_dapAnCN').split('\n').map(s => s.trim()).filter(Boolean);
      if (!t('f_cauHoi') || !dap.length) return 'Hãy điền câu hỏi và ít nhất 1 đáp án chấp nhận.';
      return { kieu: k, data: { loai: 'traloingan', cauHoi: t('f_cauHoi'), dapAnChapNhan: dap, giaiThich: t('f_giai') } };
    }
    if (k === 'tuluan') {
      if (!t('f_de') || !t('f_loiGiai')) return 'Hãy điền đề bài và lời giải mẫu.';
      return { kieu: k, data: { de: t('f_de'), loiGiai: t('f_loiGiai') } };
    }
    if (!t('f_truoc') || !t('f_sau')) return 'Hãy điền cả mặt trước và mặt sau.';
    return { kieu: k, data: { truoc: t('f_truoc'), sau: t('f_sau') } };
  }

  /* ---------- Sao lưu ---------- */
  function bkHtml() {
    return '<div class="card"><h3>💾 Sao lưu</h3><p>Tải về 1 file <b>.json</b> chứa toàn bộ: người học, tiến độ, quà, câu hỏi thêm, link video, ngày thi, mã PIN.</p><button class="btn pri block" data-act="ppSaoLuu">Tải file sao lưu ⬇️</button></div>' +
      '<div class="card"><h3>📂 Khôi phục</h3><p>Chọn file .json đã sao lưu. App sẽ <b>hỏi xác nhận</b> trước khi ghi đè dữ liệu hiện tại.</p><input id="restoreFile" class="input" type="file" accept=".json,application/json" data-on-change="ppKhoiPhuc"></div>' +
      '<p class="note">Dữ liệu chỉ nằm trong trình duyệt của máy này. Nên sao lưu mỗi tuần, và trước khi xóa lịch sử duyệt web.</p>';
  }

  /* ---------- Đổi PIN ---------- */
  function pinHtml() {
    return '<div class="card"><h3>🔑 Đổi mã PIN</h3><label class="lb" for="pOld">PIN hiện tại</label><input id="pOld" class="input" type="password" inputmode="numeric" maxlength="8" autocomplete="off">' +
      '<label class="lb" for="pNew">PIN mới (4–8 chữ số)</label><input id="pNew" class="input" type="password" inputmode="numeric" maxlength="8" autocomplete="off">' +
      '<label class="lb" for="pNew2">Nhập lại PIN mới</label><input id="pNew2" class="input" type="password" inputmode="numeric" maxlength="8" autocomplete="off">' +
      '<button class="btn pri block" data-act="ppDoiPin">Đổi mã PIN</button></div>';
  }

  /* ---------- Hành động ---------- */
  const rerender = () => view(P.tab);
  const actions = {
    ppMo() {
      if (Store.checkPin(val('ppPin'))) { P.locked = false; App.go('pp/' + (P.want || 'tk')); }
      else { const e = document.getElementById('ppErr'); if (e) e.textContent = '❌ Sai mã PIN, thử lại nhé.'; const i = document.getElementById('ppPin'); if (i) { i.value = ''; i.classList.add('shake'); setTimeout(() => i.classList.remove('shake'), 500); } }
    },
    ppChonNguoi(el) { P.sel = el.value; rerender(); },
    ppLuuThi() {
      const st = Store.get();
      document.querySelectorAll('[data-mon]').forEach(i => { if (i.value) st.phuHuynh.ngayThi[i.dataset.mon] = i.value; });
      st.phuHuynh.kyOn = { lop: +val('kyLop'), hocKy: +val('kyHk') };
      Store.save(); App.toast('✅ Đã lưu ngày thi');
    },
    ppQuaLuu(el) {
      const row = el.closest('[data-qid]'); const ten = row.querySelector('.q-ten').value.trim(); const xp = +row.querySelector('.q-xp').value;
      if (!ten || !(xp > 0)) return App.toast('Hãy nhập tên quà và số XP lớn hơn 0');
      const q = Store.get().phuHuynh.qua.find(x => x.id === el.dataset.arg); if (q) { q.ten = ten; q.xp = Math.round(xp); Store.save(); App.toast('✅ Đã lưu quà'); }
    },
    ppQuaXoa(el) {
      App.confirm('Xóa quà này khỏi danh sách?', 'Xóa', () => { const ph = Store.get().phuHuynh; ph.qua = ph.qua.filter(x => x.id !== el.dataset.arg); Store.save(); rerender(); });
    },
    ppQuaThem() {
      const ten = val('nqTen').trim(); const xp = +val('nqXp');
      if (!ten || !(xp > 0)) return App.toast('Hãy nhập tên quà và số XP lớn hơn 0');
      Store.get().phuHuynh.qua.push({ id: Store.uid(), ten: ten, xp: Math.round(xp) }); Store.save(); rerender(); App.toast('✅ Đã thêm quà');
    },
    ppVidMon(el) { P.vidMon = el.value; rerender(); },
    ppVidLuu(el) {
      const v = val('v_' + el.dataset.arg).trim();
      if (v && !Store.ytId(v)) return App.toast('Link chưa đúng dạng YouTube. Hãy copy lại từ thanh địa chỉ.');
      Store.setYoutube(el.dataset.arg, v); App.toast(v ? '✅ Đã lưu link video' : 'Đã xóa link'); rerender();
    },
    ppVidXoa(el) { Store.setYoutube(el.dataset.arg, ''); rerender(); },
    ppChMon(el) { P.chMon = el.value; P.chBai = null; P.edit = null; P.draft = {}; rerender(); },
    ppChBai(el) { P.chBai = el.value; P.edit = null; P.draft = {}; rerender(); },
    ppKieu(el) { P.kieu = el.value; P.draft = {}; rerender(); },
    ppChLuu() {
      const r = readForm(); if (typeof r === 'string') return App.toast(r);
      if (P.edit) Store.updateCauHoi(P.edit, r.kieu, r.data); else Store.addCauHoi(P.chBai, r.kieu, r.data);
      P.edit = null; P.draft = {}; App.toast('✅ Đã lưu câu hỏi'); rerender();
    },
    ppChSua(el) {
      const x = Store.get().phuHuynh.cauHoiThem.find(y => y.id === el.dataset.arg); if (!x) return;
      P.edit = x.id; P.kieu = x.kieu; P.draft = x.data; rerender(); window.scrollTo(0, document.body.scrollHeight);
    },
    ppChHuy() { P.edit = null; P.draft = {}; rerender(); },
    ppChXoa(el) { App.confirm('Xóa câu hỏi này?', 'Xóa', () => { Store.deleteCauHoi(el.dataset.arg); rerender(); }); },
    ppSaoLuu() {
      const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'on-thi-sieu-toc-sao-luu-' + Store.dateStr(new Date()) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      App.toast('⬇️ Đã tải file sao lưu');
    },
    ppKhoiPhuc(el) {
      const f = el.files && el.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        const text = String(rd.result);
        const chk = Store.checkImport(text);
        if (!chk.ok) { App.toast('❌ ' + chk.msg, 4500); el.value = ''; return; }   // file sai: báo ngay, không hỏi ghi đè
        App.confirm('Khôi phục sẽ GHI ĐÈ toàn bộ dữ liệu hiện tại bằng file "' + f.name + '". Bạn chắc chắn chứ?', 'Ghi đè & khôi phục', () => {
          const r = Store.importJSON(text);
          if (r.ok) { P.locked = true; App.toast('✅ ' + r.msg, 3500); App.go(''); } else App.toast('❌ ' + r.msg, 4000);
        });
      };
      rd.readAsText(f); el.value = '';
    },
    ppDoiPin() {
      if (!Store.checkPin(val('pOld'))) return App.toast('PIN hiện tại chưa đúng');
      const n = val('pNew');
      if (!/^\d{4,8}$/.test(n)) return App.toast('PIN mới phải gồm 4–8 chữ số');
      if (n !== val('pNew2')) return App.toast('Hai lần nhập PIN mới chưa giống nhau');
      Store.setPin(n); App.toast('✅ Đã đổi mã PIN'); rerender();
    }
  };

  window.Parent = {
    view: view, actions: actions,
    get locked() { return P.locked; }, set locked(v) { P.locked = v; }
  };
})();
