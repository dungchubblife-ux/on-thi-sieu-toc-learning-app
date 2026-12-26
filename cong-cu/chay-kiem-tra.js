/* Chạy trong Node:  node cong-cu/chay-kiem-tra.js   (từ thư mục gốc của app) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const goc = path.join(__dirname, '..');
const sandbox = { window: {}, console: console }; sandbox.window = sandbox; vm.createContext(sandbox);
const chay = f => vm.runInContext(fs.readFileSync(f, 'utf8'), sandbox, { filename: f });
chay(path.join(goc, 'data', 'catalog.js'));
(function quet(d) {
  fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) quet(p); else if (e.name.endsWith('.js') && e.name !== 'catalog.js') chay(p);
  });
})(path.join(goc, 'data'));
const kq = require('./kiem-tra-du-lieu.js')(sandbox.APP_DATA, sandbox.CATALOG);
console.log('Số bài:', kq.tong.bai, '| thẻ:', kq.tong.the, '| chọn:', kq.tong.chon, '| đúng/sai:', kq.tong.dungsai, '| trả lời ngắn:', kq.tong.traloingan, '| tự luận:', kq.tong.tuLuan);
kq.canhBao.forEach(m => console.log('⚠️ ', m));
kq.loi.forEach(m => console.log('❌', m));
console.log(kq.loi.length ? '\nCó ' + kq.loi.length + ' lỗi cần sửa.' : '\n✅ Dữ liệu hợp lệ, không có lỗi.');
process.exit(kq.loi.length ? 1 : 0);
