/* =====================================================================
   Công cụ tự kiểm tra dữ liệu bài học (dùng được trên trình duyệt và Node)
   - Trên trình duyệt: mở file kiem-tra.html ở thư mục gốc.
   - Trên máy có Node:  node cong-cu/chay-kiem-tra.js
   Kiểm tra: đủ trường, đáp án hợp lệ, không trùng id, đủ số lượng tối thiểu.
   ===================================================================== */
(function (root) {
  'use strict';
  const MIN = { lyThuyet: 5, chon: 6, dungsai: 2, traloingan: 2, tuLuan: 2 };
  const isStr = s => typeof s === 'string' && s.trim().length > 0;

  function kiemTra(data, catalog, opts) {
    opts = opts || {};
    const loi = [], canhBao = [], ids = {};
    const monIds = (catalog.mon || []).map(m => m.id);
    const tong = { bai: 0, the: 0, chon: 0, dungsai: 0, traloingan: 0, tuLuan: 0 };

    data.forEach((b, i) => {
      const ten = (b && b.id) || ('(bài thứ ' + (i + 1) + ')');
      const e = m => loi.push(ten + ': ' + m);
      const w = m => canhBao.push(ten + ': ' + m);
      if (!b || typeof b !== 'object') { loi.push('Mục thứ ' + (i + 1) + ' không phải là một bài học'); return; }
      tong.bai++;

      // --- Trường chung
      if (!isStr(b.id)) e('thiếu "id"');
      else if (ids[b.id]) e('TRÙNG id với bài khác'); else ids[b.id] = true;
      if (!Number.isInteger(b.lop) || b.lop < 6 || b.lop > 9) e('"lop" phải là số 6, 7, 8 hoặc 9');
      if (b.hocKy !== 1 && b.hocKy !== 2) e('"hocKy" phải là 1 hoặc 2');
      if (monIds.indexOf(b.mon) < 0) e('"mon" = "' + b.mon + '" không có trong catalog.js');
      if (!isStr(b.chuong)) e('thiếu "chuong"');
      if (!isStr(b.tenBai)) e('thiếu "tenBai"');
      if (typeof b.youtube !== 'string') e('"youtube" phải là chuỗi (để trống "" nếu chưa có)');
      if (typeof b.canKiemTra !== 'boolean') e('"canKiemTra" phải là true hoặc false');
      if (isStr(b.id) && b.lop && b.hocKy && b.mon) {
        const pre = 'l' + b.lop + '-hk' + b.hocKy + '-' + b.mon + '-';
        if (b.id.indexOf(pre) !== 0) w('id nên bắt đầu bằng "' + pre + '"');
      }

      // --- Lý thuyết
      if (!Array.isArray(b.lyThuyet)) e('"lyThuyet" phải là danh sách');
      else {
        tong.the += b.lyThuyet.length;
        if (b.lyThuyet.length < MIN.lyThuyet) e('chỉ có ' + b.lyThuyet.length + ' thẻ lý thuyết (cần ≥ ' + MIN.lyThuyet + ')');
        b.lyThuyet.forEach((c, k) => { if (!c || !isStr(c.truoc) || !isStr(c.sau)) e('thẻ lý thuyết #' + (k + 1) + ' thiếu "truoc" hoặc "sau"'); });
      }

      // --- Trắc nghiệm
      const dem = { chon: 0, dungsai: 0, traloingan: 0 }; const seen = {};
      if (!Array.isArray(b.tracNghiem)) e('"tracNghiem" phải là danh sách');
      else b.tracNghiem.forEach((q, k) => {
        const p = 'câu trắc nghiệm #' + (k + 1);
        if (!q || !dem.hasOwnProperty(q.loai)) return e(p + ': "loai" phải là chon, dungsai hoặc traloingan');
        dem[q.loai]++; tong[q.loai]++;
        const text = q.loai === 'dungsai' ? q.cauDan : q.cauHoi;
        if (!isStr(text)) e(p + ': thiếu ' + (q.loai === 'dungsai' ? '"cauDan"' : '"cauHoi"'));
        else { if (seen[text.trim()]) w(p + ': trùng nội dung với câu trước'); seen[text.trim()] = true; }
        if (!isStr(q.giaiThich)) e(p + ': thiếu "giaiThich"');
        if (q.loai === 'chon') {
          if (!Array.isArray(q.phuongAn) || q.phuongAn.length !== 4 || !q.phuongAn.every(isStr)) e(p + ': "phuongAn" phải có đúng 4 phương án không rỗng');
          else if (new Set(q.phuongAn.map(x => x.trim())).size !== 4) e(p + ': có phương án bị trùng nhau');
          if (!Number.isInteger(q.dapAn) || q.dapAn < 0 || q.dapAn > 3) e(p + ': "dapAn" phải là số 0, 1, 2 hoặc 3');
        } else if (q.loai === 'dungsai') {
          if (!Array.isArray(q.y) || q.y.length !== 4 || !q.y.every(y => y && isStr(y.noiDung) && typeof y.dung === 'boolean')) e(p + ': "y" phải có đúng 4 ý, mỗi ý có "noiDung" và "dung" (true/false)');
        } else {
          if (!Array.isArray(q.dapAnChapNhan) || !q.dapAnChapNhan.length || !q.dapAnChapNhan.every(isStr)) e(p + ': "dapAnChapNhan" phải là danh sách có ít nhất 1 đáp án');
        }
      });
      if (dem.chon < MIN.chon) e('chỉ có ' + dem.chon + ' câu chọn đáp án (cần ≥ ' + MIN.chon + ')');
      if (dem.dungsai < MIN.dungsai) e('chỉ có ' + dem.dungsai + ' câu đúng/sai (cần ≥ ' + MIN.dungsai + ')');
      if (dem.traloingan < MIN.traloingan) e('chỉ có ' + dem.traloingan + ' câu trả lời ngắn (cần ≥ ' + MIN.traloingan + ')');
      if (dem.chon + dem.dungsai + dem.traloingan < 10) e('tổng số câu trắc nghiệm < 10');

      // --- Tự luận
      if (!Array.isArray(b.tuLuan)) e('"tuLuan" phải là danh sách');
      else {
        tong.tuLuan += b.tuLuan.length;
        if (b.tuLuan.length < MIN.tuLuan) e('chỉ có ' + b.tuLuan.length + ' câu tự luận (cần ≥ ' + MIN.tuLuan + ')');
        b.tuLuan.forEach((q, k) => { if (!q || !isStr(q.de) || !isStr(q.loiGiai)) e('câu tự luận #' + (k + 1) + ' thiếu "de" hoặc "loiGiai"'); });
      }
    });
    return { loi: loi, canhBao: canhBao, tong: tong };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = kiemTra;
  else root.KiemTraDuLieu = kiemTra;
})(typeof window !== 'undefined' ? window : this);
