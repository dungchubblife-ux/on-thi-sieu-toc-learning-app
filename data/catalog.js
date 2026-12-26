/* =====================================================================
   DANH MỤC: lớp, học kỳ, môn học
   - Muốn thêm môn mới: copy 1 dòng trong "mon" và đổi id, ten, icon, mau.
   - "id" của môn phải trùng với trường "mon" trong file dữ liệu bài học.
   ===================================================================== */
window.APP_DATA = window.APP_DATA || [];

window.CATALOG = {
  lop: [6, 7, 8, 9],
  hocKy: [1, 2],
  mon: [
    { id: 'toan',           ten: 'Toán',              icon: '🧮', mau: '#dc2626' },
    { id: 'ngu-van',        ten: 'Ngữ văn',           icon: '📖', mau: '#7c3aed' },
    { id: 'tieng-anh',      ten: 'Tiếng Anh',         icon: '🔤', mau: '#0369a1' },
    { id: 'khtn',           ten: 'Khoa học tự nhiên', icon: '🔬', mau: '#15803d' },
    { id: 'lich-su-dia-li', ten: 'Lịch sử và Địa lí', icon: '🌏', mau: '#b45309' },
    { id: 'gdcd',           ten: 'GDCD',              icon: '🤝', mau: '#be185d' }
  ]
};
