/* TOÁN 7 – HỌC KỲ 1 – Kết nối tri thức với cuộc sống */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  id: 'l7-hk1-toan-b01', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương I. Số hữu tỉ', tenBai: 'Bài 1. Tập hợp các số hữu tỉ', youtube: 'https://www.youtube.com/watch?v=Z0T5ycB3a8c',
  lyThuyet: [
    { truoc: 'Số hữu tỉ là gì?\nKí hiệu tập hợp các số hữu tỉ?', sau: 'Số hữu tỉ là số viết được dưới dạng phân số a/b với a, b là số nguyên và b ≠ 0.\nTập hợp các số hữu tỉ kí hiệu là ℚ.\nVí dụ: 3 = 3/1; −0,5 = −1/2.' },
    { truoc: 'Quan hệ giữa ℕ, ℤ, ℚ?', sau: 'ℕ ⊂ ℤ ⊂ ℚ.\nMọi số tự nhiên, mọi số nguyên đều là số hữu tỉ (viết với mẫu số 1).' },
    { truoc: 'Biểu diễn số hữu tỉ 3/4 trên trục số như thế nào?', sau: 'Chia đoạn thẳng đơn vị (từ 0 đến 1) thành 4 phần bằng nhau, rồi lấy 3 phần từ điểm 0 về bên phải.\nĐiểm đó biểu diễn số 3/4, nằm giữa 0 và 1.' },
    { truoc: 'Số đối của một số hữu tỉ là gì?', sau: 'Số đối của a/b là −a/b. Số đối của 0 là 0.\nTrên trục số, hai số đối nhau có điểm biểu diễn nằm hai phía và cách đều gốc 0.' },
    { truoc: 'Cách so sánh hai số hữu tỉ?', sau: 'Viết hai số về cùng mẫu số dương rồi so sánh hai tử số.\nSố dương > 0 > số âm. Trên trục số, số nằm bên trái thì nhỏ hơn số nằm bên phải.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Cách viết nào sau đây KHÔNG cho ta một số hữu tỉ?', phuongAn: ['0/5', '−3/4', '5/0', '2/(−7)'], dapAn: 2, giaiThich: 'Phân số có mẫu số bằng 0 thì không có nghĩa nên 5/0 không phải số hữu tỉ.' },
    { loai: 'chon', cauHoi: 'Số đối của −4/7 là:', phuongAn: ['4/7', '−7/4', '7/4', '−4/7'], dapAn: 0, giaiThich: 'Số đối của a/b là −a/b nên số đối của −4/7 là 4/7.' },
    { loai: 'chon', cauHoi: 'So sánh −2/3 và −3/4, ta có:', phuongAn: ['−2/3 < −3/4', '−2/3 > −3/4', '−2/3 = −3/4', 'Không so sánh được'], dapAn: 1, giaiThich: 'Quy đồng mẫu 12: −2/3 = −8/12; −3/4 = −9/12. Vì −8 > −9 nên −2/3 > −3/4.' },
    { loai: 'chon', cauHoi: 'Trong các số sau, số nào là số hữu tỉ âm?', phuongAn: ['(−3)/(−5)', '4/9', '6/(−11)', '0'], dapAn: 2, giaiThich: '6/(−11) = −6/11 < 0. Còn (−3)/(−5) = 3/5 dương; 4/9 dương; 0 không âm.' },
    { loai: 'chon', cauHoi: 'Khẳng định nào sau đây đúng?', phuongAn: ['ℚ ⊂ ℤ', 'ℤ ⊂ ℚ', 'ℕ ⊄ ℚ', '0 ∉ ℚ'], dapAn: 1, giaiThich: 'Mọi số nguyên đều là số hữu tỉ nên ℤ ⊂ ℚ. Số 0 = 0/1 cũng là số hữu tỉ.' },
    { loai: 'chon', cauHoi: 'Điểm biểu diễn số hữu tỉ 3/4 trên trục số nằm ở vị trí nào?', phuongAn: ['Giữa 0 và 1', 'Giữa −1 và 0', 'Bên phải điểm 1', 'Trùng với điểm 1'], dapAn: 0, giaiThich: '3/4 dương và nhỏ hơn 1 nên nằm giữa 0 và 1.' },
    { loai: 'dungsai', cauDan: 'Xét các khẳng định về số hữu tỉ:', y: [
      { noiDung: 'Số 0 là số hữu tỉ.', dung: true },
      { noiDung: 'Số −5 không phải số hữu tỉ vì không viết được dưới dạng phân số.', dung: false },
      { noiDung: 'Hai số hữu tỉ đối nhau có điểm biểu diễn cách đều gốc O trên trục số.', dung: true },
      { noiDung: 'Mọi số hữu tỉ đều là số nguyên.', dung: false }
    ], giaiThich: 'a) Đúng: 0 = 0/1. b) Sai: −5 = −5/1. c) Đúng. d) Sai: ví dụ 1/2 là số hữu tỉ nhưng không phải số nguyên.' },
    { loai: 'dungsai', cauDan: 'Cho hai số hữu tỉ x = −3/5 và y = −2/5.', y: [
      { noiDung: 'x < y', dung: true },
      { noiDung: 'x là số hữu tỉ âm.', dung: true },
      { noiDung: 'Số đối của y là 2/5.', dung: true },
      { noiDung: 'x > 0', dung: false }
    ], giaiThich: 'Cùng mẫu 5: −3 < −2 nên x < y. x và y đều âm. Số đối của −2/5 là 2/5. x âm nên không lớn hơn 0.' },
    { loai: 'traloingan', cauHoi: 'Viết số hữu tỉ −0,6 dưới dạng phân số tối giản (nhập dạng a/b, ví dụ 2/5).', dapAnChapNhan: ['-3/5', '3/-5'], giaiThich: '−0,6 = −6/10 = −3/5 (chia cả tử và mẫu cho 2).' },
    { loai: 'traloingan', cauHoi: 'Số đối của số hữu tỉ 7/9 là gì? (nhập dạng a/b)', dapAnChapNhan: ['-7/9', '7/-9'], giaiThich: 'Số đối của 7/9 là −7/9.' }
  ],
  tuLuan: [
    { de: 'So sánh các số hữu tỉ:\na) −3/4 và −5/6\nb) 0,4 và −1/3', loiGiai: 'a) Quy đồng mẫu số chung 12:\n−3/4 = −9/12; −5/6 = −10/12.\nVì −9 > −10 nên −9/12 > −10/12, tức là −3/4 > −5/6.\nb) 0,4 > 0 (số dương), còn −1/3 < 0 (số âm).\nVậy 0,4 > −1/3.' },
    { de: 'Sắp xếp các số hữu tỉ sau theo thứ tự từ bé đến lớn:\n−1/2; 0; 3/4; −3/4; 5/4', loiGiai: 'Nhóm số âm: −3/4 và −1/2. Quy đồng mẫu 4: −1/2 = −2/4. Vì −3 < −2 nên −3/4 < −1/2.\nSố 0 lớn hơn các số âm.\nNhóm số dương: 3/4 < 5/4.\nThứ tự từ bé đến lớn: −3/4 < −1/2 < 0 < 3/4 < 5/4.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b02', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương I. Số hữu tỉ', tenBai: 'Bài 2. Các phép tính với số hữu tỉ', youtube: 'https://www.youtube.com/watch?v=LJn-_oRLUrI',
  lyThuyet: [
    { truoc: 'Cộng, trừ hai số hữu tỉ như thế nào?', sau: 'Viết hai số về dạng phân số cùng mẫu số dương, rồi cộng (trừ) các tử số, giữ nguyên mẫu số:\na/m + b/m = (a + b)/m;  a/m − b/m = (a − b)/m.' },
    { truoc: 'Nhân, chia hai số hữu tỉ như thế nào?', sau: 'Nhân: (a/b) · (c/d) = (a·c)/(b·d).\nChia (số chia khác 0): (a/b) : (c/d) = (a/b) · (d/c) = (a·d)/(b·c).' },
    { truoc: 'Các tính chất của phép cộng và phép nhân số hữu tỉ?', sau: 'Giao hoán, kết hợp, cộng với số 0 (x + 0 = x), nhân với số 1 (x · 1 = x).\nTính chất phân phối: x · (y + z) = x · y + x · z.' },
    { truoc: 'Số nghịch đảo của một số hữu tỉ khác 0?', sau: 'Số nghịch đảo của a/b (a ≠ 0, b ≠ 0) là b/a.\nTích của một số với số nghịch đảo của nó bằng 1.' },
    { truoc: 'Mẹo tính nhanh với số hữu tỉ?', sau: 'Rút gọn phân số trước khi nhân.\nNhóm các số hạng có cùng mẫu, hoặc dùng tính chất phân phối để đặt thừa số chung ra ngoài.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Tính 1/2 + 1/3 được kết quả là:', phuongAn: ['2/5', '5/6', '1/6', '2/3'], dapAn: 1, giaiThich: 'Quy đồng mẫu 6: 3/6 + 2/6 = 5/6.' },
    { loai: 'chon', cauHoi: 'Tính (−3/4) − (−1/4) được kết quả là:', phuongAn: ['−1', '−7/4', '−1/2', '1/2'], dapAn: 2, giaiThich: 'Trừ đi một số âm là cộng với số đối: −3/4 + 1/4 = −2/4 = −1/2.' },
    { loai: 'chon', cauHoi: 'Tính (−2/3) · (9/4) được kết quả là:', phuongAn: ['3/2', '−3/2', '−2/3', '−18/7'], dapAn: 1, giaiThich: 'Rút gọn: (−2 · 9)/(3 · 4) = −18/12 = −3/2.' },
    { loai: 'chon', cauHoi: 'Tính (−5/6) : (10/3) được kết quả là:', phuongAn: ['1/4', '−4', '−1/4', '−25/9'], dapAn: 2, giaiThich: '(−5/6) · (3/10) = −15/60 = −1/4.' },
    { loai: 'chon', cauHoi: 'Số nghịch đảo của −3/7 là:', phuongAn: ['3/7', '−3/7', '7/3', '−7/3'], dapAn: 3, giaiThich: 'Số nghịch đảo của −3/7 là 7/(−3) = −7/3 (tích −3/7 · −7/3 = 1).' },
    { loai: 'chon', cauHoi: 'Tính 3/5 + (−1/2) · (4/5) được kết quả là:', phuongAn: ['1/5', '7/5', '−1/5', '1/10'], dapAn: 0, giaiThich: 'Nhân trước: (−1/2) · (4/5) = −4/10 = −2/5. Rồi cộng: 3/5 − 2/5 = 1/5.' },
    { loai: 'dungsai', cauDan: 'Cho x = 2/3 và y = −1/2.', y: [
      { noiDung: 'x + y = 1/6', dung: true },
      { noiDung: 'x · y = −1/3', dung: true },
      { noiDung: 'x : y = 4/3', dung: false },
      { noiDung: 'x − y = 1/6', dung: false }
    ], giaiThich: 'x + y = 4/6 − 3/6 = 1/6. x · y = −2/6 = −1/3. x : y = (2/3) · (−2) = −4/3 (không phải 4/3). x − y = 2/3 + 1/2 = 7/6.' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu về phép tính với số hữu tỉ:', y: [
      { noiDung: 'Phép cộng số hữu tỉ có tính chất giao hoán.', dung: true },
      { noiDung: 'Phép nhân số hữu tỉ không có tính chất kết hợp.', dung: false },
      { noiDung: 'Mỗi số hữu tỉ khác 0 đều có số nghịch đảo.', dung: true },
      { noiDung: 'Số 0 có số nghịch đảo là 0.', dung: false }
    ], giaiThich: 'Phép nhân có tính chất kết hợp. Số 0 không có số nghịch đảo vì không có số nào nhân với 0 được 1.' },
    { loai: 'traloingan', cauHoi: 'Tính 5/6 − 1/3 (nhập kết quả dạng phân số tối giản a/b).', dapAnChapNhan: ['1/2'], giaiThich: '5/6 − 2/6 = 3/6 = 1/2.' },
    { loai: 'traloingan', cauHoi: 'Tính (−2/5) · (15/4) (nhập dạng a/b hoặc số thập phân).', dapAnChapNhan: ['-3/2', '-1.5'], giaiThich: '(−2 · 15)/(5 · 4) = −30/20 = −3/2 = −1,5.' }
  ],
  tuLuan: [
    { de: 'Tính:\na) 3/4 + (−5/6)\nb) (−7/12) − 1/4', loiGiai: 'a) Mẫu chung 12: 3/4 = 9/12; −5/6 = −10/12.\n9/12 + (−10/12) = −1/12.\nb) Mẫu chung 12: 1/4 = 3/12.\n(−7/12) − 3/12 = −10/12 = −5/6.' },
    { de: 'Tính hợp lý:\n(−3/7) · 5/9 + (−3/7) · 4/9', loiGiai: 'Đặt thừa số chung (−3/7) (tính chất phân phối):\n(−3/7) · (5/9 + 4/9)\n= (−3/7) · (9/9)\n= (−3/7) · 1\n= −3/7.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b03', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương I. Số hữu tỉ', tenBai: 'Bài 3. Lũy thừa với số mũ tự nhiên của một số hữu tỉ', youtube: 'https://www.youtube.com/watch?v=5t-kQs5AKHI',
  lyThuyet: [
    { truoc: 'Lũy thừa bậc n của số hữu tỉ x là gì?', sau: 'xⁿ = x · x · … · x (n thừa số x), với x ∈ ℚ, n ∈ ℕ, n > 1.\nx gọi là cơ số, n gọi là số mũ.\nQuy ước: x¹ = x; x⁰ = 1 (x ≠ 0).' },
    { truoc: 'Lũy thừa của một thương (phân số)?', sau: '(a/b)ⁿ = aⁿ/bⁿ  (b ≠ 0).\nVí dụ: (2/3)³ = 8/27.' },
    { truoc: 'Tích và thương hai lũy thừa cùng cơ số?', sau: 'xᵐ · xⁿ = xᵐ⁺ⁿ.\nxᵐ : xⁿ = xᵐ⁻ⁿ  (x ≠ 0, m ≥ n).\nGiữ nguyên cơ số, cộng (trừ) số mũ.' },
    { truoc: 'Lũy thừa của một lũy thừa?', sau: '(xᵐ)ⁿ = xᵐ·ⁿ.\nGiữ nguyên cơ số, nhân hai số mũ. Ví dụ: (2³)² = 2⁶.' },
    { truoc: 'Dấu của lũy thừa của số âm?', sau: 'Số âm mũ chẵn → kết quả dương: (−2)⁴ = 16.\nSố âm mũ lẻ → kết quả âm: (−2)³ = −8.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Giá trị của (−3)² là:', phuongAn: ['−9', '9', '−6', '6'], dapAn: 1, giaiThich: '(−3)² = (−3) · (−3) = 9.' },
    { loai: 'chon', cauHoi: 'Giá trị của (−2)³ là:', phuongAn: ['8', '−6', '−8', '6'], dapAn: 2, giaiThich: '(−2)³ = (−2)·(−2)·(−2) = 4 · (−2) = −8.' },
    { loai: 'chon', cauHoi: 'Kết quả của 2³ · 2⁴ viết dưới dạng một lũy thừa là:', phuongAn: ['2⁷', '2¹²', '4⁷', '2¹'], dapAn: 0, giaiThich: 'Cùng cơ số thì cộng số mũ: 2³ · 2⁴ = 2³⁺⁴ = 2⁷.' },
    { loai: 'chon', cauHoi: 'Kết quả của 3⁵ : 3² viết dưới dạng một lũy thừa là:', phuongAn: ['3⁷', '3³', '1³', '3¹⁰'], dapAn: 1, giaiThich: 'Cùng cơ số thì trừ số mũ: 3⁵ : 3² = 3⁵⁻² = 3³.' },
    { loai: 'chon', cauHoi: 'Giá trị của (2/3)² là:', phuongAn: ['4/3', '2/9', '4/9', '4/6'], dapAn: 2, giaiThich: '(2/3)² = 2²/3² = 4/9.' },
    { loai: 'chon', cauHoi: 'Kết quả của (5²)³ là:', phuongAn: ['5⁵', '5⁸', '5⁶', '25⁵'], dapAn: 2, giaiThich: 'Lũy thừa của lũy thừa thì nhân số mũ: (5²)³ = 5⁶.' },
    { loai: 'dungsai', cauDan: 'Xét các đẳng thức sau:', y: [
      { noiDung: '(−1)⁵ = −1', dung: true },
      { noiDung: '(−1)⁶ = −1', dung: false },
      { noiDung: 'x⁰ = 1 với mọi số hữu tỉ x khác 0', dung: true },
      { noiDung: '(1/2)³ = 3/2', dung: false }
    ], giaiThich: '(−1) mũ lẻ = −1, mũ chẵn = 1. (1/2)³ = 1³/2³ = 1/8, không phải 3/2.' },
    { loai: 'dungsai', cauDan: 'Cho x = −2/3.', y: [
      { noiDung: 'x² = 4/9', dung: true },
      { noiDung: 'x³ = −8/27', dung: true },
      { noiDung: 'x² là một số âm', dung: false },
      { noiDung: 'x³ > 0', dung: false }
    ], giaiThich: 'x² = (−2)²/3² = 4/9 > 0. x³ = (−2)³/3³ = −8/27 < 0 (số âm mũ lẻ).' },
    { loai: 'traloingan', cauHoi: 'Tính (−2)⁴ (nhập một số).', dapAnChapNhan: ['16'], giaiThich: '(−2)⁴ = 16 vì số âm mũ chẵn cho kết quả dương.' },
    { loai: 'traloingan', cauHoi: 'Tìm số tự nhiên n, biết 3ⁿ = 81 (nhập số n).', dapAnChapNhan: ['4'], giaiThich: '81 = 3 · 3 · 3 · 3 = 3⁴ nên n = 4.' }
  ],
  tuLuan: [
    { de: 'Tính:\na) (−1/2)³\nb) (2/3)² · (3/2)²', loiGiai: 'a) (−1/2)³ = (−1)³/2³ = −1/8.\nb) (2/3)² · (3/2)² = (2/3 · 3/2)² = 1² = 1.\n(hoặc 4/9 · 9/4 = 1)' },
    { de: 'Viết kết quả dưới dạng một lũy thừa:\na) 5⁶ · 5⁴\nb) 7⁸ : 7³\nc) (3²)⁵', loiGiai: 'a) 5⁶ · 5⁴ = 5⁶⁺⁴ = 5¹⁰.\nb) 7⁸ : 7³ = 7⁸⁻³ = 7⁵.\nc) (3²)⁵ = 3²·⁵ = 3¹⁰.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b04', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương I. Số hữu tỉ', tenBai: 'Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế', youtube: 'https://www.youtube.com/watch?v=ljQjqmHOyig',
  lyThuyet: [
    { truoc: 'Thứ tự thực hiện các phép tính?', sau: 'Biểu thức không có ngoặc: lũy thừa → nhân, chia → cộng, trừ.\nBiểu thức có ngoặc: trong ngoặc tròn ( ) trước, rồi ngoặc vuông [ ], cuối cùng ngoặc nhọn { }.' },
    { truoc: 'Quy tắc dấu ngoặc?', sau: 'Bỏ ngoặc có dấu "+" đằng trước: giữ nguyên dấu các số hạng trong ngoặc.\nBỏ ngoặc có dấu "−" đằng trước: đổi dấu tất cả các số hạng trong ngoặc.\nVí dụ: 5 − (3 − 2) = 5 − 3 + 2.' },
    { truoc: 'Tính chất của đẳng thức?', sau: 'Nếu a = b thì a + c = b + c.\nNếu a = b thì a · c = b · c.\nNếu a = b thì b = a.' },
    { truoc: 'Quy tắc chuyển vế?', sau: 'Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải đổi dấu số hạng đó (+ thành −, − thành +).\nx + a = b ⟹ x = b − a.' },
    { truoc: 'Cách tìm x trong x − a = b?', sau: 'Chuyển vế: x = b + a.\nVí dụ: x − 2/3 = 1/3 ⟹ x = 1/3 + 2/3 = 1.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Giá trị của 2 + 3 · 4 là:', phuongAn: ['20', '14', '24', '9'], dapAn: 1, giaiThich: 'Nhân trước, cộng sau: 3 · 4 = 12; 2 + 12 = 14.' },
    { loai: 'chon', cauHoi: 'Giá trị của 18 : 3 · 2 là:', phuongAn: ['12', '3', '9', '1'], dapAn: 0, giaiThich: 'Nhân, chia cùng cấp thì làm từ trái sang phải: 18 : 3 = 6; 6 · 2 = 12.' },
    { loai: 'chon', cauHoi: 'Giá trị của 5 − (3 − 2 + 1) là:', phuongAn: ['1', '5', '7', '3'], dapAn: 3, giaiThich: 'Trong ngoặc: 3 − 2 + 1 = 2. Vậy 5 − 2 = 3.' },
    { loai: 'chon', cauHoi: 'Tìm x, biết x + 1/2 = 3/4.', phuongAn: ['5/4', '1/4', '−1/4', '1/2'], dapAn: 1, giaiThich: 'Chuyển vế: x = 3/4 − 1/2 = 3/4 − 2/4 = 1/4.' },
    { loai: 'chon', cauHoi: 'Tìm x, biết x − 2/3 = 1/3.', phuongAn: ['−1/3', '1/3', '1', '0'], dapAn: 2, giaiThich: 'Chuyển vế: x = 1/3 + 2/3 = 3/3 = 1.' },
    { loai: 'chon', cauHoi: 'Giá trị của 2 · (1 + 3)² là:', phuongAn: ['32', '64', '16', '28'], dapAn: 0, giaiThich: 'Trong ngoặc: 1 + 3 = 4. Lũy thừa: 4² = 16. Nhân: 2 · 16 = 32.' },
    { loai: 'dungsai', cauDan: 'Xét các cách bỏ dấu ngoặc:', y: [
      { noiDung: '−(a − b) = −a + b', dung: true },
      { noiDung: 'a − (b + c) = a − b + c', dung: false },
      { noiDung: 'a + (b − c) = a + b − c', dung: true },
      { noiDung: '−(−a + b) = a − b', dung: true }
    ], giaiThich: 'a − (b + c) = a − b − c (đổi dấu cả b và c). Các ý còn lại đúng theo quy tắc dấu ngoặc.' },
    { loai: 'dungsai', cauDan: 'Cho đẳng thức x − 1/4 = 3/4.', y: [
      { noiDung: 'x = 1', dung: true },
      { noiDung: 'x = 1/2', dung: false },
      { noiDung: 'Theo quy tắc chuyển vế: x = 3/4 + 1/4', dung: true },
      { noiDung: 'Theo quy tắc chuyển vế: x = 3/4 − 1/4', dung: false }
    ], giaiThich: 'Chuyển −1/4 sang vế phải thì đổi dấu thành +1/4: x = 3/4 + 1/4 = 1.' },
    { loai: 'traloingan', cauHoi: 'Tìm x, biết x + 2/5 = 1 (nhập dạng a/b).', dapAnChapNhan: ['3/5'], giaiThich: 'x = 1 − 2/5 = 5/5 − 2/5 = 3/5.' },
    { loai: 'traloingan', cauHoi: 'Tính 3 + 2 · 5 − 4 (nhập một số).', dapAnChapNhan: ['9'], giaiThich: 'Nhân trước: 2 · 5 = 10. Rồi 3 + 10 − 4 = 9.' }
  ],
  tuLuan: [
    { de: 'Tính giá trị biểu thức:\n1/2 + 3/4 · (2/3 − 1/6)', loiGiai: 'Bước 1 (trong ngoặc): 2/3 − 1/6 = 4/6 − 1/6 = 3/6 = 1/2.\nBước 2 (nhân): 3/4 · 1/2 = 3/8.\nBước 3 (cộng): 1/2 + 3/8 = 4/8 + 3/8 = 7/8.' },
    { de: 'Tìm x, biết:\na) x − 3/5 = 1/10\nb) 2/3 − x = 1/4', loiGiai: 'a) x = 1/10 + 3/5 = 1/10 + 6/10 = 7/10.\nb) 2/3 − x = 1/4 ⟹ x = 2/3 − 1/4 = 8/12 − 3/12 = 5/12.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b05', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương II. Số thực', tenBai: 'Bài 5. Làm quen với số thập phân vô hạn tuần hoàn', youtube: 'https://www.youtube.com/watch?v=NAXmzN9NlRI',
  lyThuyet: [
    { truoc: 'Viết phân số thành số thập phân bằng cách nào?', sau: 'Chia tử số cho mẫu số.\nKết quả có thể là số thập phân hữu hạn (1/4 = 0,25) hoặc số thập phân vô hạn tuần hoàn (1/3 = 0,333… = 0,(3)).' },
    { truoc: 'Số thập phân vô hạn tuần hoàn là gì?', sau: 'Là số thập phân mà phần thập phân có một nhóm chữ số lặp đi lặp lại mãi. Nhóm đó gọi là chu kì.\nKí hiệu: 0,(3); 1,2(45) (đặt chu kì trong ngoặc).' },
    { truoc: 'Khi nào phân số viết được thành số thập phân hữu hạn?', sau: 'Phân số tối giản, mẫu dương, mẫu chỉ có ước nguyên tố là 2 và 5 → thập phân hữu hạn. Ví dụ 3/20 (20 = 2² · 5).\nMẫu có ước nguyên tố khác 2 và 5 → thập phân vô hạn tuần hoàn. Ví dụ 5/6 (6 = 2 · 3).' },
    { truoc: 'Mối liên hệ giữa số hữu tỉ và số thập phân?', sau: 'Mỗi số hữu tỉ đều viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn, và ngược lại.' },
    { truoc: 'Cách đọc chu kì của số thập phân vô hạn tuần hoàn?', sau: 'Chu kì là nhóm chữ số lặp lại. Ví dụ: 0,(12) = 0,121212… có chu kì là 12.\n1/7 = 0,(142857) có chu kì gồm 6 chữ số.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Phân số 1/3 viết dưới dạng số thập phân là:', phuongAn: ['0,3', '0,(3)', '0,33', '0,(03)'], dapAn: 1, giaiThich: '1 : 3 = 0,333… nên 1/3 = 0,(3).' },
    { loai: 'chon', cauHoi: 'Phân số nào sau đây viết được dưới dạng số thập phân hữu hạn?', phuongAn: ['7/20', '1/3', '5/6', '2/7'], dapAn: 0, giaiThich: '20 = 2² · 5 chỉ có ước nguyên tố 2 và 5 nên 7/20 = 0,35 là số thập phân hữu hạn.' },
    { loai: 'chon', cauHoi: 'Chu kì của số thập phân 0,2(15) là:', phuongAn: ['2', '21', '15', '5'], dapAn: 2, giaiThich: '0,2(15) = 0,2151515… Nhóm chữ số lặp lại là 15.' },
    { loai: 'chon', cauHoi: 'Phân số 5/6 viết dưới dạng số thập phân là:', phuongAn: ['0,(83)', '0,8(3)', '0,83', '0,(8)3'], dapAn: 1, giaiThich: '5 : 6 = 0,8333… Chữ số 8 không lặp, chữ số 3 lặp: 0,8(3).' },
    { loai: 'chon', cauHoi: 'Phân số 3/8 viết dưới dạng số thập phân là:', phuongAn: ['0,(375)', '0,38', '0,375', '0,3(75)'], dapAn: 2, giaiThich: '3 : 8 = 0,375 (chia hết) nên là số thập phân hữu hạn.' },
    { loai: 'chon', cauHoi: 'Phân số nào sau đây viết được dưới dạng số thập phân vô hạn tuần hoàn?', phuongAn: ['1/8', '4/25', '11/30', '13/50'], dapAn: 2, giaiThich: '30 = 2 · 3 · 5 có ước nguyên tố 3 (khác 2 và 5). Các mẫu 8, 25, 50 chỉ có ước 2 và 5.' },
    { loai: 'dungsai', cauDan: 'Xét các phân số 2/5; 7/12; 9/20; 1/9.', y: [
      { noiDung: '2/5 = 0,4', dung: true },
      { noiDung: '7/12 là số thập phân hữu hạn', dung: false },
      { noiDung: '9/20 = 0,45', dung: true },
      { noiDung: '1/9 = 0,(1)', dung: true }
    ], giaiThich: '12 = 2² · 3 có ước 3 nên 7/12 là số thập phân vô hạn tuần hoàn (0,58(3)). 1 : 9 = 0,111… = 0,(1).' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu:', y: [
      { noiDung: '0,(3) là số thập phân vô hạn tuần hoàn.', dung: true },
      { noiDung: 'Mỗi số hữu tỉ đều viết được thành số thập phân hữu hạn hoặc vô hạn tuần hoàn.', dung: true },
      { noiDung: '0,25 là số thập phân vô hạn tuần hoàn.', dung: false },
      { noiDung: '1/3 = 0,3', dung: false }
    ], giaiThich: '0,25 là số thập phân hữu hạn. 1/3 = 0,333… chứ không phải đúng 0,3.' },
    { loai: 'traloingan', cauHoi: 'Viết phân số 7/20 dưới dạng số thập phân (nhập kết quả).', dapAnChapNhan: ['0,35', '0.35'], giaiThich: '7 : 20 = 0,35.' },
    { loai: 'traloingan', cauHoi: 'Chu kì của số thập phân 0,(27) gồm bao nhiêu chữ số? (nhập một số)', dapAnChapNhan: ['2'], giaiThich: 'Chu kì là 27, gồm 2 chữ số.' }
  ],
  tuLuan: [
    { de: 'Viết các phân số sau thành số thập phân, cho biết đó là số thập phân hữu hạn hay vô hạn tuần hoàn:\na) 3/8\nb) 5/11\nc) 7/15', loiGiai: 'a) 3 : 8 = 0,375 → số thập phân hữu hạn.\nb) 5 : 11 = 0,454545… = 0,(45) → vô hạn tuần hoàn, chu kì 45.\nc) 7 : 15 = 0,4666… = 0,4(6) → vô hạn tuần hoàn, chu kì 6.' },
    { de: 'Không thực hiện phép chia, hãy cho biết phân số nào viết được dưới dạng số thập phân hữu hạn:\n7/25;  5/12;  11/40', loiGiai: 'Các phân số đều tối giản. Xét mẫu số:\n• 25 = 5² chỉ có ước nguyên tố 5 → 7/25 là thập phân hữu hạn.\n• 12 = 2² · 3 có ước 3 → 5/12 là vô hạn tuần hoàn.\n• 40 = 2³ · 5 chỉ có ước 2 và 5 → 11/40 là thập phân hữu hạn.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b06', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương II. Số thực', tenBai: 'Bài 6. Số vô tỉ. Căn bậc hai số học', youtube: 'https://www.youtube.com/watch?v=gpJx7-vLRhM',
  lyThuyet: [
    { truoc: 'Số vô tỉ là gì?', sau: 'Là số thập phân vô hạn không tuần hoàn.\nVí dụ: √2 = 1,41421356…; π = 3,14159…' },
    { truoc: 'Căn bậc hai số học của số a ≥ 0?', sau: 'Là số x ≥ 0 sao cho x² = a. Kí hiệu √a.\nVí dụ: √9 = 3 (vì 3 ≥ 0 và 3² = 9).' },
    { truoc: 'Một số có mấy căn bậc hai?', sau: 'Số dương a có hai căn bậc hai là √a và −√a.\nSố 0 chỉ có một căn bậc hai là 0.\nSố âm không có căn bậc hai.' },
    { truoc: 'Số chính phương là gì? Kể vài số.', sau: 'Số chính phương là bình phương của một số tự nhiên: 0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, …\nCăn bậc hai số học của chúng là số tự nhiên.' },
    { truoc: 'Khi nào √a là số vô tỉ?', sau: 'Khi a là số nguyên dương không phải số chính phương, ví dụ √2, √3, √5, √7.\nCó thể dùng máy tính cầm tay để tính giá trị gần đúng.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Giá trị của √49 là:', phuongAn: ['−7', '7', '24,5', '±7'], dapAn: 1, giaiThich: 'Căn bậc hai số học là số không âm: √49 = 7.' },
    { loai: 'chon', cauHoi: 'Số nào sau đây là số vô tỉ?', phuongAn: ['√2', '0,25', '1/3', '0,(3)'], dapAn: 0, giaiThich: '√2 = 1,41421356… là số thập phân vô hạn không tuần hoàn. Các số còn lại là số hữu tỉ.' },
    { loai: 'chon', cauHoi: 'Căn bậc hai số học của 81 là:', phuongAn: ['−9', '±9', '40,5', '9'], dapAn: 3, giaiThich: '9 ≥ 0 và 9² = 81 nên căn bậc hai số học của 81 là 9.' },
    { loai: 'chon', cauHoi: 'Số 25 có bao nhiêu căn bậc hai?', phuongAn: ['0', '1', '2', '4'], dapAn: 2, giaiThich: 'Số dương có hai căn bậc hai đối nhau: 5 và −5.' },
    { loai: 'chon', cauHoi: 'Số nào sau đây KHÔNG có căn bậc hai?', phuongAn: ['0', '−4', '4', '1/4'], dapAn: 1, giaiThich: 'Số âm không có căn bậc hai vì bình phương của mọi số đều không âm.' },
    { loai: 'chon', cauHoi: 'Giá trị của √(4/9) là:', phuongAn: ['2/3', '4/3', '−2/3', '16/81'], dapAn: 0, giaiThich: '(2/3)² = 4/9 và 2/3 ≥ 0 nên √(4/9) = 2/3.' },
    { loai: 'dungsai', cauDan: 'Xét các khẳng định:', y: [
      { noiDung: '√16 = 4', dung: true },
      { noiDung: '√16 = ±4', dung: false },
      { noiDung: 'Số 9 có hai căn bậc hai là 3 và −3.', dung: true },
      { noiDung: '√(−9) = −3', dung: false }
    ], giaiThich: 'Căn bậc hai số học chỉ lấy giá trị không âm nên √16 = 4. Số âm không có căn bậc hai nên √(−9) không có nghĩa.' },
    { loai: 'dungsai', cauDan: 'Xét các khẳng định về số vô tỉ:', y: [
      { noiDung: 'π là số vô tỉ.', dung: true },
      { noiDung: '0,(7) là số vô tỉ.', dung: false },
      { noiDung: 'Số vô tỉ là số thập phân vô hạn không tuần hoàn.', dung: true },
      { noiDung: '√9 là số vô tỉ.', dung: false }
    ], giaiThich: '0,(7) là thập phân vô hạn tuần hoàn nên là số hữu tỉ. √9 = 3 là số hữu tỉ.' },
    { loai: 'traloingan', cauHoi: 'Tính √144 (nhập một số).', dapAnChapNhan: ['12'], giaiThich: '12² = 144 và 12 ≥ 0 nên √144 = 12.' },
    { loai: 'traloingan', cauHoi: 'Tìm số dương x, biết x² = 64 (nhập số x).', dapAnChapNhan: ['8'], giaiThich: 'x = √64 = 8.' }
  ],
  tuLuan: [
    { de: 'Tính:\na) √81 + √16\nb) √(25/36) − √1', loiGiai: 'a) √81 = 9; √16 = 4 nên √81 + √16 = 9 + 4 = 13.\nb) √(25/36) = 5/6; √1 = 1 nên 5/6 − 1 = −1/6.' },
    { de: 'Một mảnh vườn hình vuông có diện tích 169 m². Tính độ dài cạnh và chu vi mảnh vườn.', loiGiai: 'Gọi a (m) là độ dài cạnh, a > 0, a² = 169.\nSuy ra a = √169 = 13 (m).\nChu vi: 4 · 13 = 52 (m).\nĐáp số: cạnh 13 m; chu vi 52 m.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b07', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương II. Số thực', tenBai: 'Bài 7. Tập hợp các số thực', youtube: 'https://www.youtube.com/watch?v=7cWyaHVZYOg',
  lyThuyet: [
    { truoc: 'Số thực là gì?', sau: 'Số hữu tỉ và số vô tỉ gọi chung là số thực. Tập hợp các số thực kí hiệu là ℝ.\nℚ ⊂ ℝ và tập các số vô tỉ cũng là tập con của ℝ.' },
    { truoc: 'Quan hệ giữa các tập số?', sau: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.\nMọi số tự nhiên, số nguyên, số hữu tỉ đều là số thực.' },
    { truoc: 'Trục số thực?', sau: 'Mỗi số thực được biểu diễn bởi một điểm trên trục số; ngược lại mỗi điểm trên trục số biểu diễn một số thực.' },
    { truoc: 'So sánh hai số thực thế nào?', sau: 'Viết hai số dưới dạng số thập phân rồi so sánh như số hữu tỉ.\nVí dụ: √2 = 1,414… < 1,5 nên √2 < 1,5.' },
    { truoc: 'Giá trị tuyệt đối của số thực x?', sau: '|x| = x nếu x ≥ 0;  |x| = −x nếu x < 0.\nLuôn có |x| ≥ 0. Ví dụ: |−3| = 3; |2,5| = 2,5.\nNếu |x| = a (a > 0) thì x = a hoặc x = −a.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Khẳng định nào sau đây đúng?', phuongAn: ['ℝ ⊂ ℚ', 'ℚ ⊂ ℝ', 'ℤ ⊄ ℝ', 'ℕ ⊄ ℚ'], dapAn: 1, giaiThich: 'Mọi số hữu tỉ đều là số thực nên ℚ ⊂ ℝ.' },
    { loai: 'chon', cauHoi: 'So sánh √2 và 1,5, ta có:', phuongAn: ['√2 > 1,5', '√2 = 1,5', '√2 < 1,5', 'Không so sánh được'], dapAn: 2, giaiThich: '√2 = 1,414… < 1,5 (hoặc: 1,5² = 2,25 > 2).' },
    { loai: 'chon', cauHoi: 'Giá trị của |−7| là:', phuongAn: ['7', '−7', '0', '±7'], dapAn: 0, giaiThich: 'Giá trị tuyệt đối của số âm là số đối của nó: |−7| = 7.' },
    { loai: 'chon', cauHoi: 'Trong các số −2; 0; 1/3; √5; π, có bao nhiêu số vô tỉ?', phuongAn: ['1', '3', '2', '4'], dapAn: 2, giaiThich: 'Chỉ √5 và π là số vô tỉ. Các số còn lại là số hữu tỉ.' },
    { loai: 'chon', cauHoi: 'Nếu |x| = 5 thì x bằng:', phuongAn: ['5 hoặc −5', '5', '−5', '0'], dapAn: 0, giaiThich: 'Có hai số có giá trị tuyệt đối bằng 5 là 5 và −5.' },
    { loai: 'chon', cauHoi: 'Số lớn nhất trong các số −1; 0,5; 1,3; √2 là:', phuongAn: ['−1', '0,5', '1,3', '√2'], dapAn: 3, giaiThich: '√2 = 1,414… lớn hơn 1,3; 0,5 và −1.' },
    { loai: 'dungsai', cauDan: 'Xét các khẳng định:', y: [
      { noiDung: 'Mọi số hữu tỉ đều là số thực.', dung: true },
      { noiDung: 'Mọi số thực đều là số hữu tỉ.', dung: false },
      { noiDung: 'Số 0 là số thực.', dung: true },
      { noiDung: 'Tập hợp các số vô tỉ là tập con của ℚ.', dung: false }
    ], giaiThich: 'Số vô tỉ không phải số hữu tỉ nên không thuộc ℚ. Ví dụ √2 là số thực nhưng không là số hữu tỉ.' },
    { loai: 'dungsai', cauDan: 'Xét các khẳng định về giá trị tuyệt đối:', y: [
      { noiDung: '|−4| = 4', dung: true },
      { noiDung: '|4| = −4', dung: false },
      { noiDung: '|x| ≥ 0 với mọi số thực x', dung: true },
      { noiDung: '|−2,5| = −2,5', dung: false }
    ], giaiThich: 'Giá trị tuyệt đối không bao giờ âm: |4| = 4; |−2,5| = 2,5.' },
    { loai: 'traloingan', cauHoi: 'Tính |−12| (nhập một số).', dapAnChapNhan: ['12'], giaiThich: '|−12| = 12.' },
    { loai: 'traloingan', cauHoi: 'Tìm x, biết |x| = 3 và x < 0 (nhập số x).', dapAnChapNhan: ['-3'], giaiThich: '|x| = 3 nên x = 3 hoặc x = −3. Vì x < 0 nên x = −3.' }
  ],
  tuLuan: [
    { de: 'So sánh:\na) √7 và 2,6\nb) −√3 và −1,7', loiGiai: 'a) 2,6² = 6,76 < 7 nên 2,6 < √7 (hai số dương, bình phương lớn hơn thì số lớn hơn).\nb) 1,7² = 2,89 < 3 nên 1,7 < √3.\nSuy ra −1,7 > −√3, tức là −√3 < −1,7.' },
    { de: 'Tìm x, biết:\na) |x| = 2/5\nb) |x − 1| = 3', loiGiai: 'a) |x| = 2/5 nên x = 2/5 hoặc x = −2/5.\nb) |x − 1| = 3 nên x − 1 = 3 hoặc x − 1 = −3.\n• x − 1 = 3 ⟹ x = 4.\n• x − 1 = −3 ⟹ x = −2.\nVậy x = 4 hoặc x = −2.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b08', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương III. Góc và đường thẳng song song', tenBai: 'Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc', youtube: 'https://www.youtube.com/watch?v=GlFQewnh41w',
  lyThuyet: [
    { truoc: 'Hai góc kề bù là gì?', sau: 'Hai góc có chung đỉnh, chung một cạnh, hai cạnh còn lại là hai tia đối nhau.\nTổng số đo hai góc kề bù bằng 180°.' },
    { truoc: 'Hai góc đối đỉnh là gì? Tính chất?', sau: 'Hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia.\nHai góc đối đỉnh thì bằng nhau.' },
    { truoc: 'Hai đường thẳng cắt nhau tạo ra những góc nào?', sau: 'Tạo ra 4 góc, gồm 2 cặp góc đối đỉnh (bằng nhau) và các cặp góc kề bù.\nNếu một góc bằng 90° thì cả 4 góc đều vuông: hai đường thẳng vuông góc.' },
    { truoc: 'Tia phân giác của một góc?', sau: 'Là tia nằm giữa hai cạnh của góc và tạo với hai cạnh hai góc bằng nhau.\nOz là phân giác của góc xOy thì xOz = zOy = xOy/2.' },
    { truoc: 'Cách vẽ tia phân giác bằng thước đo góc?', sau: 'Đo góc xOy (ví dụ 80°), tính nửa số đo (40°).\nVẽ tia Oz nằm trong góc sao cho xOz = 40°. Khi đó Oz là tia phân giác.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Hai góc kề bù có tổng số đo bằng:', phuongAn: ['90°', '180°', '360°', '100°'], dapAn: 1, giaiThich: 'Hai góc kề bù ghép lại thành một góc bẹt nên tổng là 180°.' },
    { loai: 'chon', cauHoi: 'Hai góc đối đỉnh thì:', phuongAn: ['bù nhau', 'phụ nhau', 'bằng nhau', 'kề nhau'], dapAn: 2, giaiThich: 'Tính chất: hai góc đối đỉnh thì bằng nhau.' },
    { loai: 'chon', cauHoi: 'Cho góc xOy = 70°, Oz là tia phân giác của góc đó. Số đo góc xOz là:', phuongAn: ['140°', '35°', '70°', '110°'], dapAn: 1, giaiThich: 'xOz = xOy : 2 = 70° : 2 = 35°.' },
    { loai: 'chon', cauHoi: 'Hai góc kề bù, một góc bằng 65°. Góc kia bằng:', phuongAn: ['115°', '25°', '65°', '295°'], dapAn: 0, giaiThich: '180° − 65° = 115°.' },
    { loai: 'chon', cauHoi: 'Hai đường thẳng cắt nhau tạo ra một góc 50°. Góc đối đỉnh với nó có số đo là:', phuongAn: ['130°', '40°', '50°', '310°'], dapAn: 2, giaiThich: 'Hai góc đối đỉnh bằng nhau nên góc đối đỉnh cũng là 50°.' },
    { loai: 'chon', cauHoi: 'Góc kề bù với góc 120° có số đo là:', phuongAn: ['60°', '240°', '30°', '180°'], dapAn: 0, giaiThich: '180° − 120° = 60°.' },
    { loai: 'dungsai', cauDan: 'Hai đường thẳng xx′ và yy′ cắt nhau tại O, biết góc xOy = 40°.', y: [
      { noiDung: 'x′Oy′ = 40°', dung: true },
      { noiDung: 'xOy′ = 140°', dung: true },
      { noiDung: 'x′Oy = 40°', dung: false },
      { noiDung: 'xOy và yOx′ là hai góc kề bù', dung: true }
    ], giaiThich: 'x′Oy′ đối đỉnh với xOy nên = 40°. xOy′ và x′Oy đều kề bù với xOy nên = 180° − 40° = 140° (không phải 40°).' },
    { loai: 'dungsai', cauDan: 'Xét các khẳng định:', y: [
      { noiDung: 'Hai góc đối đỉnh thì bằng nhau.', dung: true },
      { noiDung: 'Hai góc bằng nhau thì đối đỉnh.', dung: false },
      { noiDung: 'Tia phân giác của một góc chia góc đó thành hai góc bằng nhau.', dung: true },
      { noiDung: 'Hai góc kề bù luôn bằng nhau.', dung: false }
    ], giaiThich: 'Hai góc bằng nhau chưa chắc đối đỉnh. Hai góc kề bù chỉ bằng nhau (cùng 90°) khi chúng đều là góc vuông.' },
    { loai: 'traloingan', cauHoi: 'Hai góc kề bù, một góc bằng 130°. Góc kia bằng bao nhiêu độ? (chỉ nhập số)', dapAnChapNhan: ['50'], giaiThich: '180° − 130° = 50°.' },
    { loai: 'traloingan', cauHoi: 'Oz là tia phân giác của góc xOy = 84°. Tính số đo góc xOz (chỉ nhập số).', dapAnChapNhan: ['42'], giaiThich: '84° : 2 = 42°.' }
  ],
  tuLuan: [
    { de: 'Hai đường thẳng AB và CD cắt nhau tại O, biết góc AOC = 55°. Tính các góc AOD, BOD, BOC.', loiGiai: '• AOD kề bù với AOC nên AOD = 180° − 55° = 125°.\n• BOD đối đỉnh với AOC nên BOD = 55°.\n• BOC đối đỉnh với AOD nên BOC = 125°.' },
    { de: 'Cho góc xOy = 100°, Oz là tia phân giác của góc đó. Gọi Ot là tia đối của tia Ox. Tính số đo góc zOt.', loiGiai: 'Oz là phân giác nên xOz = 100° : 2 = 50°.\nOt là tia đối của Ox nên xOz và zOt là hai góc kề bù.\nSuy ra zOt = 180° − 50° = 130°.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b09', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương III. Góc và đường thẳng song song', tenBai: 'Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết', youtube: 'https://www.youtube.com/watch?v=hu4LCjQu400',
  lyThuyet: [
    { truoc: 'Hai đường thẳng song song là gì?', sau: 'Hai đường thẳng không có điểm chung. Kí hiệu a // b.\nHai đường thẳng phân biệt thì hoặc cắt nhau hoặc song song.' },
    { truoc: 'Góc so le trong và góc đồng vị?', sau: 'Đường thẳng c cắt hai đường thẳng a, b tạo ra 8 góc.\n• Có 2 cặp góc so le trong.\n• Có 4 cặp góc đồng vị.' },
    { truoc: 'Dấu hiệu nhận biết hai đường thẳng song song?', sau: 'Nếu đường thẳng c cắt hai đường thẳng a, b và có một cặp góc so le trong bằng nhau (hoặc một cặp góc đồng vị bằng nhau) thì a // b.' },
    { truoc: 'Hai đường thẳng cùng vuông góc với đường thẳng thứ ba?', sau: 'Nếu a ⊥ c và b ⊥ c thì a // b.' },
    { truoc: 'Vẽ đường thẳng đi qua M và song song với a?', sau: 'Dùng thước và ê ke: đặt một cạnh góc vuông của ê ke sát đường thẳng a, trượt ê ke (dựa vào thước) cho đến khi cạnh đó đi qua M rồi kẻ đường thẳng. Đường thẳng đó song song với a.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Hai đường thẳng song song là hai đường thẳng:', phuongAn: ['cắt nhau', 'không có điểm chung', 'trùng nhau', 'có đúng một điểm chung'], dapAn: 1, giaiThich: 'Định nghĩa: hai đường thẳng song song là hai đường thẳng không có điểm chung.' },
    { loai: 'chon', cauHoi: 'Đường thẳng c cắt a và b, có một cặp góc so le trong bằng nhau. Kết luận:', phuongAn: ['a // b', 'a cắt b', 'a ⊥ b', 'a trùng b'], dapAn: 0, giaiThich: 'Dấu hiệu nhận biết: cặp góc so le trong bằng nhau thì hai đường thẳng song song.' },
    { loai: 'chon', cauHoi: 'Cho a ⊥ c và b ⊥ c. Khi đó:', phuongAn: ['a ⊥ b', 'a cắt b', 'a // b', 'a trùng b'], dapAn: 2, giaiThich: 'Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song với nhau.' },
    { loai: 'chon', cauHoi: 'Đường thẳng c cắt a và b tạo một cặp góc đồng vị cùng bằng 60°. Kết luận:', phuongAn: ['a cắt b', 'a ⊥ b', 'a trùng c', 'a // b'], dapAn: 3, giaiThich: 'Một cặp góc đồng vị bằng nhau thì a // b.' },
    { loai: 'chon', cauHoi: 'Một đường thẳng cắt hai đường thẳng khác tạo ra bao nhiêu cặp góc so le trong?', phuongAn: ['4', '2', '1', '8'], dapAn: 1, giaiThich: 'Có 2 cặp góc so le trong (và 4 cặp góc đồng vị).' },
    { loai: 'chon', cauHoi: 'Một đường thẳng cắt hai đường thẳng khác tạo ra bao nhiêu cặp góc đồng vị?', phuongAn: ['4', '2', '6', '8'], dapAn: 0, giaiThich: 'Có 4 cặp góc đồng vị.' },
    { loai: 'dungsai', cauDan: 'Xét hai đường thẳng phân biệt a và b:', y: [
      { noiDung: 'Nếu a và b không có điểm chung thì a // b.', dung: true },
      { noiDung: 'Nếu a và b cùng vuông góc với đường thẳng c thì a // b.', dung: true },
      { noiDung: 'Hai đường thẳng song song có đúng một điểm chung.', dung: false },
      { noiDung: 'Hai đường thẳng phân biệt có thể vừa song song vừa cắt nhau.', dung: false }
    ], giaiThich: 'Song song nghĩa là không có điểm chung; cắt nhau nghĩa là có một điểm chung nên không thể vừa song song vừa cắt nhau.' },
    { loai: 'dungsai', cauDan: 'Đường thẳng c cắt hai đường thẳng a, b. Biết một cặp góc so le trong bằng 65° và 65°.', y: [
      { noiDung: 'a // b', dung: true },
      { noiDung: 'a và b cắt nhau', dung: false },
      { noiDung: 'Có thể kết luận a ⊥ b', dung: false },
      { noiDung: 'Nếu cặp góc so le trong là 65° và 70° thì cũng kết luận được a // b', dung: false }
    ], giaiThich: 'Cặp so le trong bằng nhau (65° = 65°) nên a // b. Nếu hai góc so le trong khác nhau (65° ≠ 70°) thì không dùng được dấu hiệu này.' },
    { loai: 'traloingan', cauHoi: 'Cho a ⊥ c và b ⊥ c. Quan hệ giữa a và b là gì? (nhập: song song hoặc cắt nhau)', dapAnChapNhan: ['song song', '//'], giaiThich: 'Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song với nhau.' },
    { loai: 'traloingan', cauHoi: 'Một đường thẳng cắt hai đường thẳng khác tạo ra bao nhiêu cặp góc so le trong? (nhập một số)', dapAnChapNhan: ['2'], giaiThich: 'Có 2 cặp góc so le trong.' }
  ],
  tuLuan: [
    { de: 'Đường thẳng c cắt hai đường thẳng a và b lần lượt tại A và B. Biết một cặp góc so le trong cùng bằng 110°. Hỏi a và b có song song không? Vì sao?', loiGiai: 'Có, a // b.\nVì đường thẳng c cắt a, b tạo ra một cặp góc so le trong bằng nhau (cùng bằng 110°).\nTheo dấu hiệu nhận biết hai đường thẳng song song, suy ra a // b.' },
    { de: 'Cho đoạn thẳng AB. Đường thẳng a vuông góc với AB tại A, đường thẳng b vuông góc với AB tại B. Chứng tỏ a // b.', loiGiai: 'Ta có a ⊥ AB và b ⊥ AB (giả thiết).\nHai đường thẳng a và b cùng vuông góc với đường thẳng AB.\nSuy ra a // b (hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song).' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b10', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương III. Góc và đường thẳng song song', tenBai: 'Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song', youtube: 'https://www.youtube.com/watch?v=f1JHv_5fNIk',
  lyThuyet: [
    { truoc: 'Tiên đề Euclid?', sau: 'Qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.' },
    { truoc: 'Tính chất của hai đường thẳng song song?', sau: 'Nếu một đường thẳng cắt hai đường thẳng song song thì:\n• Hai góc so le trong bằng nhau.\n• Hai góc đồng vị bằng nhau.' },
    { truoc: 'Hai góc trong cùng phía khi có hai đường thẳng song song?', sau: 'Hai góc trong cùng phía bù nhau (tổng bằng 180°).' },
    { truoc: 'Hai đường thẳng cùng song song với đường thẳng thứ ba?', sau: 'Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chúng song song với nhau.\na // c và b // c ⟹ a // b.' },
    { truoc: 'Một đường thẳng vuông góc với một trong hai đường thẳng song song?', sau: 'Thì nó cũng vuông góc với đường thẳng còn lại.\na // b và c ⊥ a ⟹ c ⊥ b.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Qua điểm M nằm ngoài đường thẳng a, có bao nhiêu đường thẳng song song với a?', phuongAn: ['0', '1', '2', 'Vô số'], dapAn: 1, giaiThich: 'Theo tiên đề Euclid, chỉ có một đường thẳng đi qua M và song song với a.' },
    { loai: 'chon', cauHoi: 'Cho a // b, đường thẳng c cắt cả hai. Hai góc so le trong:', phuongAn: ['bù nhau', 'phụ nhau', 'bằng nhau', 'khác nhau'], dapAn: 2, giaiThich: 'Tính chất: hai đường thẳng song song bị cắt bởi một đường thẳng thì hai góc so le trong bằng nhau.' },
    { loai: 'chon', cauHoi: 'Cho a // b bị cắt bởi c. Một góc đồng vị bằng 55° thì góc đồng vị tương ứng bằng:', phuongAn: ['55°', '125°', '35°', '90°'], dapAn: 0, giaiThich: 'Hai góc đồng vị bằng nhau (a // b) nên góc kia cũng là 55°.' },
    { loai: 'chon', cauHoi: 'Cho a // b bị cắt bởi c. Hai góc trong cùng phía, một góc bằng 70° thì góc kia bằng:', phuongAn: ['70°', '110°', '20°', '290°'], dapAn: 1, giaiThich: 'Hai góc trong cùng phía bù nhau: 180° − 70° = 110°.' },
    { loai: 'chon', cauHoi: 'Cho hai đường thẳng phân biệt a, b cùng song song với c. Khi đó:', phuongAn: ['a ⊥ b', 'a cắt b', 'a trùng c', 'a // b'], dapAn: 3, giaiThich: 'Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.' },
    { loai: 'chon', cauHoi: 'Cho a // b và c ⊥ a. Khi đó:', phuongAn: ['c // b', 'c cắt b nhưng không vuông góc', 'c ⊥ b', 'c trùng b'], dapAn: 2, giaiThich: 'Đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia.' },
    { loai: 'dungsai', cauDan: 'Cho a // b. Đường thẳng c cắt a tại A, cắt b tại B. Biết một góc so le trong tại A bằng 80°.', y: [
      { noiDung: 'Góc so le trong tương ứng tại B bằng 80°.', dung: true },
      { noiDung: 'Hai góc trong cùng phía (tại A và B) có tổng bằng 180°.', dung: true },
      { noiDung: 'Mọi góc tạo bởi c và b tại B đều bằng 80°.', dung: false },
      { noiDung: 'Nếu c ⊥ a thì c ⊥ b.', dung: true }
    ], giaiThich: 'Góc so le trong bằng nhau (80°); hai góc trong cùng phía bù nhau (80° + 100° = 180°). Tại B có hai góc 80° và hai góc 100°, nên không phải mọi góc đều bằng 80°. Nếu c ⊥ a thì c ⊥ b (đường thẳng vuông góc với một trong hai đường thẳng song song).' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu:', y: [
      { noiDung: 'Qua một điểm ngoài đường thẳng a có đúng một đường thẳng song song với a.', dung: true },
      { noiDung: 'Qua một điểm ngoài đường thẳng a có hai đường thẳng song song với a.', dung: false },
      { noiDung: 'Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.', dung: true },
      { noiDung: 'Hai đường thẳng song song thì có hai góc đồng vị bù nhau.', dung: false }
    ], giaiThich: 'Theo tiên đề Euclid chỉ có một đường thẳng song song. Hai góc đồng vị của hai đường thẳng song song thì bằng nhau, không phải bù nhau.' },
    { loai: 'traloingan', cauHoi: 'Cho a // b, c cắt a và b tạo cặp góc đồng vị, một góc bằng 75°. Góc còn lại bằng bao nhiêu độ? (nhập số)', dapAnChapNhan: ['75'], giaiThich: 'Hai góc đồng vị bằng nhau nên góc còn lại cũng là 75°.' },
    { loai: 'traloingan', cauHoi: 'Cho a // b, hai góc trong cùng phía, một góc bằng 115°. Góc kia bằng bao nhiêu độ? (nhập số)', dapAnChapNhan: ['65'], giaiThich: '180° − 115° = 65°.' }
  ],
  tuLuan: [
    { de: 'Cho a // b. Đường thẳng c cắt a tại A, cắt b tại B. Biết một góc nhọn tạo bởi c và a tại A bằng 60°. Tính số đo các góc còn lại tại A và tại B.', loiGiai: 'Tại A: có 4 góc: hai góc 60° (đối đỉnh) và hai góc 180° − 60° = 120° (kề bù).\nVì a // b nên các cặp góc đồng vị bằng nhau, do đó tại B cũng có hai góc 60° và hai góc 120°.\nVậy tại mỗi đỉnh A, B có 2 góc bằng 60° và 2 góc bằng 120°.' },
    { de: 'Cho a // b và a ⊥ c (c cắt b tại B). Chứng minh b ⊥ c.', loiGiai: 'Gọi A là giao điểm của a và c. Vì a ⊥ c nên góc tạo bởi a và c tại A bằng 90°.\nVì a // b nên hai góc đồng vị tại A và tại B bằng nhau.\nSuy ra góc tạo bởi b và c tại B cũng bằng 90°.\nVậy b ⊥ c.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b11', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương III. Góc và đường thẳng song song', tenBai: 'Bài 11. Định lí và chứng minh định lí', youtube: 'https://www.youtube.com/watch?v=pkZ2RNlLCKI',
  lyThuyet: [
    { truoc: 'Định lí là gì?', sau: 'Định lí là một khẳng định được suy ra từ những khẳng định được coi là đúng (tiên đề, định nghĩa, định lí đã biết).' },
    { truoc: 'Định lí gồm những phần nào?', sau: 'Thường phát biểu dạng "Nếu P thì Q".\nP là giả thiết (điều đã cho), Q là kết luận (điều cần suy ra).' },
    { truoc: 'Chứng minh định lí là gì?', sau: 'Dùng lập luận để từ giả thiết suy ra kết luận, mỗi bước đều có căn cứ (tiên đề, định nghĩa, định lí đã học).' },
    { truoc: 'Cách trình bày chứng minh một định lí hình học?', sau: '1) Vẽ hình.\n2) Ghi giả thiết (GT) và kết luận (KL) bằng kí hiệu.\n3) Chứng minh từng bước có căn cứ.' },
    { truoc: 'Làm sao chứng tỏ một khẳng định là sai?', sau: 'Chỉ cần nêu một phản ví dụ: một trường hợp thoả mãn giả thiết nhưng kết luận không đúng.\nVí dụ: "Mọi số nguyên tố đều lẻ" sai vì số 2.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Một định lí gồm hai phần là:', phuongAn: ['hình vẽ và chứng minh', 'giả thiết và kết luận', 'tiên đề và định nghĩa', 'ví dụ và bài tập'], dapAn: 1, giaiThich: 'Định lí gồm giả thiết (điều đã cho) và kết luận (điều cần suy ra).' },
    { loai: 'chon', cauHoi: 'Trong định lí "Nếu hai góc đối đỉnh thì chúng bằng nhau", giả thiết là:', phuongAn: ['hai góc bằng nhau', 'hai góc kề bù', 'hai góc phụ nhau', 'hai góc đối đỉnh'], dapAn: 3, giaiThich: 'Phần sau chữ "Nếu" là giả thiết: hai góc đối đỉnh.' },
    { loai: 'chon', cauHoi: 'Trong định lí "Nếu hai góc đối đỉnh thì chúng bằng nhau", kết luận là:', phuongAn: ['hai góc đối đỉnh', 'hai góc bù nhau', 'hai góc bằng nhau', 'hai góc so le trong'], dapAn: 2, giaiThich: 'Phần sau chữ "thì" là kết luận: chúng bằng nhau.' },
    { loai: 'chon', cauHoi: 'Để chứng tỏ một khẳng định là sai, ta cần:', phuongAn: ['chứng minh nó đúng', 'nêu một phản ví dụ', 'vẽ thêm hình', 'đo đạc bằng thước'], dapAn: 1, giaiThich: 'Chỉ cần một phản ví dụ là đủ chứng tỏ khẳng định tổng quát sai.' },
    { loai: 'chon', cauHoi: 'Phát biểu "Hai góc bằng nhau thì đối đỉnh" là:', phuongAn: ['định lí đúng', 'tiên đề', 'định nghĩa', 'khẳng định sai'], dapAn: 3, giaiThich: 'Hai góc bằng nhau chưa chắc đối đỉnh (ví dụ hai góc vuông ở hai nơi khác nhau). Đây là khẳng định sai.' },
    { loai: 'chon', cauHoi: 'Khẳng định nào sau đây là một định lí đúng?', phuongAn: ['Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song với nhau', 'Hai góc bù nhau thì bằng nhau', 'Số lẻ nào cũng chia hết cho 3', 'Tổng hai số vô tỉ luôn là số vô tỉ'], dapAn: 0, giaiThich: 'Các khẳng định còn lại sai: 5 là số lẻ không chia hết cho 3; √2 + (−√2) = 0 là số hữu tỉ; 60° và 120° bù nhau nhưng không bằng nhau.' },
    { loai: 'dungsai', cauDan: 'Cho định lí: "Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó vuông góc với đường thẳng kia."', y: [
      { noiDung: 'Giả thiết gồm: hai đường thẳng song song và một đường thẳng vuông góc với một trong hai đường thẳng đó.', dung: true },
      { noiDung: 'Kết luận: đường thẳng đó vuông góc với đường thẳng còn lại.', dung: true },
      { noiDung: 'Đây là một định nghĩa.', dung: false },
      { noiDung: 'Để chứng minh, ta chỉ cần đo góc bằng thước đo góc.', dung: false }
    ], giaiThich: 'Đây là định lí (phải chứng minh bằng lập luận), không phải định nghĩa; đo đạc chỉ kiểm tra một trường hợp cụ thể, không thay cho chứng minh.' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu:', y: [
      { noiDung: '"Mọi số nguyên tố đều là số lẻ" là khẳng định sai (phản ví dụ là số 2).', dung: true },
      { noiDung: 'Một phản ví dụ đủ để chứng tỏ một khẳng định tổng quát là sai.', dung: true },
      { noiDung: 'Nhiều ví dụ đúng là đủ để chứng minh một định lí.', dung: false },
      { noiDung: 'Giả thiết của định lí "Nếu a // c và b // c thì a // b" là a // c và b // c.', dung: true }
    ], giaiThich: 'Ví dụ đúng không thay được chứng minh. Phần sau "Nếu" là giả thiết.' },
    { loai: 'traloingan', cauHoi: 'Trong định lí "Nếu hai góc đối đỉnh thì chúng bằng nhau", phần "chúng bằng nhau" là giả thiết hay kết luận? (nhập: giả thiết hoặc kết luận)', dapAnChapNhan: ['kết luận'], giaiThich: 'Đó là điều cần suy ra nên là kết luận.' },
    { loai: 'traloingan', cauHoi: 'Cần ít nhất bao nhiêu phản ví dụ để bác bỏ một khẳng định tổng quát sai? (nhập số)', dapAnChapNhan: ['1'], giaiThich: 'Chỉ cần 1 phản ví dụ.' }
  ],
  tuLuan: [
    { de: 'Viết giả thiết, kết luận của định lí: "Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chúng song song với nhau."', loiGiai: 'Giả thiết (GT): a và b là hai đường thẳng phân biệt, a // c, b // c.\nKết luận (KL): a // b.' },
    { de: 'Chứng minh định lí: "Hai góc đối đỉnh thì bằng nhau."', loiGiai: 'Hai đường thẳng xx′ và yy′ cắt nhau tại O. Hai góc đối đỉnh là xOy và x′Oy′.\nVì xOy và yOx′ kề bù nên xOy + yOx′ = 180°. (1)\nVì yOx′ và x′Oy′ kề bù nên yOx′ + x′Oy′ = 180°. (2)\nTừ (1) và (2): xOy + yOx′ = yOx′ + x′Oy′.\nSuy ra xOy = x′Oy′ (cùng bằng 180° − yOx′).' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b12', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương IV. Tam giác bằng nhau', tenBai: 'Bài 12. Tổng các góc trong một tam giác', youtube: 'https://www.youtube.com/watch?v=-vEutfj01dM',
  lyThuyet: [
    { truoc: 'Tam giác ABC gồm những yếu tố nào?', sau: 'Ba đỉnh A, B, C; ba cạnh AB, BC, CA; ba góc A, B, C.' },
    { truoc: 'Định lí về tổng ba góc của tam giác?', sau: 'Tổng ba góc của một tam giác bằng 180°.\nA + B + C = 180°.' },
    { truoc: 'Tam giác vuông: hai góc nhọn có quan hệ gì?', sau: 'Tam giác vuông có một góc vuông (90°).\nHai góc nhọn của tam giác vuông phụ nhau (tổng bằng 90°).' },
    { truoc: 'Góc ngoài của tam giác là gì? Tính chất?', sau: 'Góc ngoài của tam giác là góc kề bù với một góc của tam giác.\nMỗi góc ngoài bằng tổng hai góc trong không kề với nó.' },
    { truoc: 'Một tam giác có tối đa bao nhiêu góc vuông, góc tù?', sau: 'Tam giác có nhiều nhất một góc vuông hoặc một góc tù.\nVì vậy tam giác luôn có ít nhất hai góc nhọn.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Tổng ba góc của một tam giác bằng:', phuongAn: ['90°', '180°', '270°', '360°'], dapAn: 1, giaiThich: 'Định lí tổng ba góc của một tam giác: 180°.' },
    { loai: 'chon', cauHoi: 'Tam giác ABC có A = 50°, B = 60°. Góc C bằng:', phuongAn: ['70°', '80°', '60°', '110°'], dapAn: 0, giaiThich: 'C = 180° − 50° − 60° = 70°.' },
    { loai: 'chon', cauHoi: 'Tam giác ABC vuông tại A, góc B = 35°. Góc C bằng:', phuongAn: ['65°', '145°', '55°', '35°'], dapAn: 2, giaiThich: 'Hai góc nhọn phụ nhau: C = 90° − 35° = 55°.' },
    { loai: 'chon', cauHoi: 'Góc ngoài tại đỉnh C của tam giác ABC bằng:', phuongAn: ['hiệu hai góc A và B', 'tổng hai góc A và B', 'góc C', '90°'], dapAn: 1, giaiThich: 'Góc ngoài bằng tổng hai góc trong không kề với nó, tức là A + B.' },
    { loai: 'chon', cauHoi: 'Tam giác ABC vuông tại A và có B = C. Mỗi góc B, C bằng:', phuongAn: ['60°', '90°', '30°', '45°'], dapAn: 3, giaiThich: 'B + C = 90° và B = C nên B = C = 45°.' },
    { loai: 'chon', cauHoi: 'Một tam giác có hai góc là 60° và 30°. Góc còn lại bằng:', phuongAn: ['60°', '80°', '90°', '30°'], dapAn: 2, giaiThich: '180° − 60° − 30° = 90° (tam giác vuông).' },
    { loai: 'dungsai', cauDan: 'Tam giác ABC có A = 80° và B = 55°.', y: [
      { noiDung: 'C = 45°', dung: true },
      { noiDung: 'Tam giác ABC là tam giác nhọn.', dung: true },
      { noiDung: 'Góc ngoài tại đỉnh C bằng 135°.', dung: true },
      { noiDung: 'Tam giác ABC có một góc tù.', dung: false }
    ], giaiThich: 'C = 180° − 80° − 55° = 45°. Ba góc 80°, 55°, 45° đều nhọn. Góc ngoài tại C = A + B = 135° (hoặc 180° − 45°).' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu:', y: [
      { noiDung: 'Tổng ba góc của mọi tam giác bằng 180°.', dung: true },
      { noiDung: 'Một tam giác có thể có hai góc vuông.', dung: false },
      { noiDung: 'Hai góc nhọn của tam giác vuông phụ nhau.', dung: true },
      { noiDung: 'Một tam giác có thể có hai góc tù.', dung: false }
    ], giaiThich: 'Hai góc vuông (hoặc hai góc tù) đã có tổng lớn hơn hoặc bằng 180°, mà còn góc thứ ba nữa nên không thể xảy ra.' },
    { loai: 'traloingan', cauHoi: 'Tam giác ABC có A = 72°, B = 48°. Tính số đo góc C (chỉ nhập số).', dapAnChapNhan: ['60'], giaiThich: 'C = 180° − 72° − 48° = 60°.' },
    { loai: 'traloingan', cauHoi: 'Tam giác DEF vuông tại D, góc E = 28°. Góc F bằng bao nhiêu độ? (chỉ nhập số)', dapAnChapNhan: ['62'], giaiThich: 'F = 90° − 28° = 62°.' }
  ],
  tuLuan: [
    { de: 'Tam giác ABC có A = 40° và B = C. Tính số đo góc B và góc C.', loiGiai: 'Tổng ba góc: A + B + C = 180°.\nB + C = 180° − 40° = 140°.\nVì B = C nên B = C = 140° : 2 = 70°.' },
    { de: 'Tam giác ABC có góc ngoài tại đỉnh B bằng 110° và góc A = 45°. Tính góc C.', loiGiai: 'Góc ngoài tại B bằng tổng hai góc trong không kề với nó: góc ngoài B = A + C.\nSuy ra C = 110° − 45° = 65°.\nKiểm tra: góc trong B = 180° − 110° = 70°; A + B + C = 45° + 70° + 65° = 180° ✓.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b13', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương IV. Tam giác bằng nhau', tenBai: 'Bài 13. Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác (c.c.c)', youtube: 'https://www.youtube.com/watch?v=g-_57WRHIhU',
  lyThuyet: [
    { truoc: 'Hai tam giác bằng nhau là gì?', sau: 'Hai tam giác bằng nhau nếu chúng có các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau.' },
    { truoc: 'Cách viết kí hiệu ΔABC = ΔMNP?', sau: 'Các đỉnh được viết theo thứ tự tương ứng: A ↔ M, B ↔ N, C ↔ P.\nKhi đó AB = MN, BC = NP, CA = PM và A = M, B = N, C = P.' },
    { truoc: 'Trường hợp bằng nhau thứ nhất: cạnh – cạnh – cạnh (c.c.c)?', sau: 'Nếu ba cạnh của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó bằng nhau.' },
    { truoc: 'Các bước chứng minh hai tam giác bằng nhau theo c.c.c?', sau: '1) Nêu ba cặp cạnh bằng nhau (có căn cứ).\n2) Kết luận ΔABC = ΔA′B′C′ (c.c.c), viết đỉnh đúng thứ tự.\n3) Từ đó suy ra các góc (cạnh) tương ứng bằng nhau.' },
    { truoc: 'Hai tam giác bằng nhau thì có thêm tính chất gì?', sau: 'Chu vi bằng nhau và diện tích bằng nhau (vì các cạnh tương ứng bằng nhau, hai tam giác chồng khít lên nhau).' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Nếu ΔABC = ΔDEF thì cạnh AB bằng cạnh nào?', phuongAn: ['DE', 'EF', 'DF', 'AC'], dapAn: 0, giaiThich: 'A ↔ D, B ↔ E nên AB = DE.' },
    { loai: 'chon', cauHoi: 'Nếu ΔABC = ΔMNP thì góc B bằng góc nào?', phuongAn: ['góc M', 'góc N', 'góc P', 'góc A'], dapAn: 1, giaiThich: 'B ↔ N nên góc B = góc N.' },
    { loai: 'chon', cauHoi: 'Trường hợp bằng nhau c.c.c yêu cầu điều kiện nào?', phuongAn: ['ba góc bằng nhau', 'hai cạnh và góc xen giữa bằng nhau', 'hai góc và cạnh xen giữa bằng nhau', 'ba cạnh bằng nhau'], dapAn: 3, giaiThich: 'c.c.c: cạnh – cạnh – cạnh, tức ba cạnh tương ứng bằng nhau.' },
    { loai: 'chon', cauHoi: 'ΔABC = ΔDEF, biết AB = 5 cm, BC = 7 cm, CA = 9 cm. Chu vi ΔDEF là:', phuongAn: ['21 cm', '16 cm', '14 cm', '25 cm'], dapAn: 0, giaiThich: 'Hai tam giác bằng nhau có chu vi bằng nhau: 5 + 7 + 9 = 21 (cm).' },
    { loai: 'chon', cauHoi: 'ΔABC và ΔDEF có AB = DE, BC = EF, CA = FD. Kết luận đúng là:', phuongAn: ['ΔABC = ΔEDF', 'Chưa kết luận được', 'ΔABC = ΔDEF (c.c.c)', 'ΔABC = ΔFED'], dapAn: 2, giaiThich: 'Ba cặp cạnh tương ứng bằng nhau nên ΔABC = ΔDEF (c.c.c), với A ↔ D, B ↔ E, C ↔ F.' },
    { loai: 'chon', cauHoi: 'Hai tam giác bằng nhau thì:', phuongAn: ['có chu vi khác nhau', 'có diện tích bằng nhau', 'chỉ có các góc bằng nhau', 'chỉ có các cạnh bằng nhau'], dapAn: 1, giaiThich: 'Hai tam giác bằng nhau chồng khít nhau nên có cạnh, góc, chu vi và diện tích bằng nhau.' },
    { loai: 'dungsai', cauDan: 'Cho ΔABC và ΔMNP có AB = MN, AC = MP, BC = NP.', y: [
      { noiDung: 'ΔABC = ΔMNP (c.c.c)', dung: true },
      { noiDung: 'Góc A = góc M', dung: true },
      { noiDung: 'Góc B = góc P', dung: false },
      { noiDung: 'Hai tam giác có cùng chu vi.', dung: true }
    ], giaiThich: 'A ↔ M, B ↔ N, C ↔ P nên góc B = góc N (không phải góc P). Hai tam giác bằng nhau nên cùng chu vi.' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu:', y: [
      { noiDung: 'Hai tam giác có ba góc bằng nhau thì bằng nhau.', dung: false },
      { noiDung: 'Hai tam giác bằng nhau thì các góc tương ứng bằng nhau.', dung: true },
      { noiDung: 'Muốn dùng trường hợp c.c.c cần có 3 cặp cạnh tương ứng bằng nhau.', dung: true },
      { noiDung: 'Nếu ΔABC = ΔDEF thì AB = EF.', dung: false }
    ], giaiThich: 'Ba góc bằng nhau chưa chắc hai tam giác bằng nhau (có thể to nhỏ khác nhau). AB tương ứng với DE chứ không phải EF.' },
    { loai: 'traloingan', cauHoi: 'ΔABC = ΔDEF, góc A = 65°. Góc D bằng bao nhiêu độ? (chỉ nhập số)', dapAnChapNhan: ['65'], giaiThich: 'A ↔ D nên góc D = góc A = 65°.' },
    { loai: 'traloingan', cauHoi: 'ΔABC = ΔMNP, chu vi ΔABC bằng 30 cm. Chu vi ΔMNP bằng bao nhiêu cm? (chỉ nhập số)', dapAnChapNhan: ['30'], giaiThich: 'Hai tam giác bằng nhau có chu vi bằng nhau: 30 cm.' }
  ],
  tuLuan: [
    { de: 'Cho ΔABC và ΔDEF có AB = DE = 4 cm, BC = EF = 6 cm, AC = DF = 5 cm.\na) Chứng minh ΔABC = ΔDEF.\nb) Biết góc B = 70°, tính góc E.', loiGiai: 'a) Xét ΔABC và ΔDEF có:\nAB = DE (= 4 cm); BC = EF (= 6 cm); AC = DF (= 5 cm).\nSuy ra ΔABC = ΔDEF (c.c.c).\nb) Vì ΔABC = ΔDEF nên góc B = góc E (hai góc tương ứng).\nVậy góc E = 70°.' },
    { de: 'Cho hai điểm C và D nằm ở hai phía của đường thẳng AB sao cho AC = AD và BC = BD. Chứng minh ΔABC = ΔABD.', loiGiai: 'Xét ΔABC và ΔABD có:\n• AC = AD (giả thiết);\n• BC = BD (giả thiết);\n• AB là cạnh chung.\nSuy ra ΔABC = ΔABD (c.c.c).' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b14', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương IV. Tam giác bằng nhau', tenBai: 'Bài 14. Trường hợp bằng nhau thứ hai và thứ ba của tam giác (c.g.c, g.c.g)', youtube: 'https://www.youtube.com/watch?v=3nQT0UkZ4q0',
  lyThuyet: [
    { truoc: 'Trường hợp bằng nhau thứ hai: cạnh – góc – cạnh (c.g.c)?', sau: 'Nếu hai cạnh và góc xen giữa của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia thì hai tam giác bằng nhau.' },
    { truoc: 'Trường hợp bằng nhau thứ ba: góc – cạnh – góc (g.c.g)?', sau: 'Nếu một cạnh và hai góc kề của tam giác này bằng một cạnh và hai góc kề của tam giác kia thì hai tam giác bằng nhau.' },
    { truoc: '"Góc xen giữa" nghĩa là gì?', sau: 'Là góc tạo bởi hai cạnh đang xét.\nVí dụ: với hai cạnh AB và AC thì góc xen giữa là góc A.' },
    { truoc: '"Hai góc kề một cạnh" nghĩa là gì?', sau: 'Là hai góc có đỉnh là hai đầu mút của cạnh đó.\nVí dụ: cạnh BC có hai góc kề là góc B và góc C.' },
    { truoc: 'Dùng hai tam giác bằng nhau để làm gì?', sau: 'Sau khi chứng minh bằng nhau, suy ra các cạnh, các góc tương ứng bằng nhau; từ đó chứng minh các đoạn thẳng bằng nhau, các góc bằng nhau, hai đường thẳng song song…' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Trường hợp bằng nhau c.g.c cần:', phuongAn: ['hai cạnh và góc xen giữa', 'hai cạnh và một góc bất kì', 'ba cạnh', 'ba góc'], dapAn: 0, giaiThich: 'c.g.c: cạnh – góc – cạnh, góc phải xen giữa hai cạnh.' },
    { loai: 'chon', cauHoi: 'Trường hợp bằng nhau g.c.g cần:', phuongAn: ['hai góc và một cạnh bất kì', 'một cạnh và hai góc kề cạnh đó', 'hai cạnh và một góc', 'ba góc'], dapAn: 1, giaiThich: 'g.c.g: góc – cạnh – góc, cạnh nằm giữa hai góc (hai góc kề cạnh đó).' },
    { loai: 'chon', cauHoi: 'ΔABC và ΔMNP có AB = MN, góc B = góc N, BC = NP. Hai tam giác bằng nhau theo trường hợp:', phuongAn: ['c.c.c', 'g.c.g', 'c.g.c', 'không đủ điều kiện'], dapAn: 2, giaiThich: 'Góc B xen giữa AB và BC; góc N xen giữa MN và NP nên đây là c.g.c.' },
    { loai: 'chon', cauHoi: 'ΔABC và ΔDEF có góc B = góc E, BC = EF, góc C = góc F. Hai tam giác bằng nhau theo trường hợp:', phuongAn: ['g.c.g', 'c.c.c', 'c.g.c', 'không bằng nhau'], dapAn: 0, giaiThich: 'Cạnh BC và EF bằng nhau, hai góc kề cạnh đó (B, C và E, F) bằng nhau: g.c.g.' },
    { loai: 'chon', cauHoi: 'ΔABC = ΔDEF (c.g.c) với AB = DE, góc A = góc D, AC = DF. Khi đó BC bằng:', phuongAn: ['DE', 'EF', 'DF', 'AC'], dapAn: 1, giaiThich: 'B ↔ E, C ↔ F nên BC = EF.' },
    { loai: 'chon', cauHoi: 'Hai tam giác có hai cạnh và một góc (không xen giữa) bằng nhau thì:', phuongAn: ['chắc chắn bằng nhau', 'có cùng diện tích', 'chưa chắc bằng nhau', 'không bao giờ bằng nhau'], dapAn: 2, giaiThich: 'Góc phải xen giữa hai cạnh thì mới là trường hợp c.g.c. Nếu góc không xen giữa thì chưa kết luận được.' },
    { loai: 'dungsai', cauDan: 'ΔABC và ΔDEF có AB = DE, góc A = góc D, AC = DF.', y: [
      { noiDung: 'ΔABC = ΔDEF (c.g.c)', dung: true },
      { noiDung: 'BC = EF', dung: true },
      { noiDung: 'Góc B = góc F', dung: false },
      { noiDung: 'Góc C = góc F', dung: true }
    ], giaiThich: 'A ↔ D, B ↔ E, C ↔ F nên góc B = góc E (không phải góc F), góc C = góc F.' },
    { loai: 'dungsai', cauDan: 'ΔMNP và ΔQRS có góc M = góc Q, góc N = góc R, MN = QR.', y: [
      { noiDung: 'Hai tam giác bằng nhau (g.c.g).', dung: true },
      { noiDung: 'NP = RS', dung: true },
      { noiDung: 'MP = RS', dung: false },
      { noiDung: 'Cần thêm điều kiện mới kết luận được hai tam giác bằng nhau.', dung: false }
    ], giaiThich: 'MN = QR là cạnh nằm giữa hai góc M, N và Q, R nên g.c.g. Khi đó M ↔ Q, N ↔ R, P ↔ S nên NP = RS và MP = QS.' },
    { loai: 'traloingan', cauHoi: 'ΔABC = ΔDEF (c.g.c). Biết BC = 5 cm. Hỏi EF bằng bao nhiêu cm? (chỉ nhập số)', dapAnChapNhan: ['5'], giaiThich: 'BC và EF là hai cạnh tương ứng nên EF = BC = 5 cm.' },
    { loai: 'traloingan', cauHoi: 'Để chứng minh hai tam giác bằng nhau theo trường hợp c.g.c, cần có bao nhiêu yếu tố bằng nhau? (nhập số)', dapAnChapNhan: ['3'], giaiThich: 'Cần 3 yếu tố: 2 cạnh và 1 góc xen giữa.' }
  ],
  tuLuan: [
    { de: 'Cho tam giác ABC có AB = AC. Tia phân giác của góc A cắt BC tại D. Chứng minh ΔABD = ΔACD.', loiGiai: 'Xét ΔABD và ΔACD có:\n• AB = AC (giả thiết);\n• góc BAD = góc CAD (AD là tia phân giác của góc A);\n• AD là cạnh chung.\nSuy ra ΔABD = ΔACD (c.g.c).\nTừ đó BD = CD và góc ADB = góc ADC.' },
    { de: 'Cho hai đoạn thẳng AB và CD cắt nhau tại O, O là trung điểm của mỗi đoạn. Chứng minh ΔAOC = ΔBOD và AC = BD.', loiGiai: 'Xét ΔAOC và ΔBOD có:\n• OA = OB (O là trung điểm của AB);\n• góc AOC = góc BOD (hai góc đối đỉnh);\n• OC = OD (O là trung điểm của CD).\nSuy ra ΔAOC = ΔBOD (c.g.c).\nVì hai tam giác bằng nhau nên AC = BD (hai cạnh tương ứng).' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b15', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương IV. Tam giác bằng nhau', tenBai: 'Bài 15. Các trường hợp bằng nhau của tam giác vuông', youtube: 'https://www.youtube.com/watch?v=zPe5FDnpmgw',
  lyThuyet: [
    { truoc: 'Tam giác vuông gồm những cạnh nào?', sau: 'Hai cạnh góc vuông và một cạnh huyền (cạnh đối diện góc vuông, là cạnh lớn nhất).' },
    { truoc: 'Trường hợp 1 (hai cạnh góc vuông)?', sau: 'Nếu hai cạnh góc vuông của tam giác vuông này bằng hai cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông đó bằng nhau (c.g.c).' },
    { truoc: 'Trường hợp 2 (cạnh góc vuông – góc nhọn kề)?', sau: 'Nếu một cạnh góc vuông và một góc nhọn kề cạnh ấy của tam giác vuông này bằng một cạnh góc vuông và một góc nhọn kề cạnh ấy của tam giác vuông kia thì hai tam giác vuông bằng nhau (g.c.g).' },
    { truoc: 'Trường hợp 3 (cạnh huyền – góc nhọn)?', sau: 'Nếu cạnh huyền và một góc nhọn của tam giác vuông này bằng cạnh huyền và một góc nhọn của tam giác vuông kia thì hai tam giác vuông bằng nhau.' },
    { truoc: 'Trường hợp 4 (cạnh huyền – cạnh góc vuông)?', sau: 'Nếu cạnh huyền và một cạnh góc vuông của tam giác vuông này bằng cạnh huyền và một cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông bằng nhau.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Hai tam giác vuông có hai cạnh góc vuông tương ứng bằng nhau thì:', phuongAn: ['bằng nhau (c.g.c)', 'chưa kết luận được', 'không bằng nhau', 'có cạnh huyền khác nhau'], dapAn: 0, giaiThich: 'Hai cạnh góc vuông và góc vuông xen giữa bằng nhau: c.g.c.' },
    { loai: 'chon', cauHoi: 'Hai tam giác vuông có cạnh huyền bằng nhau và một góc nhọn bằng nhau thì:', phuongAn: ['chưa bằng nhau', 'bằng nhau (cạnh huyền – góc nhọn)', 'không bằng nhau', 'bằng nhau (c.c.c)'], dapAn: 1, giaiThich: 'Đó là trường hợp cạnh huyền – góc nhọn của tam giác vuông.' },
    { loai: 'chon', cauHoi: 'Hai tam giác vuông có cạnh huyền và một cạnh góc vuông bằng nhau thì:', phuongAn: ['chưa kết luận được', 'không bằng nhau', 'bằng nhau (cạnh huyền – cạnh góc vuông)', 'có diện tích khác nhau'], dapAn: 2, giaiThich: 'Đó là trường hợp cạnh huyền – cạnh góc vuông.' },
    { loai: 'chon', cauHoi: 'Hai tam giác vuông có một cạnh góc vuông và một góc nhọn kề cạnh ấy bằng nhau thì bằng nhau theo:', phuongAn: ['c.c.c', 'không đủ điều kiện', 'cạnh huyền – cạnh góc vuông', 'g.c.g'], dapAn: 3, giaiThich: 'Cạnh góc vuông nằm giữa góc vuông và góc nhọn nên đó là trường hợp g.c.g.' },
    { loai: 'chon', cauHoi: 'Trong tam giác vuông, cạnh lớn nhất là:', phuongAn: ['cạnh góc vuông', 'cạnh huyền', 'cạnh đáy', 'cạnh bên'], dapAn: 1, giaiThich: 'Cạnh huyền (đối diện góc vuông) là cạnh lớn nhất.' },
    { loai: 'chon', cauHoi: 'ΔABC vuông ở A, ΔDEF vuông ở D, có BC = EF và AB = DE. Kết luận đúng:', phuongAn: ['ΔABC = ΔFED', 'ΔABC = ΔDEF', 'ΔABC = ΔEDF', 'Chưa kết luận được'], dapAn: 1, giaiThich: 'Cạnh huyền BC = EF, cạnh góc vuông AB = DE nên ΔABC = ΔDEF (A ↔ D, B ↔ E, C ↔ F).' },
    { loai: 'dungsai', cauDan: 'ΔABC vuông tại A, ΔDEF vuông tại D, có BC = EF và góc B = góc E.', y: [
      { noiDung: 'ΔABC = ΔDEF (cạnh huyền – góc nhọn)', dung: true },
      { noiDung: 'AB = DE', dung: true },
      { noiDung: 'AC = DF', dung: true },
      { noiDung: 'AB = DF', dung: false }
    ], giaiThich: 'A ↔ D, B ↔ E, C ↔ F nên AB = DE và AC = DF (AB không bằng DF).' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu về tam giác vuông:', y: [
      { noiDung: 'Hai tam giác vuông có hai cạnh góc vuông tương ứng bằng nhau thì bằng nhau.', dung: true },
      { noiDung: 'Cạnh huyền là cạnh lớn nhất trong tam giác vuông.', dung: true },
      { noiDung: 'Hai tam giác vuông có hai góc nhọn bằng nhau thì bằng nhau.', dung: false },
      { noiDung: 'Hai tam giác vuông có cạnh huyền bằng nhau thì bằng nhau.', dung: false }
    ], giaiThich: 'Chỉ có góc hoặc chỉ có cạnh huyền bằng nhau thì chưa đủ: hai tam giác có thể to nhỏ khác nhau.' },
    { loai: 'traloingan', cauHoi: 'ΔABC vuông tại A có AB = 6 cm, AC = 8 cm; ΔDEF vuông tại D có DE = 6 cm, DF = 8 cm. Biết BC = 10 cm. Tính EF (cm, chỉ nhập số).', dapAnChapNhan: ['10'], giaiThich: 'Hai cạnh góc vuông tương ứng bằng nhau nên ΔABC = ΔDEF, suy ra EF = BC = 10 cm.' },
    { loai: 'traloingan', cauHoi: 'Trong tam giác ABC vuông tại A, cạnh nào là cạnh huyền? (nhập tên cạnh, ví dụ AB)', dapAnChapNhan: ['BC', 'CB'], giaiThich: 'Cạnh huyền đối diện góc vuông A nên là BC.' }
  ],
  tuLuan: [
    { de: 'Cho hai tam giác vuông ABC (vuông tại A) và DEF (vuông tại D) có BC = EF và góc B = góc E. Chứng minh ΔABC = ΔDEF và suy ra AB = DE.', loiGiai: 'Xét hai tam giác vuông ABC và DEF có:\n• BC = EF (cạnh huyền, giả thiết);\n• góc B = góc E (góc nhọn, giả thiết).\nSuy ra ΔABC = ΔDEF (cạnh huyền – góc nhọn).\nVậy AB = DE (hai cạnh tương ứng).' },
    { de: 'Cho tam giác ABC có AB = AC. Kẻ AH vuông góc với BC tại H. Chứng minh HB = HC.', loiGiai: 'Xét hai tam giác vuông AHB và AHC (vuông tại H) có:\n• AB = AC (cạnh huyền, giả thiết);\n• AH là cạnh góc vuông chung.\nSuy ra ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông).\nVậy HB = HC (hai cạnh tương ứng).' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b16', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương IV. Tam giác bằng nhau', tenBai: 'Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng', youtube: 'https://www.youtube.com/watch?v=JnLfLh6x-OM',
  lyThuyet: [
    { truoc: 'Tam giác cân là gì?', sau: 'Tam giác có hai cạnh bằng nhau.\nHai cạnh bằng nhau gọi là cạnh bên, cạnh còn lại là cạnh đáy; đỉnh chung của hai cạnh bên gọi là đỉnh của tam giác cân.' },
    { truoc: 'Tính chất của tam giác cân?', sau: 'Trong tam giác cân, hai góc ở đáy bằng nhau.\nNgược lại, tam giác có hai góc bằng nhau là tam giác cân.' },
    { truoc: 'Tam giác đều là gì?', sau: 'Tam giác có ba cạnh bằng nhau.\nTam giác đều có ba góc bằng nhau và mỗi góc bằng 60°.' },
    { truoc: 'Đường trung trực của đoạn thẳng?', sau: 'Là đường thẳng vuông góc với đoạn thẳng tại trung điểm của nó.' },
    { truoc: 'Tính chất của đường trung trực?', sau: 'Mỗi điểm nằm trên đường trung trực của đoạn thẳng thì cách đều hai đầu mút của đoạn thẳng đó.\nNgược lại, điểm cách đều hai đầu mút thì nằm trên đường trung trực.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Tam giác ABC cân tại A thì:', phuongAn: ['AB = BC', 'AB = AC', 'BC = AC', 'góc A = góc B'], dapAn: 1, giaiThich: 'Cân tại A nghĩa là hai cạnh bên AB và AC bằng nhau.' },
    { loai: 'chon', cauHoi: 'Tam giác ABC cân tại A, góc A = 40°. Góc B bằng:', phuongAn: ['70°', '40°', '140°', '100°'], dapAn: 0, giaiThich: 'B = C và B + C = 180° − 40° = 140° nên B = 70°.' },
    { loai: 'chon', cauHoi: 'Tam giác đều có mỗi góc bằng:', phuongAn: ['45°', '90°', '60°', '30°'], dapAn: 2, giaiThich: '180° : 3 = 60°.' },
    { loai: 'chon', cauHoi: 'Đường trung trực của đoạn thẳng AB là đường thẳng:', phuongAn: ['đi qua A', 'vuông góc với AB tại trung điểm của AB', 'song song với AB', 'đi qua B'], dapAn: 1, giaiThich: 'Định nghĩa đường trung trực của đoạn thẳng.' },
    { loai: 'chon', cauHoi: 'Điểm M nằm trên đường trung trực của đoạn thẳng AB thì:', phuongAn: ['MA > MB', 'MA = AB', 'MB = AB', 'MA = MB'], dapAn: 3, giaiThich: 'Điểm trên đường trung trực cách đều hai đầu mút: MA = MB.' },
    { loai: 'chon', cauHoi: 'Tam giác ABC cân tại A có góc B = 65°. Góc A bằng:', phuongAn: ['65°', '50°', '130°', '115°'], dapAn: 1, giaiThich: 'C = B = 65°; A = 180° − 65° − 65° = 50°.' },
    { loai: 'dungsai', cauDan: 'Tam giác ABC cân tại A, góc A = 50°.', y: [
      { noiDung: 'Góc B = góc C', dung: true },
      { noiDung: 'Góc B = 65°', dung: true },
      { noiDung: 'Tam giác ABC là tam giác đều.', dung: false },
      { noiDung: 'Tam giác ABC có một góc tù.', dung: false }
    ], giaiThich: 'B = C = (180° − 50°) : 2 = 65°. Ba góc 50°, 65°, 65° không bằng nhau nên không đều; cũng không có góc tù.' },
    { loai: 'dungsai', cauDan: 'Xét đường trung trực của đoạn thẳng AB:', y: [
      { noiDung: 'Nó vuông góc với AB.', dung: true },
      { noiDung: 'Nó đi qua trung điểm của AB.', dung: true },
      { noiDung: 'Mỗi điểm trên nó cách đều A và B.', dung: true },
      { noiDung: 'Một đoạn thẳng có đúng hai đường trung trực.', dung: false }
    ], giaiThich: 'Mỗi đoạn thẳng chỉ có duy nhất một đường trung trực.' },
    { loai: 'traloingan', cauHoi: 'Tam giác ABC cân tại A có góc A = 100°. Tính góc B (chỉ nhập số).', dapAnChapNhan: ['40'], giaiThich: 'B = C = (180° − 100°) : 2 = 40°.' },
    { loai: 'traloingan', cauHoi: 'Tam giác cân có góc ở đáy bằng 50°. Góc ở đỉnh bằng bao nhiêu độ? (chỉ nhập số)', dapAnChapNhan: ['80'], giaiThich: '180° − 50° − 50° = 80°.' }
  ],
  tuLuan: [
    { de: 'Cho tam giác ABC cân tại A. Gọi M là trung điểm của BC. Chứng minh AM ⊥ BC.', loiGiai: 'Xét ΔABM và ΔACM có:\n• AB = AC (tam giác ABC cân tại A);\n• MB = MC (M là trung điểm của BC);\n• AM là cạnh chung.\nSuy ra ΔABM = ΔACM (c.c.c), do đó góc AMB = góc AMC.\nMà góc AMB + góc AMC = 180° (hai góc kề bù).\nNên góc AMB = 90°, tức là AM ⊥ BC.' },
    { de: 'Cho đoạn thẳng AB = 6 cm. Điểm M nằm trên đường trung trực của AB và MA = 5 cm. Tính MB và nêu căn cứ.', loiGiai: 'M nằm trên đường trung trực của AB nên M cách đều hai đầu mút A và B (tính chất đường trung trực).\nDo đó MB = MA = 5 cm.' }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-toan-b17', lop: 7, hocKy: 1, mon: 'toan',
  chuong: 'Chương V. Thu thập và biểu diễn dữ liệu', tenBai: 'Bài 17–19. Thu thập và phân loại dữ liệu; Biểu đồ hình quạt tròn; Biểu đồ đoạn thẳng', youtube: 'https://www.youtube.com/watch?v=FAfAgJzxQaw',
  lyThuyet: [
    { truoc: 'Dữ liệu định tính và định lượng khác nhau thế nào?', sau: 'Dữ liệu định lượng là các số (chiều cao, cân nặng, điểm số…).\nDữ liệu định tính không phải là số (màu sắc yêu thích, môn học yêu thích, tên…).' },
    { truoc: 'Các cách thu thập dữ liệu?', sau: 'Quan sát, lập phiếu hỏi, phỏng vấn, tra cứu sách báo, internet…\nDữ liệu cần đủ tin cậy và có tính đại diện.' },
    { truoc: 'Biểu đồ hình quạt tròn dùng để làm gì?', sau: 'Biểu diễn tỉ lệ phần trăm của các phần so với tổng thể. Cả hình tròn là 100%.' },
    { truoc: 'Cách đọc biểu đồ hình quạt tròn?', sau: 'Hình quạt nào lớn hơn thì tỉ lệ lớn hơn. Tổng các tỉ lệ phần trăm bằng 100%.\nSố lượng của một phần = tỉ lệ % × tổng số.' },
    { truoc: 'Biểu đồ đoạn thẳng dùng để làm gì?', sau: 'Biểu diễn sự thay đổi của một đại lượng theo thời gian. Các điểm được nối bằng đoạn thẳng.\nĐoạn đi lên: tăng; đoạn đi xuống: giảm; đoạn nằm ngang: không đổi.' }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: 'Dữ liệu nào sau đây là dữ liệu định lượng?', phuongAn: ['Môn học yêu thích', 'Màu sắc ưa thích', 'Chiều cao của học sinh', 'Tên các bạn trong lớp'], dapAn: 2, giaiThich: 'Chiều cao là số nên là dữ liệu định lượng.' },
    { loai: 'chon', cauHoi: 'Dữ liệu nào sau đây là dữ liệu định tính?', phuongAn: ['Màu sắc yêu thích', 'Số học sinh của lớp', 'Cân nặng', 'Điểm kiểm tra'], dapAn: 0, giaiThich: 'Màu sắc không phải là số nên là dữ liệu định tính.' },
    { loai: 'chon', cauHoi: 'Biểu đồ hình quạt tròn dùng để:', phuongAn: ['biểu diễn sự thay đổi theo thời gian', 'vẽ hình học', 'biểu diễn tỉ lệ phần trăm các phần so với tổng thể', 'đo góc'], dapAn: 2, giaiThich: 'Biểu đồ hình quạt tròn cho biết tỉ lệ các phần trong tổng thể.' },
    { loai: 'chon', cauHoi: 'Biểu đồ đoạn thẳng thường dùng để biểu diễn:', phuongAn: ['tỉ lệ phần trăm', 'sự thay đổi của đại lượng theo thời gian', 'số đo góc', 'dữ liệu định tính'], dapAn: 1, giaiThich: 'Biểu đồ đoạn thẳng cho thấy một đại lượng tăng, giảm thế nào theo thời gian.' },
    { loai: 'chon', cauHoi: 'Trong biểu đồ hình quạt tròn, tổng các tỉ lệ phần trăm bằng:', phuongAn: ['100%', '50%', '90%', '360%'], dapAn: 0, giaiThich: 'Cả hình tròn là tổng thể, tương ứng 100%.' },
    { loai: 'chon', cauHoi: 'Lớp có 40 học sinh, 25% thích bóng đá. Số học sinh thích bóng đá là:', phuongAn: ['15', '10', '25', '8'], dapAn: 1, giaiThich: '40 · 25% = 40 · 0,25 = 10 (học sinh).' },
    { loai: 'dungsai', cauDan: 'Biểu đồ hình quạt tròn cho tỉ lệ môn thể thao yêu thích của 200 học sinh: bóng đá 40%, cầu lông 30%, bơi lội 20%, môn khác 10%.', y: [
      { noiDung: 'Tổng các tỉ lệ bằng 100%.', dung: true },
      { noiDung: 'Bóng đá là môn được yêu thích nhất.', dung: true },
      { noiDung: 'Số học sinh thích bơi lội nhiều hơn số học sinh thích cầu lông.', dung: false },
      { noiDung: 'Có 60 học sinh thích cầu lông.', dung: true }
    ], giaiThich: '40 + 30 + 20 + 10 = 100. Bóng đá 40% lớn nhất. Bơi lội 20% < cầu lông 30%. Cầu lông: 200 · 30% = 60 học sinh.' },
    { loai: 'dungsai', cauDan: 'Xét các phát biểu:', y: [
      { noiDung: 'Cân nặng là dữ liệu định lượng.', dung: true },
      { noiDung: 'Màu sắc yêu thích là dữ liệu định lượng.', dung: false },
      { noiDung: 'Biểu đồ đoạn thẳng thể hiện sự thay đổi của đại lượng theo thời gian.', dung: true },
      { noiDung: 'Đoạn thẳng đi xuống cho biết đại lượng đang tăng.', dung: false }
    ], giaiThich: 'Màu sắc là dữ liệu định tính. Đoạn đi xuống nghĩa là đại lượng giảm.' },
    { loai: 'traloingan', cauHoi: 'Trong 200 học sinh, 30% thích môn Toán. Có bao nhiêu học sinh thích Toán? (nhập số)', dapAnChapNhan: ['60'], giaiThich: '200 · 30% = 60 học sinh.' },
    { loai: 'traloingan', cauHoi: 'Để biểu diễn sự thay đổi của nhiệt độ qua các ngày, nên dùng biểu đồ nào: hình quạt tròn hay đoạn thẳng? (nhập: đoạn thẳng hoặc hình quạt tròn)', dapAnChapNhan: ['đoạn thẳng', 'biểu đồ đoạn thẳng'], giaiThich: 'Biểu đồ đoạn thẳng biểu diễn sự thay đổi theo thời gian.' }
  ],
  tuLuan: [
    { de: 'Tỉ lệ các phương tiện đến trường của 150 học sinh: đi bộ 20%, xe đạp 40%, xe buýt 30%, phương tiện khác 10%. Tính số học sinh đi bằng mỗi phương tiện.', loiGiai: '• Đi bộ: 150 · 20% = 30 học sinh.\n• Xe đạp: 150 · 40% = 60 học sinh.\n• Xe buýt: 150 · 30% = 45 học sinh.\n• Khác: 150 · 10% = 15 học sinh.\nKiểm tra: 30 + 60 + 45 + 15 = 150 ✓.' },
    { de: 'Nhiệt độ trung bình các ngày trong tuần: Thứ Hai 24°C; Thứ Ba 26°C; Thứ Tư 25°C; Thứ Năm 28°C. Hãy mô tả cách vẽ biểu đồ đoạn thẳng và nhận xét.', loiGiai: 'Cách vẽ: vẽ trục ngang là các ngày, trục dọc là nhiệt độ (°C). Đánh dấu các điểm (Thứ Hai; 24), (Thứ Ba; 26), (Thứ Tư; 25), (Thứ Năm; 28) rồi nối các điểm liên tiếp bằng đoạn thẳng.\nNhận xét:\n• Ngày nóng nhất là Thứ Năm (28°C).\n• Nhiệt độ tăng từ Thứ Hai sang Thứ Ba, giảm nhẹ từ Thứ Ba sang Thứ Tư, rồi tăng từ Thứ Tư sang Thứ Năm.' }
  ],
  canKiemTra: true
});
