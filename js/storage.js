/* storage.js – lưu tiến độ (localStorage), truy cập dữ liệu bài học, sao lưu / khôi phục */
(function () {
  'use strict';
  const KEY = 'otsc_v1';
  let state = null;
  let khongLuuDuoc = false;

  /* ---------- Ngày tháng (giờ địa phương) ---------- */
  const pad = n => (n < 10 ? '0' : '') + n;
  const dateStr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseDate = s => { const p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const diffDays = (a, b) => Math.round((b - a) / 864e5);
  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);

  /* ---------- Trạng thái mặc định ---------- */
  function defaults() {
    const ngayThi = {};
    ((window.CATALOG && window.CATALOG.mon) || []).forEach(m => { ngayThi[m.id] = dateStr(addDays(today(), 21)); });
    return {
      version: 1,
      nguoiHoc: [],
      hienTai: null,
      caiDat: { amThanh: true, nhac: true, nhacKieu: 'piano', nhacTo: 0.5, diaChiWeb: '' },
      phuHuynh: {
        pin: '1234',
        ngayThi: ngayThi,
        kyOn: { lop: 7, hocKy: 1 },
        qua: [
          { id: 'q1', ten: '1 buổi đá bóng cùng bố', xp: 500 },
          { id: 'q2', ten: 'Thêm 30 phút chơi game', xp: 300 },
          { id: 'q3', ten: 'Được chọn món ăn cuối tuần', xp: 400 }
        ],
        youtube: {},
        cauHoiThem: []
      }
    };
  }
  function newLearner(ten, avatar) {
    return { id: uid(), ten: ten, avatar: avatar || '🙂', xp: 0, tongXp: 0, tienDo: {}, soCauSai: [], lichSuThi: [], lichSuQua: [], ngayHoc: {}, thongKe: {} };
  }
  function normLearner(l) {
    const b = newLearner(l && l.ten || 'Bạn nhỏ', l && l.avatar);
    const o = Object.assign(b, l || {});
    ['tienDo', 'ngayHoc', 'thongKe'].forEach(k => { if (!o[k] || typeof o[k] !== 'object' || Array.isArray(o[k])) o[k] = {}; });
    ['soCauSai', 'lichSuThi', 'lichSuQua'].forEach(k => { if (!Array.isArray(o[k])) o[k] = []; });
    o.xp = +o.xp || 0; o.tongXp = +o.tongXp || o.xp;
    if (!o.id) o.id = uid();
    return o;
  }
  function normalize(o) {
    const d = defaults();
    o = (o && typeof o === 'object') ? o : {};
    const s = Object.assign({}, d, o);
    s.caiDat = Object.assign({}, d.caiDat, o.caiDat);
    const ph = o.phuHuynh || {};
    s.phuHuynh = Object.assign({}, d.phuHuynh, ph);
    s.phuHuynh.ngayThi = Object.assign({}, d.phuHuynh.ngayThi, ph.ngayThi);
    s.phuHuynh.kyOn = Object.assign({}, d.phuHuynh.kyOn, ph.kyOn);
    if (!Array.isArray(ph.qua)) s.phuHuynh.qua = d.phuHuynh.qua;
    if (!Array.isArray(ph.cauHoiThem)) s.phuHuynh.cauHoiThem = [];
    if (!ph.youtube || typeof ph.youtube !== 'object') s.phuHuynh.youtube = {};
    s.phuHuynh.pin = String(s.phuHuynh.pin || '1234');
    s.nguoiHoc = (Array.isArray(o.nguoiHoc) ? o.nguoiHoc : []).map(normLearner);
    if (!s.nguoiHoc.some(l => l.id === s.hienTai)) s.hienTai = null;
    return s;
  }

  /* ---------- Đọc / ghi ---------- */
  function load() {
    try {
      const raw = window.localStorage.getItem(KEY);
      state = normalize(raw ? JSON.parse(raw) : null);
    } catch (e) {
      state = normalize(null);
      khongLuuDuoc = true;
    }
    save();
  }
  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { khongLuuDuoc = true; }
  }

  /* ---------- Người học ---------- */
  const current = () => state.nguoiHoc.find(l => l.id === state.hienTai) || null;
  function addLearner(ten, avatar) { const l = newLearner(ten, avatar); state.nguoiHoc.push(l); state.hienTai = l.id; save(); return l; }
  function updateLearner(id, ten, avatar) { const l = state.nguoiHoc.find(x => x.id === id); if (l) { l.ten = ten; l.avatar = avatar; save(); } }
  function removeLearner(id) { state.nguoiHoc = state.nguoiHoc.filter(l => l.id !== id); if (state.hienTai === id) state.hienTai = null; save(); }
  function setCurrent(id) { state.hienTai = id; save(); }

  /* ---------- Tiến độ bài ---------- */
  function prog(baiId) {
    const L = current();
    if (!L.tienDo[baiId]) L.tienDo[baiId] = { lt: false, tn: false, tl: false, thuoc: {}, tnDung: {}, tlKq: {}, xong: false, thuongThi: {} };
    const p = L.tienDo[baiId];
    if (!p.thuoc) p.thuoc = {}; if (!p.tnDung) p.tnDung = {}; if (!p.tlKq) p.tlKq = {}; if (!p.thuongThi) p.thuongThi = {};
    return p;
  }
  function markStudied() { const L = current(); if (L) { L.ngayHoc[dateStr(today())] = true; save(); } }

  /* ---------- XP ---------- */
  function addXP(n) {
    const L = current(); const before = Math.floor(L.tongXp / 100);
    L.xp += n; L.tongXp += n; save();
    const after = Math.floor(L.tongXp / 100);
    return after > before ? after * 100 : 0;      // trả về mốc XP vừa đạt (mỗi 100 XP), hoặc 0
  }
  function redeem(quaId) {
    const L = current(); const q = state.phuHuynh.qua.find(x => x.id === quaId);
    if (!q || L.xp < q.xp) return false;
    L.xp -= q.xp; L.lichSuQua.unshift({ ngay: dateStr(today()), ten: q.ten, xp: q.xp }); save(); return true;
  }
  function recordAnswer(mon, ok) {
    const L = current(); const t = L.thongKe[mon] || (L.thongKe[mon] = { dung: 0, tong: 0 });
    t.tong++; if (ok) t.dung++; save();
  }
  function addThi(rec) { const L = current(); L.lichSuThi.push(rec); save(); }

  /* ---------- Dữ liệu bài học (gốc + câu hỏi phụ huynh thêm) ---------- */
  let idx = null;
  const rawAll = () => (window.APP_DATA || []).filter(b => b && b.id);
  function byId() { if (!idx) { idx = {}; rawAll().forEach(b => { idx[b.id] = b; }); } return idx; }
  function getBai(id) {
    const g = byId()[id]; if (!g) return null;
    const ex = state.phuHuynh.cauHoiThem.filter(x => x.baiId === id);
    const wrap = (arr, kieus) => ex.filter(x => kieus.indexOf(x.kieu) >= 0).map(x => Object.assign({}, x.data, { loai: x.kieu === 'tuluan' || x.kieu === 'lythuyet' ? undefined : x.kieu, _key: 'x' + x.id, _extra: true, _xid: x.id }));
    const b = Object.assign({}, g);
    b.lyThuyet = (g.lyThuyet || []).map((c, i) => Object.assign({}, c, { _key: 'g' + i })).concat(wrap(null, ['lythuyet']));
    b.tracNghiem = (g.tracNghiem || []).map((q, i) => Object.assign({}, q, { _key: 'g' + i })).concat(wrap(null, ['chon', 'dungsai', 'traloingan']));
    b.tuLuan = (g.tuLuan || []).map((q, i) => Object.assign({}, q, { _key: 'g' + i })).concat(wrap(null, ['tuluan']));
    return b;
  }
  const listBai = (lop, hk, mon) => rawAll().filter(b => (lop == null || +b.lop === +lop) && (hk == null || +b.hocKy === +hk) && (mon == null || b.mon === mon));
  const hasData = (lop, hk, mon) => listBai(lop, hk, mon).length > 0;

  /* ---------- Sổ câu sai ---------- */
  function addSai(baiId, key) {
    const L = current(); const e = L.soCauSai.find(x => x.baiId === baiId && x.key === key);
    if (e) e.streak = 0; else L.soCauSai.push({ baiId: baiId, key: key, streak: 0, ngay: dateStr(today()) });
    save();
  }
  function saiCorrect(baiId, key) {
    const L = current(); const e = L.soCauSai.find(x => x.baiId === baiId && x.key === key); if (!e) return null;
    e.streak++;
    if (e.streak >= 2) { L.soCauSai = L.soCauSai.filter(x => x !== e); save(); return 'out'; }
    save(); return 'stay';
  }
  function saiWrong(baiId, key) { const L = current(); const e = L.soCauSai.find(x => x.baiId === baiId && x.key === key); if (e) { e.streak = 0; save(); } }
  function saiList(mon) {
    const L = current(); const out = [];
    L.soCauSai.forEach(e => {
      const b = getBai(e.baiId); if (!b) return;
      const q = b.tracNghiem.find(x => x._key === e.key); if (!q) return;
      if (mon && b.mon !== mon) return;
      out.push({ baiId: e.baiId, key: e.key, mon: b.mon, q: q, streak: e.streak, tenBai: b.tenBai });
    });
    return out;
  }

  /* ---------- Video YouTube ---------- */
  function ytId(url) {
    url = String(url || '').trim(); if (!url) return '';
    if (/^[\w-]{11}$/.test(url)) return url;
    let m = url.match(/(?:youtube\.com|youtube-nocookie\.com)\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/)([\w-]{11})/);
    if (m) return m[1];
    m = url.match(/youtu\.be\/([\w-]{11})/);
    return m ? m[1] : '';
  }
  const embedUrl = url => { const id = ytId(url); return id ? 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0' : ''; };
  function getYoutube(baiId) {
    const o = state.phuHuynh.youtube[baiId]; if (o) return o;
    const g = byId()[baiId]; return (g && g.youtube) || '';
  }
  function setYoutube(baiId, url) { if (url) state.phuHuynh.youtube[baiId] = url; else delete state.phuHuynh.youtube[baiId]; save(); }

  /* ---------- Câu hỏi phụ huynh thêm ---------- */
  function addCauHoi(baiId, kieu, data) { const x = { id: uid(), baiId: baiId, kieu: kieu, data: data }; state.phuHuynh.cauHoiThem.push(x); save(); return x; }
  function updateCauHoi(id, kieu, data) { const x = state.phuHuynh.cauHoiThem.find(y => y.id === id); if (x) { x.kieu = kieu; x.data = data; save(); } }
  function deleteCauHoi(id) { state.phuHuynh.cauHoiThem = state.phuHuynh.cauHoiThem.filter(y => y.id !== id); save(); }

  /* ---------- Sao lưu / khôi phục ---------- */
  function exportJSON() {
    return JSON.stringify({ app: 'on-thi-sieu-toc', phienBan: 1, xuatLuc: new Date().toISOString(), duLieu: state }, null, 1);
  }
  /* Kiểm tra file sao lưu, KHÔNG ghi gì vào dữ liệu hiện tại */
  function checkImport(text) {
    let o;
    try { o = JSON.parse(text); } catch (e) { return { ok: false, msg: 'File không đọc được. Hãy chọn đúng file .json đã sao lưu.' }; }
    const d = (o && o.duLieu) ? o.duLieu : o;
    if (!d || !Array.isArray(d.nguoiHoc) || !d.phuHuynh) return { ok: false, msg: 'File này không phải bản sao lưu của app Ôn Thi Siêu Tốc.' };
    return { ok: true, d: d, soNguoi: d.nguoiHoc.length };
  }
  function importJSON(text) {
    const c = checkImport(text);
    if (!c.ok) return c;
    state = normalize(c.d); save();
    return { ok: true, msg: 'Đã khôi phục ' + state.nguoiHoc.length + ' người học.' };
  }

  /* ---------- Chuyển hồ sơ 1 người học sang máy khác ---------- */
  const PREFIX = 'OTSC1:';
  function toB64(s) {
    const b = new TextEncoder().encode(s); let bin = '';
    for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
    return btoa(bin);
  }
  function fromB64(t) {
    const bin = atob(t); const b = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(b);
  }
  function learnerJSON(id) {
    const l = state.nguoiHoc.find(x => x.id === id); if (!l) return '';
    return JSON.stringify({ app: 'on-thi-sieu-toc', loai: 'ho-so', phienBan: 1, xuatLuc: new Date().toISOString(), nguoiHoc: l });
  }
  const exportLearnerCode = id => { const j = learnerJSON(id); return j ? PREFIX + toB64(j) : ''; };
  /* Kiểm tra mã hoặc file hồ sơ, KHÔNG ghi gì vào dữ liệu hiện tại */
  function checkLearner(text) {
    let t = String(text || '').replace(/\s+/g, ''); let o;
    try {
      if (t.indexOf(PREFIX) === 0) o = JSON.parse(fromB64(t.slice(PREFIX.length)));
      else o = JSON.parse(String(text));
    } catch (e) { return { ok: false, msg: 'Mã hoặc file không đọc được. Hãy sao chép đủ cả mã (bắt đầu bằng OTSC1:) hoặc chọn đúng file hồ sơ.' }; }
    if (!o || o.app !== 'on-thi-sieu-toc' || o.loai !== 'ho-so' || !o.nguoiHoc || typeof o.nguoiHoc !== 'object') return { ok: false, msg: 'Đây không phải hồ sơ của app Ôn Thi Siêu Tốc.' };
    const l = normLearner(o.nguoiHoc);
    return { ok: true, l: l, trung: state.nguoiHoc.some(x => x.id === l.id) };
  }
  function importLearner(l) {
    const i = state.nguoiHoc.findIndex(x => x.id === l.id);
    if (i >= 0) state.nguoiHoc[i] = l; else state.nguoiHoc.push(l);
    state.hienTai = l.id; save();
  }

  load();
  window.Store = {
    get: () => state, save: save, current: current, khongLuuDuoc: () => khongLuuDuoc,
    dateStr: dateStr, parseDate: parseDate, today: today, addDays: addDays, diffDays: diffDays, uid: uid,
    addLearner: addLearner, updateLearner: updateLearner, removeLearner: removeLearner, setCurrent: setCurrent,
    prog: prog, markStudied: markStudied, addXP: addXP, redeem: redeem, recordAnswer: recordAnswer, addThi: addThi,
    getBai: getBai, listBai: listBai, hasData: hasData, allRaw: rawAll,
    addSai: addSai, saiCorrect: saiCorrect, saiWrong: saiWrong, saiList: saiList,
    ytId: ytId, embedUrl: embedUrl, getYoutube: getYoutube, setYoutube: setYoutube,
    addCauHoi: addCauHoi, updateCauHoi: updateCauHoi, deleteCauHoi: deleteCauHoi,
    exportJSON: exportJSON, importJSON: importJSON, checkImport: checkImport,
    exportLearnerCode: exportLearnerCode, exportLearnerFile: learnerJSON, checkLearner: checkLearner, importLearner: importLearner,
    checkPin: p => String(p) === state.phuHuynh.pin,
    setPin: p => { state.phuHuynh.pin = String(p); save(); }
  };
})();
