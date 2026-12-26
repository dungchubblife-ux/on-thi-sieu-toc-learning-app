/* KHTN 7 – HỌC KỲ 1 – Kết nối tri thức
   Phạm vi: Hóa học Bài 2–7, Vật lí Bài 8–17, Sinh học Bài 28–31 và Bài 33 (Trao đổi khí; Nước và chất dinh dưỡng; Cảm ứng và tập tính).
   Đối chiếu mục lục: loigiaihay.com (SGK KHTN 7 KNTT) và đề cương HK1 trên vietjack.com. Chưa có: Bài 18–27, 32, 34 trở đi.
   Câu hỏi do người soạn tự viết; chỉ dùng kiến thức chắc chắn. Giáo viên nên đối chiếu phạm vi với đề cương của trường. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b02', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Hóa học: Nguyên tử', tenBai: 'Bài 2. Nguyên tử', youtube: 'https://www.youtube.com/watch?v=n-no-o3RfWM',
  lyThuyet: [
    { truoc: "Nguyên tử là gì?", sau: "Nguyên tử là hạt vô cùng nhỏ, trung hòa về điện, là hạt cấu tạo nên các chất." },
    { truoc: "Nguyên tử có cấu tạo như thế nào?", sau: "Gồm hạt nhân và vỏ nguyên tử.\n• Hạt nhân: proton (p, mang điện dương) và neutron (n, không mang điện).\n• Vỏ: các electron (e, mang điện âm) chuyển động xung quanh hạt nhân theo từng lớp." },
    { truoc: "Điện tích các hạt và vì sao nguyên tử trung hòa về điện?", sau: "Proton: +1; electron: −1; neutron: 0.\nTrong nguyên tử, số proton = số electron nên tổng điện tích dương và âm triệt tiêu → nguyên tử trung hòa về điện." },
    { truoc: "Khối lượng nguyên tử tập trung ở đâu?", sau: "Chủ yếu ở hạt nhân, vì khối lượng electron rất nhỏ so với proton và neutron." },
    { truoc: "Các electron sắp xếp thế nào trong vỏ nguyên tử?", sau: "Electron xếp thành từng lớp, từ trong ra ngoài.\nLớp 1 chứa tối đa 2 electron, lớp 2 chứa tối đa 8 electron.\nVí dụ: nguyên tử Na (11 electron) có 2, 8, 1." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Hạt nhân nguyên tử được tạo bởi:", phuongAn: ["proton và electron", "proton và neutron", "neutron và electron", "chỉ có proton"], dapAn: 1, giaiThich: "Hạt nhân gồm proton và neutron." },
    { loai: 'chon', cauHoi: "Hạt mang điện tích âm trong nguyên tử là:", phuongAn: ["proton", "neutron", "electron", "hạt nhân"], dapAn: 2, giaiThich: "Electron mang điện tích âm." },
    { loai: 'chon', cauHoi: "Nguyên tử có 9 proton thì có bao nhiêu electron?", phuongAn: ["9", "10", "8", "18"], dapAn: 0, giaiThich: "Số electron = số proton = 9." },
    { loai: 'chon', cauHoi: "Phát biểu đúng về khối lượng nguyên tử là:", phuongAn: ["tập trung chủ yếu ở lớp vỏ", "tập trung chủ yếu ở hạt nhân", "phân bố đều khắp nguyên tử", "tập trung chủ yếu ở electron"], dapAn: 1, giaiThich: "Khối lượng electron rất nhỏ nên khối lượng nguyên tử tập trung chủ yếu ở hạt nhân." },
    { loai: 'chon', cauHoi: "Lớp electron thứ nhất chứa tối đa bao nhiêu electron?", phuongAn: ["8", "18", "1", "2"], dapAn: 3, giaiThich: "Lớp thứ nhất chứa tối đa 2 electron." },
    { loai: 'chon', cauHoi: "Nguyên tử Na có 11 electron. Cách sắp xếp electron vào các lớp là:", phuongAn: ["2, 8, 1", "2, 9", "8, 3", "1, 8, 2"], dapAn: 0, giaiThich: "Lớp 1 có 2, lớp 2 có 8, còn 1 electron ở lớp 3." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về nguyên tử:", y: [
      { noiDung: "Hạt nhân mang điện tích dương.", dung: true },
      { noiDung: "Neutron mang điện tích âm.", dung: false },
      { noiDung: "Nguyên tử trung hòa về điện.", dung: true },
      { noiDung: "Electron nằm trong hạt nhân.", dung: false }
    ], giaiThich: "Neutron không mang điện. Electron chuyển động ở lớp vỏ, bên ngoài hạt nhân." },
    { loai: 'dungsai', cauDan: "Nguyên tử X có 17 proton và 18 neutron. Xét các phát biểu:", y: [
      { noiDung: "X có 17 electron.", dung: true },
      { noiDung: "Điện tích hạt nhân của X là +17.", dung: true },
      { noiDung: "X có 18 electron.", dung: false },
      { noiDung: "Nguyên tử X mang điện dương.", dung: false }
    ], giaiThich: "Số electron = số proton = 17; nguyên tử trung hòa về điện." },
    { loai: 'traloingan', cauHoi: "Nguyên tử có 12 proton thì có bao nhiêu electron? (nhập số)", dapAnChapNhan: ["12"], giaiThich: "Số electron bằng số proton." },
    { loai: 'traloingan', cauHoi: "Lớp electron thứ hai chứa tối đa bao nhiêu electron? (nhập số)", dapAnChapNhan: ["8"], giaiThich: "Lớp thứ hai chứa tối đa 8 electron." }
  ],
  tuLuan: [
    { de: "Nguyên tử A có 6 proton và 6 neutron. Hãy tính: a) số electron; b) điện tích hạt nhân; c) tổng số hạt trong nguyên tử.", loiGiai: "a) Số electron = số proton = 6.\nb) Điện tích hạt nhân = +6 (do 6 proton, neutron không mang điện).\nc) Tổng số hạt = 6 + 6 + 6 = 18 hạt." },
    { de: "Giải thích: a) vì sao nguyên tử trung hòa về điện? b) vì sao khối lượng nguyên tử tập trung ở hạt nhân?", loiGiai: "a) Số proton (mang điện dương) bằng số electron (mang điện âm), điện tích hai loại bằng nhau về độ lớn nên triệt tiêu nhau.\nb) Khối lượng electron rất nhỏ so với khối lượng proton và neutron, nên khối lượng nguyên tử chủ yếu là khối lượng hạt nhân." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b03', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Hóa học: Nguyên tử', tenBai: 'Bài 3. Nguyên tố hóa học', youtube: 'https://www.youtube.com/watch?v=v_CBSKC3xfw',
  lyThuyet: [
    { truoc: "Nguyên tố hóa học là gì?", sau: "Là tập hợp những nguyên tử cùng loại, có cùng số proton trong hạt nhân.\nSố proton đó gọi là số hiệu nguyên tử (Z)." },
    { truoc: "Kí hiệu hóa học được viết thế nào?", sau: "Mỗi nguyên tố có một kí hiệu gồm một hoặc hai chữ cái; chữ cái đầu viết hoa, chữ cái sau (nếu có) viết thường.\nVí dụ: H (hiđro), C (cacbon), Na (natri), Ca (canxi)." },
    { truoc: "20 nguyên tố đầu tiên (Z từ 1 đến 20)?", sau: "1 H hiđro · 2 He heli · 3 Li liti · 4 Be beri · 5 B bo · 6 C cacbon · 7 N nitơ · 8 O oxi · 9 F flo · 10 Ne neon · 11 Na natri · 12 Mg magie · 13 Al nhôm · 14 Si silic · 15 P photpho · 16 S lưu huỳnh · 17 Cl clo · 18 Ar argon · 19 K kali · 20 Ca canxi" },
    { truoc: "Khối lượng nguyên tử tính bằng đơn vị nào?", sau: "Đơn vị khối lượng nguyên tử: amu (còn gọi là đvC). Khối lượng nguyên tử cacbon bằng 12 amu." },
    { truoc: "Khối lượng nguyên tử của một số nguyên tố?", sau: "H = 1 · C = 12 · N = 14 · O = 16 · Na = 23 · Mg = 24 · Al = 27 · S = 32 · Cl = 35,5 · K = 39 · Ca = 40 (amu)." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:", phuongAn: ["số neutron", "số proton trong hạt nhân", "số electron lớp ngoài cùng", "khối lượng"], dapAn: 1, giaiThich: "Các nguyên tử của cùng một nguyên tố có cùng số proton." },
    { loai: 'chon', cauHoi: "Kí hiệu hóa học của nguyên tố canxi là:", phuongAn: ["C", "Cl", "Ca", "Cu"], dapAn: 2, giaiThich: "Canxi: Ca." },
    { loai: 'chon', cauHoi: "Nguyên tố có số hiệu nguyên tử bằng 8 là:", phuongAn: ["oxi", "nitơ", "cacbon", "flo"], dapAn: 0, giaiThich: "Z = 8 là oxi (O)." },
    { loai: 'chon', cauHoi: "Kí hiệu hóa học của natri là:", phuongAn: ["Ne", "N", "Ni", "Na"], dapAn: 3, giaiThich: "Natri: Na (N là nitơ, Ne là neon)." },
    { loai: 'chon', cauHoi: "Khối lượng nguyên tử của oxi (amu) là:", phuongAn: ["12", "14", "16", "32"], dapAn: 2, giaiThich: "O = 16 amu." },
    { loai: 'chon', cauHoi: "Nguyên tố nào sau đây có 17 proton trong hạt nhân?", phuongAn: ["Cl", "S", "Ar", "K"], dapAn: 0, giaiThich: "Z = 17 là clo (Cl)." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về kí hiệu hóa học:", y: [
      { noiDung: "Chữ cái đầu của kí hiệu hóa học luôn được viết hoa.", dung: true },
      { noiDung: "Kí hiệu hóa học của sắt là S.", dung: false },
      { noiDung: "Kí hiệu hóa học của cacbon là C.", dung: true },
      { noiDung: "Kí hiệu hóa học của kali là Ca.", dung: false }
    ], giaiThich: "Sắt là Fe (S là lưu huỳnh); kali là K (Ca là canxi)." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về số hiệu nguyên tử:", y: [
      { noiDung: "Số hiệu nguyên tử bằng số proton trong hạt nhân.", dung: true },
      { noiDung: "Nguyên tử có Z = 11 thuộc nguyên tố natri.", dung: true },
      { noiDung: "Nguyên tử có Z = 20 thuộc nguyên tố magie.", dung: false },
      { noiDung: "Hai nguyên tử thuộc hai nguyên tố khác nhau có cùng số proton.", dung: false }
    ], giaiThich: "Z = 20 là canxi; magie có Z = 12. Khác nguyên tố thì khác số proton." },
    { loai: 'traloingan', cauHoi: "Kí hiệu hóa học của lưu huỳnh là gì?", dapAnChapNhan: ["s"], giaiThich: "Lưu huỳnh: S." },
    { loai: 'traloingan', cauHoi: "Nguyên tố có số hiệu nguyên tử bằng 6 là nguyên tố nào? (nhập tên)", dapAnChapNhan: ["cacbon", "carbon"], giaiThich: "Z = 6 là cacbon (C)." }
  ],
  tuLuan: [
    { de: "Viết tên và kí hiệu hóa học của các nguyên tố có số hiệu nguyên tử: 1, 7, 12, 13, 19.", loiGiai: "Z = 1: hiđro (H); Z = 7: nitơ (N); Z = 12: magie (Mg); Z = 13: nhôm (Al); Z = 19: kali (K)." },
    { de: "Nguyên tử X có 15 proton trong hạt nhân. Cho biết tên, kí hiệu hóa học của nguyên tố X và số electron của nguyên tử X.", loiGiai: "Số proton = 15 nên Z = 15: X là photpho, kí hiệu P.\nSố electron = số proton = 15." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b04', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Hóa học: Nguyên tử', tenBai: 'Bài 4. Sơ lược về bảng tuần hoàn các nguyên tố hóa học', youtube: 'https://www.youtube.com/watch?v=s9MGybD8wSE',
  lyThuyet: [
    { truoc: "Nguyên tắc sắp xếp các nguyên tố trong bảng tuần hoàn?", sau: "Các nguyên tố được sắp xếp theo chiều tăng dần của điện tích hạt nhân (số hiệu nguyên tử)." },
    { truoc: "Ô nguyên tố cho biết những gì?", sau: "Số hiệu nguyên tử, kí hiệu hóa học, tên nguyên tố và khối lượng nguyên tử." },
    { truoc: "Chu kì là gì?", sau: "Chu kì là dãy nguyên tố xếp theo hàng ngang, các nguyên tử có cùng số lớp electron.\nSố thứ tự chu kì = số lớp electron. Bảng tuần hoàn có 7 chu kì." },
    { truoc: "Nhóm là gì?", sau: "Nhóm gồm các nguyên tố xếp thành cột dọc, có tính chất hóa học tương tự nhau.\nVới nhóm A: số thứ tự nhóm = số electron ở lớp ngoài cùng (VD: nhóm IA có 1 electron lớp ngoài)." },
    { truoc: "Xác định vị trí nguyên tố khi biết số hiệu nguyên tử?", sau: "Viết sự sắp xếp electron vào các lớp → số lớp = chu kì; số electron lớp ngoài cùng = nhóm A.\nVD: Cl (Z = 17): 2, 8, 7 → chu kì 3, nhóm VIIA.\nNhóm VIIIA gồm các khí hiếm (He, Ne, Ar…)." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Các nguyên tố trong bảng tuần hoàn được sắp xếp theo chiều tăng dần của:", phuongAn: ["khối lượng nguyên tử", "điện tích hạt nhân (số hiệu nguyên tử)", "số neutron", "độ hoạt động hóa học"], dapAn: 1, giaiThich: "Nguyên tắc sắp xếp: theo điện tích hạt nhân tăng dần." },
    { loai: 'chon', cauHoi: "Số thứ tự của chu kì bằng:", phuongAn: ["số electron lớp ngoài cùng", "số proton", "số lớp electron", "số neutron"], dapAn: 2, giaiThich: "Số thứ tự chu kì bằng số lớp electron." },
    { loai: 'chon', cauHoi: "Số thứ tự của nhóm A bằng:", phuongAn: ["số electron lớp ngoài cùng", "số lớp electron", "số hiệu nguyên tử", "khối lượng nguyên tử"], dapAn: 0, giaiThich: "Với nhóm A, số thứ tự nhóm bằng số electron lớp ngoài cùng." },
    { loai: 'chon', cauHoi: "Nguyên tử Na (Z = 11) ở chu kì nào?", phuongAn: ["1", "2", "4", "3"], dapAn: 3, giaiThich: "Na: 2, 8, 1 có 3 lớp electron → chu kì 3." },
    { loai: 'chon', cauHoi: "Nguyên tố nào sau đây thuộc nhóm VIIIA (khí hiếm)?", phuongAn: ["Na", "Ne", "Cl", "Mg"], dapAn: 1, giaiThich: "Neon (Ne) là khí hiếm." },
    { loai: 'chon', cauHoi: "Nguyên tử Cl (Z = 17) có bao nhiêu electron ở lớp ngoài cùng?", phuongAn: ["1", "5", "7", "8"], dapAn: 2, giaiThich: "Cl: 2, 8, 7 → 7 electron lớp ngoài cùng." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về bảng tuần hoàn:", y: [
      { noiDung: "Bảng tuần hoàn có 7 chu kì.", dung: true },
      { noiDung: "Các nguyên tố cùng chu kì có cùng số lớp electron.", dung: true },
      { noiDung: "Các nguyên tố trong cùng nhóm A có cùng số electron lớp ngoài cùng.", dung: true },
      { noiDung: "Các nguyên tố cùng chu kì có cùng số electron lớp ngoài cùng.", dung: false }
    ], giaiThich: "Cùng chu kì thì cùng số lớp electron; cùng nhóm A thì cùng số electron lớp ngoài cùng." },
    { loai: 'dungsai', cauDan: "Nguyên tử Na có 11 electron sắp xếp 2, 8, 1. Xét các phát biểu:", y: [
      { noiDung: "Na thuộc chu kì 3.", dung: true },
      { noiDung: "Na thuộc nhóm IA.", dung: true },
      { noiDung: "Na là phi kim.", dung: false },
      { noiDung: "Nguyên tử Na có 2 lớp electron.", dung: false }
    ], giaiThich: "Na có 3 lớp electron, 1 electron lớp ngoài cùng; natri là kim loại." },
    { loai: 'traloingan', cauHoi: "Nguyên tử X có sự sắp xếp electron 2, 8, 6. X ở chu kì mấy? (nhập số)", dapAnChapNhan: ["3"], giaiThich: "X có 3 lớp electron → chu kì 3." },
    { loai: 'traloingan', cauHoi: "Nguyên tố thuộc nhóm VIA có mấy electron ở lớp ngoài cùng? (nhập số)", dapAnChapNhan: ["6"], giaiThich: "Nhóm VIA: 6 electron lớp ngoài cùng." }
  ],
  tuLuan: [
    { de: "Nguyên tử Mg có số hiệu nguyên tử 12. Hãy: a) viết sự sắp xếp electron vào các lớp; b) xác định vị trí (chu kì, nhóm) của Mg; c) cho biết Mg là kim loại hay phi kim.", loiGiai: "a) 12 electron: lớp 1: 2; lớp 2: 8; lớp 3: 2 → 2, 8, 2.\nb) Có 3 lớp electron → chu kì 3; có 2 electron lớp ngoài cùng → nhóm IIA.\nc) Mg có ít electron lớp ngoài cùng, thuộc nhóm IIA: là kim loại." },
    { de: "Trình bày cách xác định vị trí của nguyên tố trong bảng tuần hoàn khi biết số hiệu nguyên tử. Áp dụng cho oxi (Z = 8).", loiGiai: "Bước 1: số electron = Z, viết sự sắp xếp electron vào các lớp.\nBước 2: số lớp electron = số thứ tự chu kì; số electron lớp ngoài cùng = số thứ tự nhóm A.\nÁp dụng: O (Z = 8): 2, 6 → 2 lớp electron: chu kì 2; 6 electron lớp ngoài cùng: nhóm VIA." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b05', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Hóa học: Phân tử, liên kết hóa học', tenBai: 'Bài 5–6. Phân tử – Đơn chất – Hợp chất; Giới thiệu về liên kết hóa học', youtube: 'https://www.youtube.com/watch?v=wrV_tID-0IA',
  lyThuyet: [
    { truoc: "Phân tử là gì?", sau: "Phân tử là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau và thể hiện đầy đủ tính chất hóa học của chất.\nVí dụ: phân tử nước H₂O gồm 2 nguyên tử H và 1 nguyên tử O." },
    { truoc: "Đơn chất và hợp chất khác nhau thế nào?", sau: "• Đơn chất: tạo nên từ một nguyên tố hóa học (O₂, H₂, Fe, Cl₂).\n• Hợp chất: tạo nên từ hai nguyên tố hóa học trở lên (H₂O, CO₂, NaCl, CH₄)." },
    { truoc: "Cách tính khối lượng phân tử?", sau: "Khối lượng phân tử = tổng khối lượng các nguyên tử trong phân tử (amu).\nVD: H₂O = 2×1 + 16 = 18; CO₂ = 12 + 2×16 = 44." },
    { truoc: "Liên kết cộng hóa trị là gì?", sau: "Là liên kết hình thành do các nguyên tử dùng chung electron, thường giữa các nguyên tử phi kim.\nVD: H₂, O₂, H₂O, CO₂, HCl." },
    { truoc: "Liên kết ion là gì?", sau: "Là liên kết hình thành do lực hút giữa ion dương và ion âm; thường giữa kim loại và phi kim (nguyên tử kim loại nhường electron, nguyên tử phi kim nhận electron).\nVD: NaCl gồm ion Na⁺ và Cl⁻." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Chất nào sau đây là đơn chất?", phuongAn: ["H₂O", "O₂", "CO₂", "NaCl"], dapAn: 1, giaiThich: "O₂ chỉ gồm nguyên tố oxi nên là đơn chất." },
    { loai: 'chon', cauHoi: "Chất nào sau đây là hợp chất?", phuongAn: ["Fe", "N₂", "Cl₂", "CO₂"], dapAn: 3, giaiThich: "CO₂ gồm hai nguyên tố C và O nên là hợp chất." },
    { loai: 'chon', cauHoi: "Khối lượng phân tử của H₂O (H = 1, O = 16) là:", phuongAn: ["18", "17", "16", "34"], dapAn: 0, giaiThich: "2×1 + 16 = 18 amu." },
    { loai: 'chon', cauHoi: "Khối lượng phân tử của CO₂ (C = 12, O = 16) là:", phuongAn: ["28", "44", "32", "40"], dapAn: 1, giaiThich: "12 + 2×16 = 44 amu." },
    { loai: 'chon', cauHoi: "Liên kết trong phân tử HCl là liên kết:", phuongAn: ["ion", "kim loại", "cộng hóa trị", "hiđro"], dapAn: 2, giaiThich: "H và Cl đều là phi kim, dùng chung electron: liên kết cộng hóa trị." },
    { loai: 'chon', cauHoi: "Liên kết giữa natri (kim loại) và clo (phi kim) trong NaCl là liên kết:", phuongAn: ["ion", "cộng hóa trị", "kim loại", "hiđro"], dapAn: 0, giaiThich: "Na nhường electron cho Cl tạo ion Na⁺ và Cl⁻: liên kết ion." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về đơn chất và hợp chất:", y: [
      { noiDung: "Đơn chất được tạo nên từ một nguyên tố hóa học.", dung: true },
      { noiDung: "Hợp chất được tạo nên từ hai nguyên tố hóa học trở lên.", dung: true },
      { noiDung: "Khí oxi O₂ là hợp chất.", dung: false },
      { noiDung: "Nước H₂O là đơn chất.", dung: false }
    ], giaiThich: "O₂ chỉ có nguyên tố oxi → đơn chất; H₂O gồm H và O → hợp chất." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về liên kết hóa học:", y: [
      { noiDung: "Liên kết cộng hóa trị hình thành do các nguyên tử dùng chung electron.", dung: true },
      { noiDung: "Liên kết ion hình thành do lực hút giữa ion dương và ion âm.", dung: true },
      { noiDung: "Trong NaCl, nguyên tử natri nhận electron.", dung: false },
      { noiDung: "NaCl là hợp chất có liên kết cộng hóa trị.", dung: false }
    ], giaiThich: "Na nhường electron tạo Na⁺; NaCl là hợp chất ion." },
    { loai: 'traloingan', cauHoi: "Khối lượng phân tử của O₂ (O = 16) bằng bao nhiêu amu? (nhập số)", dapAnChapNhan: ["32"], giaiThich: "2 × 16 = 32." },
    { loai: 'traloingan', cauHoi: "Khối lượng phân tử của CH₄ (C = 12, H = 1) bằng bao nhiêu amu? (nhập số)", dapAnChapNhan: ["16"], giaiThich: "12 + 4×1 = 16." }
  ],
  tuLuan: [
    { de: "Tính khối lượng phân tử của: a) NH₃ (N = 14, H = 1); b) CaCO₃ (Ca = 40, C = 12, O = 16); c) H₂SO₄ (H = 1, S = 32, O = 16).", loiGiai: "a) NH₃ = 14 + 3×1 = 17 amu.\nb) CaCO₃ = 40 + 12 + 3×16 = 100 amu.\nc) H₂SO₄ = 2×1 + 32 + 4×16 = 98 amu." },
    { de: "Phân loại các chất sau thành đơn chất và hợp chất: Cl₂, NaCl, Fe, CH₄, N₂, H₂O. Cho biết loại liên kết trong NaCl và H₂O.", loiGiai: "• Đơn chất: Cl₂, Fe, N₂.\n• Hợp chất: NaCl, CH₄, H₂O.\n• NaCl: liên kết ion (kim loại + phi kim).\n• H₂O: liên kết cộng hóa trị (phi kim + phi kim, dùng chung electron)." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b07', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Hóa học: Phân tử, liên kết hóa học', tenBai: 'Bài 7. Hóa trị và công thức hóa học', youtube: 'https://www.youtube.com/watch?v=M3kP9svb86M',
  lyThuyet: [
    { truoc: "Hóa trị là gì?", sau: "Hóa trị là con số biểu thị khả năng liên kết của nguyên tử nguyên tố này với nguyên tử nguyên tố khác.\nQuy ước: hiđro (H) có hóa trị I, oxi (O) có hóa trị II." },
    { truoc: "Hóa trị của một số nguyên tố thường gặp?", sau: "Na, K, Cl (trong HCl): I · Mg, Ca, Zn: II · Al: III · C (trong CO₂): IV.\nMột số nguyên tố có nhiều hóa trị, ví dụ Fe có hóa trị II hoặc III." },
    { truoc: "Công thức hóa học cho biết những gì?", sau: "• Đơn chất: kim loại và một số phi kim rắn viết bằng kí hiệu (Fe, C); các khí thường là phân tử hai nguyên tử (H₂, O₂, N₂, Cl₂).\n• Hợp chất: gồm kí hiệu các nguyên tố và chỉ số (H₂O, CO₂, NaCl).\nCho biết nguyên tố nào tạo nên chất, số nguyên tử mỗi nguyên tố và khối lượng phân tử." },
    { truoc: "Quy tắc hóa trị?", sau: "Với hợp chất AₓBᵧ (A hóa trị a, B hóa trị b): x × a = y × b.\nVD: Al₂O₃: 2 × III = 3 × II (= 6)." },
    { truoc: "Cách lập công thức hóa học của hợp chất?", sau: "Viết kí hiệu A, B → ghi hóa trị → chọn x, y nhỏ nhất thỏa x × a = y × b.\nVD: Al (III) và O (II): x/y = II/III = 2/3 → Al₂O₃.\nCa (II) và Cl (I): CaCl₂." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Hóa trị của nguyên tố H là:", phuongAn: ["I", "II", "III", "IV"], dapAn: 0, giaiThich: "Quy ước H có hóa trị I." },
    { loai: 'chon', cauHoi: "Hóa trị của Al trong Al₂O₃ (O hóa trị II) là:", phuongAn: ["II", "I", "IV", "III"], dapAn: 3, giaiThich: "2 × a = 3 × II = 6 → a = III." },
    { loai: 'chon', cauHoi: "Công thức đúng của magie oxit (Mg hóa trị II, O hóa trị II) là:", phuongAn: ["Mg₂O", "MgO₂", "MgO", "Mg₂O₂"], dapAn: 2, giaiThich: "Hóa trị bằng nhau nên x = y = 1: MgO." },
    { loai: 'chon', cauHoi: "Công thức đúng của hợp chất gồm Na (hóa trị I) và O (hóa trị II) là:", phuongAn: ["NaO", "Na₂O", "NaO₂", "Na₂O₂"], dapAn: 1, giaiThich: "x × I = y × II → x = 2, y = 1: Na₂O." },
    { loai: 'chon', cauHoi: "Hóa trị của C trong CO₂ (O hóa trị II) là:", phuongAn: ["IV", "II", "III", "I"], dapAn: 0, giaiThich: "1 × a = 2 × II = 4 → a = IV." },
    { loai: 'chon', cauHoi: "Hóa trị của Fe trong Fe₂O₃ (O hóa trị II) là:", phuongAn: ["II", "I", "III", "IV"], dapAn: 2, giaiThich: "2 × a = 3 × II = 6 → a = III." },
    { loai: 'dungsai', cauDan: "Xét các công thức hóa học:", y: [
      { noiDung: "Trong H₂O, H có hóa trị I và O có hóa trị II.", dung: true },
      { noiDung: "CaO là công thức đúng của canxi oxit (Ca hóa trị II).", dung: true },
      { noiDung: "Trong CaCl₂, Ca có hóa trị II (Cl hóa trị I).", dung: true },
      { noiDung: "NaCl₂ là công thức đúng của natri clorua.", dung: false }
    ], giaiThich: "Na và Cl đều hóa trị I nên công thức đúng là NaCl." },
    { loai: 'dungsai', cauDan: "Xét quy tắc hóa trị và công thức hóa học:", y: [
      { noiDung: "Với AₓBᵧ, ta có x × a = y × b.", dung: true },
      { noiDung: "Trong Al₂O₃ có 2 × III = 3 × II.", dung: true },
      { noiDung: "Công thức CO₂ cho biết phân tử có 1 nguyên tử C và 2 nguyên tử O.", dung: true },
      { noiDung: "Công thức H₂O cho biết phân tử có 1 nguyên tử H.", dung: false }
    ], giaiThich: "H₂O có 2 nguyên tử H và 1 nguyên tử O." },
    { loai: 'traloingan', cauHoi: "Hóa trị của S trong SO₂ (O hóa trị II) là bao nhiêu? (nhập số, ví dụ 4 hoặc IV)", dapAnChapNhan: ["iv", "4"], giaiThich: "1 × a = 2 × II → a = IV." },
    { loai: 'traloingan', cauHoi: "Hóa trị của N trong NH₃ (H hóa trị I) là bao nhiêu? (nhập số, ví dụ 3 hoặc III)", dapAnChapNhan: ["iii", "3"], giaiThich: "1 × a = 3 × I → a = III." }
  ],
  tuLuan: [
    { de: "Lập công thức hóa học của hợp chất tạo bởi: a) K (I) và O (II); b) Ca (II) và Cl (I); c) Al (III) và Cl (I); d) Zn (II) và O (II).", loiGiai: "a) x × I = y × II → x = 2, y = 1: K₂O.\nb) x × II = y × I → x = 1, y = 2: CaCl₂.\nc) x × III = y × I → x = 1, y = 3: AlCl₃.\nd) Hóa trị bằng nhau: ZnO." },
    { de: "Tính hóa trị của nguyên tố: a) Fe trong FeCl₃ (Cl hóa trị I); b) Cu trong CuO (O hóa trị II); c) P trong P₂O₅ (O hóa trị II).", loiGiai: "a) 1 × a = 3 × I → a = III. Fe hóa trị III.\nb) 1 × a = 1 × II → a = II. Cu hóa trị II.\nc) 2 × a = 5 × II = 10 → a = V. P hóa trị V." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b08', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Vật lí: Tốc độ', tenBai: 'Bài 8–9. Tốc độ chuyển động; Đo tốc độ', youtube: 'https://www.youtube.com/watch?v=7MI89nnOT8U',
  lyThuyet: [
    { truoc: "Tốc độ cho biết điều gì? Công thức?", sau: "Tốc độ cho biết mức độ nhanh hay chậm của chuyển động, được xác định bằng quãng đường đi được trong một đơn vị thời gian.\nv = s / t (s: quãng đường, t: thời gian)." },
    { truoc: "Đơn vị của tốc độ và cách đổi?", sau: "Đơn vị thường dùng: m/s (hệ SI), km/h.\n1 m/s = 3,6 km/h.\nVD: 36 km/h = 10 m/s; 72 km/h = 20 m/s." },
    { truoc: "Tính quãng đường và thời gian?", sau: "s = v × t và t = s / v.\nVD: xe đi với v = 50 km/h trong 3 giờ thì s = 50 × 3 = 150 km." },
    { truoc: "So sánh nhanh – chậm?", sau: "Đưa các tốc độ về cùng đơn vị rồi so sánh. Vật có tốc độ lớn hơn thì chuyển động nhanh hơn." },
    { truoc: "Cách đo tốc độ trong phòng thí nghiệm?", sau: "Đo quãng đường s bằng thước và đo thời gian t bằng đồng hồ bấm giây hoặc đồng hồ đo thời gian hiện số kết hợp cổng quang điện; rồi tính v = s / t.\nNgoài đường có thể dùng thiết bị bắn tốc độ." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Công thức tính tốc độ là:", phuongAn: ["v = s × t", "v = s / t", "v = t / s", "v = s + t"], dapAn: 1, giaiThich: "Tốc độ bằng quãng đường chia thời gian: v = s / t." },
    { loai: 'chon', cauHoi: "Tốc độ 36 km/h bằng:", phuongAn: ["10 m/s", "36 m/s", "3,6 m/s", "100 m/s"], dapAn: 0, giaiThich: "36 : 3,6 = 10 m/s." },
    { loai: 'chon', cauHoi: "Một xe đi 120 km trong 2 giờ. Tốc độ của xe là:", phuongAn: ["240 km/h", "118 km/h", "60 km/h", "122 km/h"], dapAn: 2, giaiThich: "v = 120 : 2 = 60 km/h." },
    { loai: 'chon', cauHoi: "Đơn vị tốc độ trong hệ SI là:", phuongAn: ["km/h", "m/s", "cm/s", "km/s"], dapAn: 1, giaiThich: "Đơn vị SI của tốc độ là mét trên giây (m/s)." },
    { loai: 'chon', cauHoi: "Một người chạy 100 m hết 20 s. Tốc độ của người đó là:", phuongAn: ["5 m/s", "20 m/s", "0,2 m/s", "120 m/s"], dapAn: 0, giaiThich: "v = 100 : 20 = 5 m/s." },
    { loai: 'chon', cauHoi: "Dụng cụ nào dùng để đo thời gian chuyển động chính xác khi làm thí nghiệm ở trường?", phuongAn: ["Cân", "Nhiệt kế", "Thước cuộn", "Đồng hồ đo thời gian hiện số"], dapAn: 3, giaiThich: "Đồng hồ đo thời gian (thường kết hợp cổng quang điện) đo được thời gian chính xác." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về tốc độ:", y: [
      { noiDung: "Vật có tốc độ lớn hơn thì chuyển động nhanh hơn.", dung: true },
      { noiDung: "10 m/s bằng 36 km/h.", dung: true },
      { noiDung: "Tốc độ cho biết quãng đường đi được trong một đơn vị thời gian.", dung: true },
      { noiDung: "Tốc độ được tính bằng quãng đường nhân với thời gian.", dung: false }
    ], giaiThich: "Tốc độ = quãng đường chia thời gian." },
    { loai: 'dungsai', cauDan: "Xe A đi 54 km trong 1,5 giờ. Xe B chạy với tốc độ 20 m/s. Xét các phát biểu:", y: [
      { noiDung: "Tốc độ xe A là 36 km/h.", dung: true },
      { noiDung: "Tốc độ xe B là 72 km/h.", dung: true },
      { noiDung: "Xe A nhanh hơn xe B.", dung: false },
      { noiDung: "Trong 2 giờ, xe B đi được 144 km.", dung: true }
    ], giaiThich: "A: 54 : 1,5 = 36 km/h. B: 20 × 3,6 = 72 km/h → B nhanh hơn; 72 × 2 = 144 km." },
    { loai: 'traloingan', cauHoi: "Đổi 72 km/h ra m/s. (nhập số)", dapAnChapNhan: ["20"], giaiThich: "72 : 3,6 = 20 m/s." },
    { loai: 'traloingan', cauHoi: "Ô tô đi với tốc độ 50 km/h trong 3 giờ. Quãng đường đi được là bao nhiêu km? (nhập số)", dapAnChapNhan: ["150"], giaiThich: "s = 50 × 3 = 150 km." }
  ],
  tuLuan: [
    { de: "Một xe đạp đi được 27 km trong 1,5 giờ. a) Tính tốc độ của xe theo km/h. b) Đổi tốc độ đó ra m/s.", loiGiai: "a) v = s / t = 27 : 1,5 = 18 km/h.\nb) 18 km/h = 18 : 3,6 = 5 m/s." },
    { de: "Mô tả cách đo tốc độ của một viên bi lăn trên máng nghiêng: nêu dụng cụ, các bước và công thức tính.", loiGiai: "• Dụng cụ: máng nghiêng, viên bi, thước đo chiều dài, đồng hồ bấm giây (hoặc đồng hồ đo thời gian hiện số).\n• Các bước: (1) đo quãng đường s mà bi lăn trên máng; (2) thả bi, đo thời gian t bi đi hết quãng đường đó; (3) lặp lại vài lần lấy giá trị trung bình của t.\n• Công thức: v = s / t." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b10', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Vật lí: Tốc độ', tenBai: 'Bài 10–11. Đồ thị quãng đường – thời gian; Tốc độ và an toàn giao thông', youtube: 'https://www.youtube.com/watch?v=eHOB5Vc_MVk',
  lyThuyet: [
    { truoc: "Đồ thị quãng đường – thời gian vẽ thế nào?", sau: "Trục ngang biểu diễn thời gian t, trục dọc biểu diễn quãng đường s. Mỗi điểm trên đồ thị cho biết ở thời điểm t vật đã đi được quãng đường s." },
    { truoc: "Đọc đồ thị: vật đứng yên và vật chuyển động?", sau: "• Đoạn nằm ngang (s không đổi theo t): vật đứng yên.\n• Đoạn thẳng xiên lên: quãng đường tăng đều theo thời gian → vật chuyển động với tốc độ không đổi.\n• Đoạn xiên càng dốc thì tốc độ càng lớn." },
    { truoc: "Tính tốc độ từ đồ thị?", sau: "Lấy một điểm trên đoạn xiên: v = s / t.\nVD: đoạn thẳng qua gốc tọa độ và điểm (t = 2 s; s = 10 m) → v = 10 : 2 = 5 m/s." },
    { truoc: "Vì sao tốc độ lớn gây nguy hiểm?", sau: "Tốc độ càng lớn thì quãng đường xe đi thêm sau khi phanh càng dài, khó dừng kịp; va chạm gây hậu quả nghiêm trọng hơn." },
    { truoc: "Một số quy tắc an toàn giao thông?", sau: "• Tuân thủ tốc độ tối đa trên biển báo.\n• Giữ khoảng cách an toàn với xe phía trước.\n• Đội mũ bảo hiểm khi đi xe máy; thắt dây an toàn khi đi ô tô.\n• Không uống rượu bia khi lái xe, không dùng điện thoại khi lái xe." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Trên đồ thị quãng đường – thời gian, đoạn thẳng nằm ngang cho biết vật:", phuongAn: ["chuyển động nhanh dần", "chuyển động đều", "đứng yên", "đang quay lại"], dapAn: 2, giaiThich: "Quãng đường không đổi theo thời gian nên vật đứng yên." },
    { loai: 'chon', cauHoi: "Đồ thị quãng đường – thời gian là đoạn thẳng xiên lên qua gốc tọa độ cho biết vật:", phuongAn: ["đứng yên", "chuyển động thẳng với tốc độ không đổi", "đang quay lại", "chuyển động chậm dần"], dapAn: 1, giaiThich: "Quãng đường tăng đều theo thời gian → tốc độ không đổi." },
    { loai: 'chon', cauHoi: "Đồ thị là đoạn thẳng qua gốc tọa độ và qua điểm (t = 2 s; s = 10 m). Tốc độ của vật là:", phuongAn: ["5 m/s", "20 m/s", "12 m/s", "8 m/s"], dapAn: 0, giaiThich: "v = 10 : 2 = 5 m/s." },
    { loai: 'chon', cauHoi: "Hành động nào đảm bảo an toàn khi đi xe máy?", phuongAn: ["Phóng nhanh", "Vượt đèn đỏ", "Dùng điện thoại khi lái xe", "Đội mũ bảo hiểm đúng quy định"], dapAn: 3, giaiThich: "Đội mũ bảo hiểm giúp bảo vệ đầu khi xảy ra va chạm." },
    { loai: 'chon', cauHoi: "Tốc độ xe càng lớn thì quãng đường xe đi thêm sau khi phanh:", phuongAn: ["càng ngắn", "không đổi", "càng dài", "bằng 0"], dapAn: 2, giaiThich: "Tốc độ lớn khó dừng, quãng đường phanh dài hơn." },
    { loai: 'chon', cauHoi: "Hành vi nào làm tăng nguy cơ tai nạn giao thông?", phuongAn: ["Đội mũ bảo hiểm", "Uống rượu bia rồi lái xe", "Giữ khoảng cách an toàn", "Đi đúng làn đường"], dapAn: 1, giaiThich: "Rượu bia làm giảm khả năng phản ứng và tập trung." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về đồ thị quãng đường – thời gian:", y: [
      { noiDung: "Đoạn thẳng nằm ngang cho biết vật đứng yên.", dung: true },
      { noiDung: "Đoạn thẳng xiên lên cho biết quãng đường tăng theo thời gian.", dung: true },
      { noiDung: "Đoạn xiên dốc hơn ứng với tốc độ lớn hơn.", dung: true },
      { noiDung: "Đoạn thẳng nằm ngang cho biết vật chuyển động rất nhanh.", dung: false }
    ], giaiThich: "Đoạn nằm ngang: vật không đi thêm quãng đường nào, tức đứng yên." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về an toàn giao thông:", y: [
      { noiDung: "Thắt dây an toàn giúp giảm chấn thương khi xảy ra va chạm.", dung: true },
      { noiDung: "Giữ khoảng cách an toàn giúp có đủ thời gian và quãng đường để phanh.", dung: true },
      { noiDung: "Chạy quá tốc độ quy định không ảnh hưởng đến an toàn.", dung: false },
      { noiDung: "Dùng điện thoại khi lái xe giúp tăng sự tập trung.", dung: false }
    ], giaiThich: "Chạy quá tốc độ và dùng điện thoại khi lái xe đều làm tăng nguy cơ tai nạn." },
    { loai: 'traloingan', cauHoi: "Đồ thị là đoạn thẳng qua gốc tọa độ và qua điểm (t = 4 s; s = 20 m). Tốc độ của vật là bao nhiêu m/s? (nhập số)", dapAnChapNhan: ["5"], giaiThich: "v = 20 : 4 = 5 m/s." },
    { loai: 'traloingan', cauHoi: "Khi vật đứng yên, trên đồ thị quãng đường – thời gian ta thấy đoạn thẳng nằm ngang hay xiên? (nhập: nằm ngang hoặc xiên)", dapAnChapNhan: ["nằm ngang", "nam ngang"], giaiThich: "Vật đứng yên thì s không đổi: đoạn nằm ngang." }
  ],
  tuLuan: [
    { de: "Một vật chuyển động có quãng đường s theo thời gian t như sau: từ 0 đến 2 s, s tăng từ 0 đến 10 m; từ 2 s đến 5 s, s giữ nguyên 10 m; từ 5 s đến 7 s, s tăng từ 10 m đến 30 m (mỗi giai đoạn là đoạn thẳng). Tính tốc độ của vật ở mỗi giai đoạn và nêu nhận xét.", loiGiai: "• 0–2 s: v = 10 : 2 = 5 m/s.\n• 2–5 s: s không đổi → vật đứng yên, v = 0.\n• 5–7 s: v = (30 − 10) : 2 = 10 m/s.\nNhận xét: vật chuyển động, dừng lại, rồi chuyển động nhanh hơn trước (giai đoạn cuối dốc hơn)." },
    { de: "Nêu ít nhất 4 biện pháp để đảm bảo an toàn giao thông và giải thích vì sao tốc độ cao nguy hiểm.", loiGiai: "Biện pháp: tuân thủ tốc độ tối đa; giữ khoảng cách an toàn; đội mũ bảo hiểm/thắt dây an toàn; không uống rượu bia, không dùng điện thoại khi lái xe; tuân thủ đèn tín hiệu.\nTốc độ cao nguy hiểm vì quãng đường phanh dài, người lái khó xử lí kịp tình huống và hậu quả va chạm nặng hơn." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b12', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Vật lí: Âm thanh', tenBai: 'Bài 12–13. Sóng âm; Độ to và độ cao của âm', youtube: 'https://www.youtube.com/watch?v=gr0I_2EjIh8',
  lyThuyet: [
    { truoc: "Âm thanh được tạo ra như thế nào?", sau: "Âm thanh do các vật dao động phát ra. Vật phát ra âm gọi là nguồn âm. Dao động là chuyển động qua lại quanh một vị trí cân bằng." },
    { truoc: "Sóng âm truyền qua những môi trường nào?", sau: "Sóng âm truyền được qua chất rắn, chất lỏng và chất khí; không truyền được trong chân không.\nNhìn chung âm truyền nhanh nhất trong chất rắn, rồi đến chất lỏng, chậm nhất trong chất khí. Trong không khí, tốc độ truyền âm khoảng 340 m/s." },
    { truoc: "Tần số là gì? Độ cao của âm?", sau: "Tần số là số dao động trong một giây, đơn vị héc (Hz).\nTần số càng lớn, âm càng cao (bổng); tần số càng nhỏ, âm càng thấp (trầm)." },
    { truoc: "Biên độ và độ to của âm?", sau: "Biên độ dao động là độ lệch lớn nhất của vật so với vị trí cân bằng.\nBiên độ càng lớn, âm càng to. Độ to của âm đo bằng đơn vị đêxiben (dB)." },
    { truoc: "Phạm vi nghe được của tai người?", sau: "Tai người nghe được âm có tần số từ khoảng 20 Hz đến 20 000 Hz.\nÂm dưới 20 Hz là hạ âm; âm trên 20 000 Hz là siêu âm." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Âm thanh được tạo ra khi:", phuongAn: ["vật đứng yên", "vật dao động", "vật nóng lên", "vật bị nén"], dapAn: 1, giaiThich: "Nguồn âm là vật dao động." },
    { loai: 'chon', cauHoi: "Âm KHÔNG truyền được trong:", phuongAn: ["chất rắn", "chất lỏng", "chất khí", "chân không"], dapAn: 3, giaiThich: "Sóng âm cần môi trường vật chất; không truyền trong chân không." },
    { loai: 'chon', cauHoi: "Đơn vị của tần số là:", phuongAn: ["Hz", "dB", "m/s", "kg"], dapAn: 0, giaiThich: "Tần số đo bằng héc (Hz)." },
    { loai: 'chon', cauHoi: "Âm có tần số càng lớn thì:", phuongAn: ["càng trầm", "càng nhỏ", "càng cao (bổng)", "càng yếu"], dapAn: 2, giaiThich: "Tần số lớn → âm cao." },
    { loai: 'chon', cauHoi: "Biên độ dao động của nguồn âm càng lớn thì âm:", phuongAn: ["càng to", "càng nhỏ", "càng trầm", "càng bổng"], dapAn: 0, giaiThich: "Biên độ lớn → âm to." },
    { loai: 'chon', cauHoi: "Tai người bình thường nghe được âm có tần số trong khoảng:", phuongAn: ["trên 20 000 Hz", "dưới 20 Hz", "từ 1 Hz đến 100 Hz", "từ 20 Hz đến 20 000 Hz"], dapAn: 3, giaiThich: "Phạm vi nghe được: khoảng 20 Hz đến 20 000 Hz." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về sự truyền âm:", y: [
      { noiDung: "Âm truyền được qua nước.", dung: true },
      { noiDung: "Âm truyền được trong chân không.", dung: false },
      { noiDung: "Tốc độ truyền âm trong không khí khoảng 340 m/s.", dung: true },
      { noiDung: "Âm truyền trong không khí nhanh hơn trong thép.", dung: false }
    ], giaiThich: "Âm truyền trong chất rắn (thép) nhanh hơn trong không khí; không truyền trong chân không." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về độ to và độ cao của âm:", y: [
      { noiDung: "Tần số lớn thì âm cao.", dung: true },
      { noiDung: "Biên độ lớn thì âm to.", dung: true },
      { noiDung: "Đơn vị đo độ to của âm là Hz.", dung: false },
      { noiDung: "Âm trầm có tần số lớn.", dung: false }
    ], giaiThich: "Độ to đo bằng dB; âm trầm có tần số nhỏ." },
    { loai: 'traloingan', cauHoi: "Đơn vị đo độ to của âm là gì? (viết tắt hoặc tên đầy đủ)", dapAnChapNhan: ["db", "đêxiben", "decibel", "dexiben"], giaiThich: "Độ to đo bằng đêxiben (dB)." },
    { loai: 'traloingan', cauHoi: "Một vật thực hiện 200 dao động trong 2 giây. Tần số của vật là bao nhiêu Hz? (nhập số)", dapAnChapNhan: ["100"], giaiThich: "200 : 2 = 100 Hz." }
  ],
  tuLuan: [
    { de: "Giải thích: a) vì sao khi gảy mạnh dây đàn ghi-ta thì nghe âm to hơn? b) vì sao khi bấm cho dây ngắn lại thì âm cao hơn?", loiGiai: "a) Gảy mạnh làm dây dao động với biên độ lớn hơn nên âm phát ra to hơn.\nb) Dây ngắn dao động nhanh hơn, tức tần số lớn hơn, nên âm cao (bổng) hơn." },
    { de: "Vật A thực hiện 600 dao động trong 1 phút; vật B thực hiện 3000 dao động trong 10 giây. Tính tần số mỗi vật, cho biết vật nào phát ra âm cao hơn và tai người có nghe được âm của vật A không?", loiGiai: "• Vật A: 600 : 60 = 10 Hz.\n• Vật B: 3000 : 10 = 300 Hz.\nVật B có tần số lớn hơn nên âm cao hơn.\nTần số của A là 10 Hz, nhỏ hơn 20 Hz (hạ âm) nên tai người không nghe được." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b14', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Vật lí: Âm thanh', tenBai: 'Bài 14. Phản xạ âm, chống ô nhiễm tiếng ồn', youtube: 'https://www.youtube.com/watch?v=D_FPD2fYMv4',
  lyThuyet: [
    { truoc: "Phản xạ âm và tiếng vang là gì?", sau: "Âm gặp mặt chắn thì bị dội lại, gọi là phản xạ âm. Âm phản xạ nghe được cách âm trực tiếp ít nhất 1/15 giây gọi là tiếng vang." },
    { truoc: "Vật phản xạ âm tốt và vật phản xạ âm kém?", sau: "• Phản xạ âm tốt: vật cứng, bề mặt nhẵn (tường gạch, bê tông, kính, đá hoa).\n• Phản xạ âm kém (hấp thụ âm tốt): vật mềm, xốp, bề mặt gồ ghề (bông, mút xốp, thảm, rèm nhung)." },
    { truoc: "Ứng dụng của phản xạ âm?", sau: "Đo độ sâu đáy biển bằng thiết bị phát siêu âm (sonar): d = v × t / 2 (t là thời gian từ lúc phát đến lúc nhận âm phản xạ).\nVD: v = 1500 m/s, t = 2 s → d = 1500 × 2 / 2 = 1500 m." },
    { truoc: "Ô nhiễm tiếng ồn là gì?", sau: "Là tiếng ồn to, kéo dài, gây khó chịu và ảnh hưởng xấu đến sức khỏe, sinh hoạt của con người." },
    { truoc: "Các biện pháp chống ô nhiễm tiếng ồn?", sau: "• Giảm ở nguồn (lắp bộ giảm thanh, giảm âm lượng thiết bị).\n• Ngăn đường truyền (tường cách âm, trồng cây xanh).\n• Bảo vệ tai (nút tai, chụp tai chống ồn)." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Tiếng vang là âm phản xạ nghe được cách âm trực tiếp ít nhất:", phuongAn: ["1/15 giây", "1 giây", "1/100 giây", "10 giây"], dapAn: 0, giaiThich: "Điều kiện nghe tiếng vang: âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây." },
    { loai: 'chon', cauHoi: "Vật nào phản xạ âm tốt?", phuongAn: ["Miếng bọt biển", "Tấm thảm", "Rèm nhung", "Tường gạch nhẵn"], dapAn: 3, giaiThich: "Vật cứng, nhẵn phản xạ âm tốt." },
    { loai: 'chon', cauHoi: "Vật nào hấp thụ âm tốt (phản xạ âm kém)?", phuongAn: ["Mặt kính", "Tấm mút xốp", "Tường bê tông nhẵn", "Sàn đá hoa"], dapAn: 1, giaiThich: "Vật mềm, xốp hấp thụ âm tốt." },
    { loai: 'chon', cauHoi: "Biện pháp nào chống ô nhiễm tiếng ồn bằng cách giảm tiếng ồn ở nguồn?", phuongAn: ["Trồng cây xanh", "Làm tường cách âm", "Lắp bộ giảm thanh cho máy", "Đeo nút tai"], dapAn: 2, giaiThich: "Lắp bộ giảm thanh làm máy phát ra tiếng ồn nhỏ hơn ngay tại nguồn." },
    { loai: 'chon', cauHoi: "Khi nào được coi là có ô nhiễm tiếng ồn?", phuongAn: ["Tiếng ồn to, kéo dài, gây khó chịu và ảnh hưởng sức khỏe", "Có tiếng chim hót", "Thư viện yên tĩnh", "Nhạc nhẹ ở âm lượng nhỏ"], dapAn: 0, giaiThich: "Ô nhiễm tiếng ồn là tiếng ồn to, kéo dài, ảnh hưởng xấu đến con người." },
    { loai: 'chon', cauHoi: "Tàu phát siêu âm xuống đáy biển, sau 2 s thu được âm phản xạ. Tốc độ âm trong nước là 1500 m/s. Độ sâu của biển là:", phuongAn: ["3000 m", "1500 m", "750 m", "6000 m"], dapAn: 1, giaiThich: "d = v × t / 2 = 1500 × 2 / 2 = 1500 m." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về phản xạ âm:", y: [
      { noiDung: "Tiếng vang là âm phản xạ nghe rõ tách biệt khỏi âm trực tiếp.", dung: true },
      { noiDung: "Phòng càng nhiều vật mềm, xốp thì tiếng vang càng rõ.", dung: false },
      { noiDung: "Bề mặt cứng, nhẵn phản xạ âm tốt.", dung: true },
      { noiDung: "Rèm nhung và thảm phản xạ âm rất tốt.", dung: false }
    ], giaiThich: "Vật mềm, xốp hấp thụ âm nên làm giảm tiếng vang." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về chống ô nhiễm tiếng ồn:", y: [
      { noiDung: "Trồng cây xanh dọc đường giúp giảm tiếng ồn.", dung: true },
      { noiDung: "Đeo nút tai là biện pháp bảo vệ tai khỏi tiếng ồn.", dung: true },
      { noiDung: "Mở nhạc rất to vào ban đêm không ảnh hưởng đến hàng xóm.", dung: false },
      { noiDung: "Ô nhiễm tiếng ồn không ảnh hưởng đến giấc ngủ.", dung: false }
    ], giaiThich: "Tiếng ồn to, kéo dài làm khó chịu, mất ngủ, ảnh hưởng sức khỏe." },
    { loai: 'traloingan', cauHoi: "Tàu phát siêu âm xuống đáy biển, sau 4 s thu được âm phản xạ. Tốc độ âm trong nước là 1500 m/s. Độ sâu là bao nhiêu mét? (nhập số)", dapAnChapNhan: ["3000"], giaiThich: "d = 1500 × 4 / 2 = 3000 m." },
    { loai: 'traloingan', cauHoi: "Hiện tượng âm dội lại khi gặp mặt chắn gọi là gì? (nhập 2 từ)", dapAnChapNhan: ["phản xạ âm", "phan xa am"], giaiThich: "Đó là phản xạ âm." }
  ],
  tuLuan: [
    { de: "Giải thích vì sao khi nói to trong một căn phòng lớn, trống, tường nhẵn ta nghe thấy tiếng vang; còn trong phòng có trải thảm và treo rèm dày thì tiếng vang giảm đi.", loiGiai: "Phòng trống, tường nhẵn, cứng phản xạ âm tốt nên âm phản xạ trở lại tai rõ, đến sau âm trực tiếp đủ lâu → nghe tiếng vang.\nThảm và rèm dày mềm, xốp nên hấp thụ phần lớn âm, âm phản xạ yếu đi nên tiếng vang giảm." },
    { de: "Nêu 3 biện pháp chống ô nhiễm tiếng ồn cho nơi em ở, mỗi biện pháp thuộc một nhóm: giảm tiếng ồn ở nguồn, ngăn đường truyền âm, bảo vệ tai.", loiGiai: "• Giảm ở nguồn: giảm âm lượng loa, tivi; bảo dưỡng xe để máy chạy êm.\n• Ngăn đường truyền: trồng cây xanh, làm tường hoặc cửa cách âm.\n• Bảo vệ tai: dùng nút tai, chụp tai chống ồn khi ở nơi quá ồn." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b15', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Vật lí: Ánh sáng', tenBai: 'Bài 15–16. Ánh sáng, tia sáng, vùng tối; Sự phản xạ ánh sáng', youtube: 'https://www.youtube.com/watch?v=xdGv-Cwxhp4',
  lyThuyet: [
    { truoc: "Khi nào ta nhìn thấy một vật?", sau: "Ta nhìn thấy vật khi có ánh sáng từ vật đó truyền vào mắt.\nNguồn sáng: vật tự phát ra ánh sáng (Mặt Trời, bóng đèn đang sáng). Mặt Trăng không tự phát sáng mà hắt lại ánh sáng Mặt Trời." },
    { truoc: "Tia sáng, chùm sáng, và đường truyền của ánh sáng?", sau: "Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường thẳng.\nTia sáng: đường thẳng có mũi tên chỉ hướng. Chùm sáng gồm nhiều tia sáng (song song, hội tụ, phân kì)." },
    { truoc: "Vùng tối, nhật thực, nguyệt thực?", sau: "Vùng tối là vùng không nhận được ánh sáng từ nguồn sáng do bị vật cản chặn.\n• Nhật thực: Mặt Trăng nằm giữa Mặt Trời và Trái Đất.\n• Nguyệt thực: Trái Đất nằm giữa Mặt Trời và Mặt Trăng." },
    { truoc: "Hiện tượng phản xạ ánh sáng?", sau: "Ánh sáng gặp mặt gương (hoặc bề mặt nhẵn) thì bị hắt lại theo hướng khác.\nCác khái niệm: tia tới (SI), tia phản xạ (IR), pháp tuyến IN (vuông góc với mặt gương tại điểm tới I)." },
    { truoc: "Định luật phản xạ ánh sáng?", sau: "• Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến.\n• Góc phản xạ bằng góc tới (i′ = i).\nGóc tới là góc giữa tia tới và pháp tuyến." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Ta nhìn thấy một vật khi:", phuongAn: ["vật ở gần mắt", "có ánh sáng từ vật truyền vào mắt", "vật có màu sáng", "mắt nhắm lại"], dapAn: 1, giaiThich: "Phải có ánh sáng từ vật truyền vào mắt ta." },
    { loai: 'chon', cauHoi: "Vật nào sau đây là nguồn sáng?", phuongAn: ["Mặt Trăng", "Quyển sách", "Mặt Trời", "Chiếc gương"], dapAn: 2, giaiThich: "Mặt Trời tự phát ra ánh sáng." },
    { loai: 'chon', cauHoi: "Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo:", phuongAn: ["đường thẳng", "đường cong", "đường gấp khúc", "vòng tròn"], dapAn: 0, giaiThich: "Ánh sáng truyền theo đường thẳng." },
    { loai: 'chon', cauHoi: "Nhật thực xảy ra khi:", phuongAn: ["Trái Đất nằm giữa Mặt Trời và Mặt Trăng", "Mặt Trời nằm giữa Trái Đất và Mặt Trăng", "Trái Đất quay quanh trục của nó", "Mặt Trăng nằm giữa Mặt Trời và Trái Đất"], dapAn: 3, giaiThich: "Mặt Trăng che khuất Mặt Trời nên ở vùng tối trên Trái Đất ta thấy nhật thực." },
    { loai: 'chon', cauHoi: "Theo định luật phản xạ ánh sáng, góc phản xạ:", phuongAn: ["lớn hơn góc tới", "nhỏ hơn góc tới", "bằng góc tới", "luôn bằng 90°"], dapAn: 2, giaiThich: "Góc phản xạ bằng góc tới." },
    { loai: 'chon', cauHoi: "Góc tới là góc tạo bởi:", phuongAn: ["tia tới và mặt gương", "tia tới và pháp tuyến", "tia phản xạ và mặt gương", "hai pháp tuyến"], dapAn: 1, giaiThich: "Góc tới là góc giữa tia tới và pháp tuyến." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về nguồn sáng, nhật thực, nguyệt thực:", y: [
      { noiDung: "Mặt Trời là nguồn sáng.", dung: true },
      { noiDung: "Mặt Trăng tự phát ra ánh sáng.", dung: false },
      { noiDung: "Nguyệt thực xảy ra khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng.", dung: true },
      { noiDung: "Vùng tối là vùng nhận được đầy đủ ánh sáng từ nguồn.", dung: false }
    ], giaiThich: "Mặt Trăng hắt lại ánh sáng Mặt Trời; vùng tối không nhận được ánh sáng từ nguồn." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu về phản xạ ánh sáng:", y: [
      { noiDung: "Tia tới, tia phản xạ và pháp tuyến cùng nằm trong một mặt phẳng.", dung: true },
      { noiDung: "Nếu góc tới bằng 30° thì góc phản xạ bằng 30°.", dung: true },
      { noiDung: "Góc phản xạ luôn lớn hơn góc tới.", dung: false },
      { noiDung: "Pháp tuyến là đường song song với mặt gương.", dung: false }
    ], giaiThich: "Pháp tuyến vuông góc với mặt gương; góc phản xạ bằng góc tới." },
    { loai: 'traloingan', cauHoi: "Góc tới bằng 40° thì góc phản xạ bằng bao nhiêu độ? (nhập số)", dapAnChapNhan: ["40"], giaiThich: "Góc phản xạ bằng góc tới." },
    { loai: 'traloingan', cauHoi: "Góc giữa tia tới và tia phản xạ là 80°. Góc tới bằng bao nhiêu độ? (nhập số)", dapAnChapNhan: ["40"], giaiThich: "Góc tới = góc phản xạ nên mỗi góc bằng 80° : 2 = 40°." }
  ],
  tuLuan: [
    { de: "Một tia sáng SI chiếu tới gương phẳng, hợp với mặt gương một góc 30°. Tính góc tới, góc phản xạ và góc giữa tia tới với tia phản xạ.", loiGiai: "Pháp tuyến vuông góc với mặt gương nên góc tới = 90° − 30° = 60°.\nGóc phản xạ = góc tới = 60°.\nGóc giữa tia tới và tia phản xạ = 60° + 60° = 120°." },
    { de: "Giải thích vì sao có hiện tượng nhật thực và nguyệt thực. Nêu vị trí của Mặt Trời, Mặt Trăng, Trái Đất trong mỗi trường hợp.", loiGiai: "Do ánh sáng truyền theo đường thẳng, khi vật cản chắn đường truyền thì tạo ra vùng tối.\n• Nhật thực: Mặt Trăng nằm giữa Mặt Trời và Trái Đất, bóng của Mặt Trăng đổ xuống Trái Đất.\n• Nguyệt thực: Trái Đất nằm giữa Mặt Trời và Mặt Trăng, Mặt Trăng rơi vào bóng tối của Trái Đất." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b17', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Vật lí: Ánh sáng', tenBai: 'Bài 17. Ảnh của vật tạo bởi gương phẳng', youtube: 'https://www.youtube.com/watch?v=T7rqwaCuBgg',
  lyThuyet: [
    { truoc: "Ảnh của vật qua gương phẳng có tính chất gì?", sau: "Là ảnh ảo, không hứng được trên màn chắn; có kích thước bằng vật." },
    { truoc: "Khoảng cách từ ảnh đến gương?", sau: "Khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương. Ảnh và vật đối xứng nhau qua gương." },
    { truoc: "Cách vẽ ảnh của một điểm sáng S qua gương phẳng?", sau: "Cách 1: vẽ điểm S′ đối xứng với S qua gương (nối SS′ vuông góc với gương, hai điểm cách đều gương).\nCách 2: vẽ hai tia tới từ S, vẽ hai tia phản xạ theo định luật phản xạ; kéo dài hai tia phản xạ cắt nhau tại ảnh S′." },
    { truoc: "Ảnh ảo là gì?", sau: "Ảnh ảo là ảnh không hứng được trên màn chắn, ta nhìn thấy nó nhờ các tia phản xạ có đường kéo dài đi qua ảnh." },
    { truoc: "Ứng dụng của gương phẳng?", sau: "Soi mặt, trang trí, gương chiếu hậu (một số loại), kính tiềm vọng… Gương phẳng giúp ta quan sát ảnh của chính mình và của vật." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Ảnh của vật tạo bởi gương phẳng là:", phuongAn: ["ảnh thật", "ảnh ảo", "ảnh hứng được trên màn", "ảnh nhỏ hơn vật"], dapAn: 1, giaiThich: "Ảnh qua gương phẳng là ảnh ảo." },
    { loai: 'chon', cauHoi: "Kích thước ảnh của vật qua gương phẳng so với vật:", phuongAn: ["nhỏ hơn", "lớn hơn", "bằng vật", "không xác định"], dapAn: 2, giaiThich: "Ảnh có kích thước bằng vật." },
    { loai: 'chon', cauHoi: "Vật cách gương phẳng 50 cm thì ảnh cách gương:", phuongAn: ["50 cm", "100 cm", "25 cm", "0 cm"], dapAn: 0, giaiThich: "Khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương." },
    { loai: 'chon', cauHoi: "Ảnh ảo là ảnh:", phuongAn: ["luôn nhỏ hơn vật", "luôn ngược chiều với vật", "hứng được trên màn chắn", "không hứng được trên màn chắn"], dapAn: 3, giaiThich: "Ảnh ảo không hứng được trên màn." },
    { loai: 'chon', cauHoi: "Bạn Nam đứng cách gương phẳng 1 m rồi tiến lại gần gương thêm 0,5 m. Khoảng cách giữa Nam và ảnh của Nam lúc này là:", phuongAn: ["2 m", "1 m", "0,5 m", "1,5 m"], dapAn: 1, giaiThich: "Nam cách gương 0,5 m nên ảnh cũng cách gương 0,5 m; khoảng cách Nam – ảnh = 0,5 + 0,5 = 1 m." },
    { loai: 'chon', cauHoi: "Điểm sáng S và ảnh S′ của nó qua gương phẳng:", phuongAn: ["đối xứng nhau qua mặt gương", "trùng nhau", "cùng nằm trước gương", "luôn cách gương khác nhau"], dapAn: 0, giaiThich: "S và S′ đối xứng nhau qua gương." },
    { loai: 'dungsai', cauDan: "Xét các tính chất ảnh của vật qua gương phẳng:", y: [
      { noiDung: "Là ảnh ảo.", dung: true },
      { noiDung: "Hứng được trên màn chắn.", dung: false },
      { noiDung: "Có kích thước bằng vật.", dung: true },
      { noiDung: "Ở xa gương hơn vật.", dung: false }
    ], giaiThich: "Ảnh ảo, không hứng được trên màn; bằng vật; cách gương bằng khoảng cách vật – gương." },
    { loai: 'dungsai', cauDan: "Xét các phát biểu:", y: [
      { noiDung: "Ảnh và vật đối xứng nhau qua gương phẳng.", dung: true },
      { noiDung: "Khi vật tiến lại gần gương thì ảnh cũng tiến lại gần gương.", dung: true },
      { noiDung: "Khi vật ra xa gương thì ảnh nhỏ đi.", dung: false },
      { noiDung: "Khoảng cách từ ảnh đến gương nhỏ hơn khoảng cách từ vật đến gương.", dung: false }
    ], giaiThich: "Ảnh luôn bằng vật và cách gương bằng khoảng cách từ vật đến gương." },
    { loai: 'traloingan', cauHoi: "Vật cách gương phẳng 30 cm. Khoảng cách từ vật đến ảnh là bao nhiêu cm? (nhập số)", dapAnChapNhan: ["60"], giaiThich: "Ảnh cũng cách gương 30 cm: 30 + 30 = 60 cm." },
    { loai: 'traloingan', cauHoi: "Ảnh của vật tạo bởi gương phẳng là ảnh thật hay ảnh ảo? (nhập: thật hoặc ảo)", dapAnChapNhan: ["ảo", "ảnh ảo", "ao", "anh ao"], giaiThich: "Đó là ảnh ảo." }
  ],
  tuLuan: [
    { de: "Trình bày cách vẽ ảnh S′ của điểm sáng S qua gương phẳng. Vì sao S′ là ảnh ảo?", loiGiai: "Cách vẽ (dùng tính đối xứng): từ S kẻ đường vuông góc với mặt gương, cắt gương tại H; lấy S′ nằm bên kia gương sao cho HS′ = HS.\nS′ là ảnh ảo vì các tia phản xạ không đi qua S′ thật sự, chỉ có đường kéo dài của chúng đi qua S′ nên không hứng được ảnh trên màn." },
    { de: "Bạn Nam đứng cách gương phẳng 1,5 m. a) Khoảng cách từ Nam đến ảnh của Nam là bao nhiêu? b) Nam tiến lại gần gương thêm 0,5 m thì khoảng cách từ Nam đến ảnh là bao nhiêu?", loiGiai: "a) Ảnh cách gương 1,5 m nên khoảng cách Nam – ảnh = 1,5 + 1,5 = 3 m.\nb) Sau khi tiến thêm 0,5 m, Nam cách gương 1,5 − 0,5 = 1 m; ảnh cũng cách gương 1 m nên khoảng cách Nam – ảnh = 2 m." }
  ],
  canKiemTra: true
});

/* ============ SINH HỌC ============ */
window.APP_DATA.push({
  id: 'l7-hk1-khtn-b28', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Sinh học: Trao đổi chất và chuyển hóa năng lượng', tenBai: 'Bài 28. Trao đổi khí ở sinh vật', youtube: 'https://www.youtube.com/watch?v=ZZgetEdGyIs',
  lyThuyet: [
    { truoc: "Trao đổi khí là gì?", sau: "Là quá trình cơ thể sinh vật lấy khí O₂ hoặc CO₂ từ môi trường và thải ra môi trường khí CO₂ hoặc O₂. Các khí đi qua bề mặt trao đổi khí theo cơ chế khuếch tán (từ nơi nồng độ cao sang nơi nồng độ thấp)." },
    { truoc: "Trao đổi khí liên quan thế nào đến hô hấp tế bào?", sau: "Trao đổi khí cung cấp O₂ làm nguyên liệu cho hô hấp tế bào và thải khí CO₂ (sản phẩm của hô hấp) ra môi trường." },
    { truoc: "Trao đổi khí ở thực vật diễn ra ở đâu?", sau: "• Chủ yếu qua khí khổng ở lá.\n• Hô hấp: lấy O₂, thải CO₂. Quang hợp: lấy CO₂, thải O₂.\n• Khí khổng gồm hai tế bào hình hạt đậu: no nước thì khí khổng mở, mất nước thì khí khổng đóng.\n• Các yếu tố ảnh hưởng: ánh sáng, nhiệt độ, nồng độ CO₂, lượng nước trong đất…" },
    { truoc: "Cơ quan trao đổi khí ở một số động vật?", sau: "• Giun đất: qua da.\n• Châu chấu: qua hệ thống ống khí.\n• Cá: qua mang.\n• Mèo, người: qua phổi." },
    { truoc: "Trao đổi khí ở người diễn ra thế nào?", sau: "Không khí đi qua khoang mũi, khí quản, phế quản vào phổi đến các phế nang. Ở phế nang, O₂ khuếch tán vào máu để đi nuôi tế bào; CO₂ từ máu khuếch tán vào phế nang rồi được thải ra ngoài khi thở ra.\nViệc có lợi: tập thể dục, hít thở sâu, không hút thuốc lá, giữ không khí sạch." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Khí nào được thực vật lấy vào trong quá trình quang hợp?", phuongAn: ["O₂", "CO₂", "N₂", "H₂"], dapAn: 1, giaiThich: "Quang hợp lấy CO₂, thải O₂." },
    { loai: 'chon', cauHoi: "Cơ quan trao đổi khí của giun đất là:", phuongAn: ["mang", "phổi", "da", "ống khí"], dapAn: 2, giaiThich: "Giun đất trao đổi khí qua da." },
    { loai: 'chon', cauHoi: "Cơ quan trao đổi khí của cá là:", phuongAn: ["mang", "phổi", "ống khí", "da"], dapAn: 0, giaiThich: "Cá trao đổi khí bằng mang." },
    { loai: 'chon', cauHoi: "Châu chấu trao đổi khí qua:", phuongAn: ["da", "phổi", "mang", "hệ thống ống khí"], dapAn: 3, giaiThich: "Côn trùng như châu chấu có hệ thống ống khí." },
    { loai: 'chon', cauHoi: "Khi tế bào khí khổng no nước thì khí khổng:", phuongAn: ["đóng lại", "mở ra", "biến mất", "chuyển thành rễ"], dapAn: 1, giaiThich: "No nước thì khí khổng mở; mất nước thì đóng lại." },
    { loai: 'chon', cauHoi: "Ở người, O₂ khuếch tán từ phế nang vào đâu?", phuongAn: ["vào dạ dày", "vào khí quản", "vào máu", "vào thực quản"], dapAn: 2, giaiThich: "O₂ khuếch tán từ phế nang vào máu." },
    { loai: 'dungsai', cauDan: "Xét về trao đổi khí ở thực vật:", y: [
      { noiDung: "Trao đổi khí ở lá diễn ra chủ yếu qua khí khổng.", dung: true },
      { noiDung: "Trong hô hấp, cây lấy O₂ và thải CO₂.", dung: true },
      { noiDung: "Thiếu nước làm khí khổng mở rộng hơn.", dung: false },
      { noiDung: "Trong quang hợp, cây thải khí CO₂.", dung: false }
    ], giaiThich: "Thiếu nước làm khí khổng đóng lại; quang hợp thải O₂." },
    { loai: 'dungsai', cauDan: "Xét về trao đổi khí ở động vật và người:", y: [
      { noiDung: "Các khí đi qua bề mặt trao đổi khí theo cơ chế khuếch tán.", dung: true },
      { noiDung: "Hút thuốc lá có hại cho quá trình trao đổi khí.", dung: true },
      { noiDung: "Đường dẫn khí bị tắc nghẽn không ảnh hưởng gì đến trao đổi khí.", dung: false },
      { noiDung: "Mèo trao đổi khí qua mang.", dung: false }
    ], giaiThich: "Tắc đường dẫn khí làm giảm hiệu suất trao đổi khí; mèo dùng phổi." },
    { loai: 'traloingan', cauHoi: "Quá trình các khí đi từ nơi nồng độ cao sang nơi nồng độ thấp qua bề mặt trao đổi khí gọi là gì? (nhập 1 từ)", dapAnChapNhan: ["khuếch tán", "khuech tan"], giaiThich: "Đó là sự khuếch tán." },
    { loai: 'traloingan', cauHoi: "Cấu trúc ở lá cây giúp trao đổi khí và đóng, mở nhờ hai tế bào hình hạt đậu gọi là gì? (nhập 2 từ)", dapAnChapNhan: ["khí khổng", "khi khong"], giaiThich: "Đó là khí khổng." }
  ],
  tuLuan: [
    { de: "Trao đổi khí là gì? Trao đổi khí có liên quan thế nào đến hô hấp tế bào?", loiGiai: "• Trao đổi khí là quá trình sinh vật lấy O₂ hoặc CO₂ từ môi trường và thải CO₂ hoặc O₂ ra môi trường, theo cơ chế khuếch tán.\n• Liên quan hô hấp tế bào: trao đổi khí cung cấp O₂ cho hô hấp tế bào và đưa CO₂ (sản phẩm hô hấp) ra ngoài." },
    { de: "Mô tả đường đi của khí O₂ và CO₂ trong hệ hô hấp ở người. Nêu hai việc làm có lợi cho quá trình trao đổi khí.", loiGiai: "• Khi hít vào, không khí đi qua khoang mũi, khí quản, phế quản vào phổi tới các phế nang; O₂ khuếch tán vào máu; CO₂ từ máu khuếch tán vào phế nang rồi được thải ra ngoài khi thở ra.\n• Việc làm có lợi: tập thể dục, hít thở sâu, không hút thuốc lá, kiểm tra sức khỏe hô hấp." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b29', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Sinh học: Trao đổi chất và chuyển hóa năng lượng', tenBai: 'Bài 29. Vai trò của nước và các chất dinh dưỡng đối với cơ thể sinh vật', youtube: 'https://www.youtube.com/watch?v=i-tbp_GwBpA',
  lyThuyet: [
    { truoc: "Phân tử nước có cấu tạo và tính chất gì đặc biệt?", sau: "Gồm 1 nguyên tử oxygen liên kết với 2 nguyên tử hydrogen bằng liên kết cộng hóa trị. Oxygen hút electron mạnh hơn nên đầu oxygen tích điện âm một phần, đầu hydrogen tích điện dương một phần → phân tử nước có tính phân cực." },
    { truoc: "Vai trò của nước đối với sinh vật?", sau: "• Tạo môi trường liên kết các thành phần trong tế bào.\n• Là dung môi hòa tan và vận chuyển các chất.\n• Điều hòa thân nhiệt.\n• Là nguyên liệu và môi trường cho các phản ứng (tiêu hóa, quang hợp…).\n• Là môi trường sống của nhiều loài." },
    { truoc: "Thiếu nước thì sinh vật bị ảnh hưởng thế nào?", sau: "Các quá trình sống cơ bản bị rối loạn. Nếu thiếu nước lâu, cây héo, giảm sức sống và có thể chết. Khi nôn, sốt cao, tiêu chảy, cơ thể mất nhiều nước nên cần bổ sung nước kịp thời." },
    { truoc: "Chất dinh dưỡng có vai trò gì?", sau: "Chất dinh dưỡng là các chất cơ thể hấp thụ từ môi trường, có vai trò: cung cấp nguyên liệu cấu tạo tế bào, tham gia các phản ứng hóa học trong tế bào và cung cấp năng lượng cho hoạt động sống, sinh trưởng, phát triển." },
    { truoc: "Thiếu hoặc thừa chất dinh dưỡng ở thực vật có biểu hiện gì? Vì sao phải luân canh?", sau: "• Thiếu kali: thân yếu, lá úa vàng ở mép. Thừa nitơ: cây sinh trưởng quá mạnh, thân yếu, dễ đổ và dễ bị sâu bệnh.\n• Luân canh (trồng đổi loại cây): dùng nước, chất dinh dưỡng hợp lí, nâng năng suất và hạn chế sâu bệnh tích lũy." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Phân tử nước gồm:", phuongAn: ["1 nguyên tử H và 2 nguyên tử O", "2 nguyên tử H và 1 nguyên tử O", "2 nguyên tử H và 2 nguyên tử O", "1 nguyên tử H và 1 nguyên tử O"], dapAn: 1, giaiThich: "Nước có công thức H₂O: 2 nguyên tử hydrogen và 1 nguyên tử oxygen." },
    { loai: 'chon', cauHoi: "Liên kết giữa các nguyên tử trong phân tử nước là liên kết:", phuongAn: ["ion", "cộng hóa trị", "kim loại", "không có liên kết"], dapAn: 1, giaiThich: "Phân tử nước có liên kết cộng hóa trị." },
    { loai: 'chon', cauHoi: "Vai trò nào KHÔNG phải của nước đối với sinh vật?", phuongAn: ["hòa tan và vận chuyển các chất", "điều hòa thân nhiệt", "làm môi trường cho các phản ứng", "tự cung cấp năng lượng như tinh bột"], dapAn: 3, giaiThich: "Nước không cung cấp năng lượng như tinh bột; nó là dung môi, điều hòa nhiệt, môi trường phản ứng." },
    { loai: 'chon', cauHoi: "Khi bị tiêu chảy, cơ thể mất nhiều nước, ta cần:", phuongAn: ["nhịn uống nước", "bổ sung nước kịp thời", "chỉ ăn đồ khô", "vận động mạnh"], dapAn: 1, giaiThich: "Cần bổ sung nước để tránh mất nước nguy hiểm." },
    { loai: 'chon', cauHoi: "Thiếu kali ở thực vật thường làm:", phuongAn: ["lá xanh đậm bất thường", "cây ra nhiều hoa", "thân cây yếu, lá úa vàng ở mép", "rễ phát triển rất mạnh"], dapAn: 2, giaiThich: "Thiếu kali làm thân yếu, lá úa vàng dọc mép." },
    { loai: 'chon', cauHoi: "Luân canh cây trồng có lợi ích nào?", phuongAn: ["làm đất cằn hơn", "tăng sâu bệnh", "giảm lượng nước cây hút", "dùng hợp lí chất dinh dưỡng và hạn chế sâu bệnh"], dapAn: 3, giaiThich: "Trồng đổi loại cây giúp dùng chất dinh dưỡng hợp lí và hạn chế sâu bệnh." },
    { loai: 'dungsai', cauDan: "Xét vai trò của nước:", y: [
      { noiDung: "Nước là dung môi hòa tan nhiều chất trong cơ thể.", dung: true },
      { noiDung: "Nước tham gia điều hòa thân nhiệt.", dung: true },
      { noiDung: "Nước không liên quan đến quang hợp ở thực vật.", dung: false },
      { noiDung: "Thiếu nước lâu ngày cây vẫn sinh trưởng bình thường.", dung: false }
    ], giaiThich: "Nước là nguyên liệu của quang hợp; thiếu nước lâu cây héo, giảm sức sống." },
    { loai: 'dungsai', cauDan: "Xét về chất dinh dưỡng:", y: [
      { noiDung: "Chất dinh dưỡng cung cấp nguyên liệu cấu tạo tế bào.", dung: true },
      { noiDung: "Chất dinh dưỡng cung cấp năng lượng cho hoạt động sống.", dung: true },
      { noiDung: "Thừa nitơ làm cây rất khỏe, không bao giờ bị sâu bệnh.", dung: false },
      { noiDung: "Sinh vật không cần chất dinh dưỡng từ môi trường.", dung: false }
    ], giaiThich: "Thừa nitơ làm cây yếu, dễ đổ và dễ bị sâu bệnh; sinh vật luôn cần chất dinh dưỡng." },
    { loai: 'traloingan', cauHoi: "Vì phân tử nước có hai đầu tích điện trái dấu nên nước có tính chất gì? (nhập 2 từ)", dapAnChapNhan: ["phân cực", "phan cuc", "tính phân cực"], giaiThich: "Nước có tính phân cực." },
    { loai: 'traloingan', cauHoi: "Biện pháp trồng đổi loại cây trên cùng một mảnh đất qua các vụ gọi là gì? (nhập 2 từ)", dapAnChapNhan: ["luân canh", "luan canh"], giaiThich: "Đó là luân canh." }
  ],
  tuLuan: [
    { de: "Nêu vai trò của nước đối với sinh vật. Điều gì xảy ra nếu sinh vật bị thiếu nước?", loiGiai: "• Vai trò: tạo môi trường liên kết các thành phần tế bào; là dung môi hòa tan và vận chuyển chất; điều hòa thân nhiệt; là nguyên liệu và môi trường cho các phản ứng (tiêu hóa, quang hợp…); là môi trường sống của nhiều loài.\n• Thiếu nước: các quá trình sống rối loạn, cây héo, giảm sức sống và có thể chết." },
    { de: "Giải thích vì sao người ta thường trồng đổi loại cây khác nhau trên cùng một diện tích đất ở các mùa vụ khác nhau.", loiGiai: "• Để dùng hợp lí nước và các chất dinh dưỡng trong đất, nguồn phân bón.\n• Nâng cao năng suất cây trồng.\n• Tạo môi trường bất lợi cho sâu bệnh tích lũy sang các vụ sau." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b30', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Sinh học: Trao đổi chất và chuyển hóa năng lượng', tenBai: 'Bài 30. Trao đổi nước và chất dinh dưỡng ở thực vật', youtube: 'https://www.youtube.com/watch?v=MRBzhqMFKsI',
  lyThuyet: [
    { truoc: "Nước và muối khoáng đi từ đất vào cây thế nào?", sau: "Rễ hấp thụ nước và muối khoáng từ đất nhờ lông hút, rồi chuyển vào mạch gỗ; mạch gỗ vận chuyển lên thân và lá để cung cấp cho các hoạt động sống." },
    { truoc: "Mạch gỗ và mạch rây khác nhau thế nào?", sau: "• Mạch gỗ: vận chuyển nước và muối khoáng từ rễ lên lá.\n• Mạch rây: vận chuyển chất hữu cơ do lá quang hợp tạo ra đến các cơ quan khác của cây." },
    { truoc: "Thoát hơi nước ở lá là gì?", sau: "Là quá trình nước ở dạng hơi thoát ra khỏi lá, chủ yếu qua khí khổng. Khí khổng mở khi no nước, đóng khi mất nước; độ mở phụ thuộc chủ yếu vào lượng nước trong cây. Khoảng 98% lượng nước cây hút vào bị mất qua thoát hơi nước." },
    { truoc: "Thoát hơi nước có vai trò gì?", sau: "• Tạo lực hút giúp vận chuyển nước và muối khoáng từ rễ lên các bộ phận.\n• Giúp CO₂ khuếch tán vào lá để quang hợp.\n• Điều hòa nhiệt độ của lá và của môi trường (đứng dưới bóng cây thấy mát)." },
    { truoc: "Những yếu tố nào ảnh hưởng đến trao đổi nước và chất dinh dưỡng ở thực vật?", sau: "Ánh sáng, nhiệt độ, độ ẩm không khí, lượng nước trong đất, độ pH, độ tơi xốp và thoáng khí của đất.\nỨng dụng: cày bừa đất tơi xốp, bón lót; tưới nhiều nước khi nắng nóng, khô hanh; cắt bớt cành lá khi chuyển cây đi trồng nơi khác để giảm thoát hơi nước." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Bộ phận nào của rễ hấp thụ nước và muối khoáng từ đất?", phuongAn: ["chóp rễ", "lông hút", "mạch rây", "khí khổng"], dapAn: 1, giaiThich: "Lông hút là nơi rễ hấp thụ nước và muối khoáng." },
    { loai: 'chon', cauHoi: "Mạch gỗ vận chuyển:", phuongAn: ["nước và muối khoáng từ rễ lên lá", "chất hữu cơ từ lá xuống rễ", "khí O₂ vào lá", "ánh sáng vào cây"], dapAn: 0, giaiThich: "Mạch gỗ vận chuyển nước và muối khoáng từ rễ lên; mạch rây vận chuyển chất hữu cơ." },
    { loai: 'chon', cauHoi: "Nước thoát hơi ra khỏi lá chủ yếu qua:", phuongAn: ["lông hút", "mạch gỗ", "khí khổng", "chóp rễ"], dapAn: 2, giaiThich: "Thoát hơi nước chủ yếu qua khí khổng." },
    { loai: 'chon', cauHoi: "Vai trò nào KHÔNG phải của thoát hơi nước?", phuongAn: ["giúp vận chuyển nước và muối khoáng", "điều hòa nhiệt độ lá", "tạo điều kiện cho CO₂ vào lá", "làm cây mọc thêm rễ trong đất"], dapAn: 3, giaiThich: "Thoát hơi nước không làm mọc thêm rễ." },
    { loai: 'chon', cauHoi: "Vì sao khi chuyển cây đi trồng nơi khác, người ta thường cắt bớt cành, lá?", phuongAn: ["để cây ra nhiều hoa hơn", "để giảm sự thoát hơi nước", "để cây quang hợp mạnh hơn", "để tăng ánh sáng cho rễ"], dapAn: 1, giaiThich: "Cây mới trồng rễ chưa hút đủ nước nên phải giảm thoát hơi nước." },
    { loai: 'chon', cauHoi: "Vì sao ngày nắng nóng, khô hanh cần tưới nhiều nước cho cây?", phuongAn: ["vì cây ngừng thoát hơi nước", "vì thoát hơi nước tăng mạnh, cây mất nhiều nước", "vì khí khổng đóng hoàn toàn", "vì rễ không hút nước"], dapAn: 1, giaiThich: "Nắng nóng, khô hanh thì thoát hơi nước mạnh, cây mất nhiều nước." },
    { loai: 'dungsai', cauDan: "Xét về vận chuyển và thoát hơi nước ở thực vật:", y: [
      { noiDung: "Lông hút giúp rễ hấp thụ nước và muối khoáng.", dung: true },
      { noiDung: "Khí khổng mở khi tế bào khí khổng no nước.", dung: true },
      { noiDung: "Thoát hơi nước không có lợi gì cho cây.", dung: false },
      { noiDung: "Mạch rây vận chuyển nước từ rễ lên lá.", dung: false }
    ], giaiThich: "Thoát hơi nước giúp hút nước, hạ nhiệt cho lá; nước đi lên theo mạch gỗ." },
    { loai: 'dungsai', cauDan: "Xét các yếu tố ảnh hưởng đến trao đổi nước và chất dinh dưỡng ở thực vật:", y: [
      { noiDung: "Ánh sáng và nhiệt độ ảnh hưởng đến sự đóng, mở khí khổng.", dung: true },
      { noiDung: "Độ tơi xốp, thoáng khí của đất giúp rễ hô hấp tốt, hấp thụ nhiều nước và muối khoáng.", dung: true },
      { noiDung: "Độ pH của đất không ảnh hưởng gì đến sự hấp thụ muối khoáng.", dung: false },
      { noiDung: "Đất càng chặt, rễ càng hút được nhiều nước.", dung: false }
    ], giaiThich: "pH ảnh hưởng sự hòa tan muối khoáng; đất tơi xốp giúp rễ hô hấp và hút nước tốt hơn." },
    { loai: 'traloingan', cauHoi: "Mạch nào trong thân vận chuyển nước và muối khoáng từ rễ lên lá? (nhập 2 từ)", dapAnChapNhan: ["mạch gỗ", "mach go"], giaiThich: "Mạch gỗ." },
    { loai: 'traloingan', cauHoi: "Khoảng bao nhiêu % lượng nước cây hút vào bị mất đi qua thoát hơi nước? (chỉ nhập số)", dapAnChapNhan: ["98", "98%", "98 %"], giaiThich: "Khoảng 98%." }
  ],
  tuLuan: [
    { de: "Nêu vai trò của thoát hơi nước đối với thực vật và môi trường. Vì sao đứng dưới bóng cây to ta thấy mát hơn đứng dưới mái che?", loiGiai: "• Với thực vật: tạo lực hút giúp vận chuyển nước và muối khoáng từ rễ lên; cho CO₂ vào lá để quang hợp; điều hòa nhiệt độ lá, tránh nắng nóng.\n• Với môi trường: cung cấp nguyên liệu cho quang hợp (thải O₂), điều hòa nhiệt độ.\n• Dưới bóng cây mát hơn vì tán lá che nắng và cây thoát hơi nước làm hạ nhiệt độ; mái che chỉ che nắng." },
    { de: "Kể các yếu tố ảnh hưởng đến trao đổi nước và chất dinh dưỡng ở thực vật. Vì sao trước khi gieo trồng người ta cày bừa đất kĩ và bón lót?", loiGiai: "• Yếu tố: ánh sáng, nhiệt độ, độ ẩm không khí, nước trong đất, độ pH, độ tơi xốp, thoáng khí của đất.\n• Cày bừa làm đất tơi xốp, thoáng khí, giữ ẩm, rễ dễ phát triển và hô hấp; bón lót giúp cây có sẵn chất dinh dưỡng ngay từ đầu." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b31', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Sinh học: Trao đổi chất và chuyển hóa năng lượng', tenBai: 'Bài 31. Trao đổi nước và chất dinh dưỡng ở động vật', youtube: 'https://www.youtube.com/watch?v=duFP29g18c4',
  lyThuyet: [
    { truoc: "Thức ăn được tiêu hóa thế nào ở người?", sau: "Thức ăn vào miệng, đi qua các cơ quan của ống tiêu hóa (thực quản, dạ dày, ruột non, ruột già…). Nhờ sự phối hợp của ống tiêu hóa và các tuyến tiêu hóa (tuyến nước bọt, gan, túi mật, tụy), thức ăn được biến đổi thành chất dinh dưỡng đơn giản, hấp thụ vào máu; chất thải được thải ra ngoài qua hậu môn." },
    { truoc: "Cơ thể bổ sung và thải nước thế nào?", sau: "• Bổ sung: uống nước, ăn thực phẩm nhiều nước (dưa hấu, dừa, rau xanh…).\n• Thải: qua mồ hôi và nước tiểu (qua quá trình lọc máu).\n• Khuyến nghị: trẻ vị thành niên cần khoảng 40 ml nước/kg thể trọng mỗi ngày." },
    { truoc: "Hệ tuần hoàn vận chuyển các chất thế nào?", sau: "Ở người có hai vòng tuần hoàn:\n• Vòng tuần hoàn lớn: máu giàu O₂ và chất dinh dưỡng đi từ tâm thất trái theo động mạch tới các cơ quan, rồi theo tĩnh mạch về tâm nhĩ phải.\n• Vòng tuần hoàn nhỏ: máu từ tâm thất phải theo động mạch phổi đến phổi trao đổi khí, rồi theo tĩnh mạch phổi về tâm nhĩ trái." },
    { truoc: "Vì sao cần ăn uống đa dạng, cân đối?", sau: "Mỗi loại thức ăn chứa các chất dinh dưỡng khác nhau. Ăn đa dạng giúp cơ thể có đủ các chất cần thiết (tinh bột, protein, lipit, vitamin, chất khoáng, chất xơ) để phát triển; không nên chỉ ăn một loại dù bổ dưỡng." },
    { truoc: "Tại sao phải giữ vệ sinh ăn uống?", sau: "Ăn uống sạch sẽ, đủ chất và đủ lượng giúp hệ tiêu hóa hoạt động tốt, tránh ngộ độc thực phẩm và các bệnh về tiêu hóa; uống đủ nước giúp cơ thể trao đổi chất thuận lợi." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Thức ăn của người đi vào cơ thể qua:", phuongAn: ["mũi", "tai", "miệng", "mắt"], dapAn: 2, giaiThich: "Thức ăn đi vào qua miệng." },
    { loai: 'chon', cauHoi: "Tuyến nào dưới đây là tuyến tiêu hóa?", phuongAn: ["tuyến giáp", "tuyến nước bọt", "tuyến yên", "tuyến mồ hôi"], dapAn: 1, giaiThich: "Tuyến nước bọt, gan, túi mật, tụy là các tuyến tiêu hóa." },
    { loai: 'chon', cauHoi: "Nước được cơ thể thải ra ngoài chủ yếu qua:", phuongAn: ["mồ hôi và nước tiểu", "tóc và móng", "răng", "mắt kính"], dapAn: 0, giaiThich: "Nước thải ra qua mồ hôi và nước tiểu." },
    { loai: 'chon', cauHoi: "Máu đi từ tâm thất phải qua động mạch phổi tới phổi thuộc vòng tuần hoàn nào?", phuongAn: ["vòng tuần hoàn lớn", "vòng tuần hoàn thận", "vòng tuần hoàn não", "vòng tuần hoàn nhỏ"], dapAn: 3, giaiThich: "Đó là vòng tuần hoàn nhỏ (vòng phổi)." },
    { loai: 'chon', cauHoi: "Trong vòng tuần hoàn lớn, máu mang O₂ và chất dinh dưỡng xuất phát từ:", phuongAn: ["tâm nhĩ phải", "tâm thất trái", "tâm thất phải", "phổi"], dapAn: 1, giaiThich: "Máu đi từ tâm thất trái theo động mạch tới các cơ quan." },
    { loai: 'chon', cauHoi: "Theo khuyến nghị trong sách, trẻ vị thành niên cần khoảng bao nhiêu nước mỗi ngày?", phuongAn: ["10 ml/kg thể trọng", "20 ml/kg thể trọng", "40 ml/kg thể trọng", "100 ml/kg thể trọng"], dapAn: 2, giaiThich: "Khuyến nghị khoảng 40 ml nước/kg thể trọng mỗi ngày." },
    { loai: 'dungsai', cauDan: "Xét về tiêu hóa và dinh dưỡng:", y: [
      { noiDung: "Gan và tụy là các tuyến tiêu hóa.", dung: true },
      { noiDung: "Ăn đa dạng thức ăn giúp cung cấp đầy đủ chất dinh dưỡng.", dung: true },
      { noiDung: "Chỉ cần ăn một loại thức ăn bổ dưỡng là đủ mọi chất.", dung: false },
      { noiDung: "Chất thải của quá trình tiêu hóa được thải ra qua tai.", dung: false }
    ], giaiThich: "Cần ăn đa dạng; chất thải của tiêu hóa thải ra qua hậu môn." },
    { loai: 'dungsai', cauDan: "Xét về hệ tuần hoàn ở người:", y: [
      { noiDung: "Vòng tuần hoàn nhỏ giúp máu trao đổi khí ở phổi.", dung: true },
      { noiDung: "Vòng tuần hoàn lớn đưa máu đến các cơ quan của cơ thể.", dung: true },
      { noiDung: "Máu giàu O₂ từ phổi về tâm nhĩ phải.", dung: false },
      { noiDung: "Hệ tuần hoàn chỉ có một vòng duy nhất.", dung: false }
    ], giaiThich: "Máu giàu O₂ từ phổi về tâm nhĩ trái; có hai vòng tuần hoàn." },
    { loai: 'traloingan', cauHoi: "Người có khối lượng 50 kg cần uống khoảng bao nhiêu ml nước mỗi ngày theo khuyến nghị 40 ml/kg? (chỉ nhập số)", dapAnChapNhan: ["2000", "2 000", "2000 ml", "2.000"], giaiThich: "50 × 40 = 2000 ml." },
    { loai: 'traloingan', cauHoi: "Tuyến tiêu hóa nằm trong khoang miệng, tiết nước bọt, có tên gồm hai chữ “nước …” là tuyến gì? (nhập: tuyến nước …)", dapAnChapNhan: ["bọt", "tuyến nước bọt", "nước bọt", "nuoc bot"], giaiThich: "Tuyến nước bọt." }
  ],
  tuLuan: [
    { de: "Mô tả con đường thu nhận và tiêu hóa thức ăn ở người.", loiGiai: "• Thức ăn vào miệng rồi đi qua các cơ quan của ống tiêu hóa.\n• Nhờ phối hợp giữa ống tiêu hóa và các tuyến tiêu hóa (nước bọt, gan, túi mật, tụy), thức ăn biến đổi thành chất dinh dưỡng đơn giản.\n• Chất dinh dưỡng được hấp thụ vào máu để nuôi cơ thể; chất thải thải ra ngoài qua hậu môn." },
    { de: "Giải thích vì sao nên ăn đa dạng các loại thức ăn. Nêu cách bổ sung nước và thải nước ở cơ thể người.", loiGiai: "• Mỗi loại thức ăn chứa những chất dinh dưỡng khác nhau, ăn đa dạng mới đủ chất cần thiết (tinh bột, protein, lipit, vitamin, chất khoáng…).\n• Bổ sung nước: uống nước, ăn thực phẩm nhiều nước (dưa hấu, dừa, rau xanh…).\n• Thải nước: qua mồ hôi và nước tiểu." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: 'l7-hk1-khtn-b33', lop: 7, hocKy: 1, mon: 'khtn',
  chuong: 'Sinh học: Cảm ứng ở sinh vật', tenBai: 'Bài 33. Cảm ứng ở sinh vật và tập tính ở động vật', youtube: 'https://www.youtube.com/watch?v=scGFxI0MSes',
  lyThuyet: [
    { truoc: "Cảm ứng ở sinh vật là gì?", sau: "Là khả năng sinh vật tiếp nhận kích thích từ môi trường và phản ứng lại các kích thích đó. Ví dụ: chạm vào lá cây trinh nữ (xấu hổ), lá cụp lại; ngọn cây vươn về phía có ánh sáng." },
    { truoc: "Vai trò của cảm ứng đối với sinh vật?", sau: "Giúp sinh vật thích nghi với sự thay đổi của môi trường, nhờ đó tồn tại và phát triển. Ví dụ: cây vươn về phía ánh sáng để quang hợp; nếu không cảm ứng với ánh sáng, cây còi cọc, thiếu sức sống." },
    { truoc: "Tập tính ở động vật là gì?", sau: "Là chuỗi phản ứng của động vật trả lời các kích thích từ môi trường (bên trong hoặc bên ngoài cơ thể), giúp động vật thích nghi và tồn tại." },
    { truoc: "Có những loại tập tính nào?", sau: "• Tập tính bẩm sinh: sinh ra đã có, di truyền (nhện chăng tơ, trẻ sơ sinh biết khóc, chim làm tổ).\n• Tập tính học được: hình thành trong đời sống qua học tập, rèn luyện (người dừng lại khi thấy đèn đỏ, vẹt nói được tiếng người, tinh tinh được huấn luyện)." },
    { truoc: "Một số tập tính thường gặp ở động vật?", sau: "• Tập tính di cư (chim di cư theo mùa).\n• Tập tính xã hội (trâu sống thành bầy đàn).\n• Tập tính kiếm ăn (mèo vờn bắt chuột).\n• Tập tính săn sóc con non." }
  ],
  tracNghiem: [
    { loai: 'chon', cauHoi: "Hiện tượng lá cây trinh nữ cụp lại khi bị chạm vào là biểu hiện của:", phuongAn: ["sinh sản", "cảm ứng", "quang hợp", "thoát hơi nước"], dapAn: 1, giaiThich: "Cây tiếp nhận kích thích (chạm) và phản ứng lại: đó là cảm ứng." },
    { loai: 'chon', cauHoi: "Cảm ứng giúp sinh vật:", phuongAn: ["đứng yên mãi một chỗ", "thích nghi với thay đổi của môi trường", "không cần ánh sáng", "ngừng sinh trưởng"], dapAn: 1, giaiThich: "Cảm ứng giúp sinh vật thích nghi, tồn tại và phát triển." },
    { loai: 'chon', cauHoi: "Tập tính bẩm sinh là tập tính:", phuongAn: ["học được từ sách vở", "do huấn luyện mà có", "sinh ra đã có, di truyền", "chỉ có ở người"], dapAn: 2, giaiThich: "Tập tính bẩm sinh sinh ra đã có và di truyền." },
    { loai: 'chon', cauHoi: "Ví dụ nào dưới đây là tập tính bẩm sinh?", phuongAn: ["vẹt nói được tiếng người", "người dừng xe khi thấy đèn đỏ", "tinh tinh biết đứng lên thùng lấy chuối", "nhện biết chăng tơ"], dapAn: 3, giaiThich: "Nhện chăng tơ là tập tính bẩm sinh." },
    { loai: 'chon', cauHoi: "Ví dụ nào dưới đây là tập tính học được?", phuongAn: ["trẻ sơ sinh biết khóc", "người dừng xe khi thấy đèn đỏ", "nhện chăng tơ", "ếch đực kêu gọi bạn tình sau mưa"], dapAn: 1, giaiThich: "Dừng xe khi thấy đèn đỏ là tập tính học được." },
    { loai: 'chon', cauHoi: "Việc chim di cư theo mùa là tập tính:", phuongAn: ["xã hội", "kiếm ăn", "di cư", "săn sóc con"], dapAn: 2, giaiThich: "Đó là tập tính di cư." },
    { loai: 'dungsai', cauDan: "Xét về cảm ứng ở sinh vật:", y: [
      { noiDung: "Cây vươn ngọn về phía có ánh sáng là một hiện tượng cảm ứng.", dung: true },
      { noiDung: "Cảm ứng giúp sinh vật tồn tại và phát triển trong môi trường thay đổi.", dung: true },
      { noiDung: "Chỉ có động vật mới có cảm ứng, thực vật thì không.", dung: false },
      { noiDung: "Sinh vật không phản ứng với kích thích vẫn thích nghi tốt.", dung: false }
    ], giaiThich: "Thực vật cũng có cảm ứng (hướng sáng, trinh nữ cụp lá); không phản ứng với kích thích thì khó tồn tại." },
    { loai: 'dungsai', cauDan: "Xét về tập tính ở động vật:", y: [
      { noiDung: "Tập tính là chuỗi phản ứng của động vật trả lời kích thích.", dung: true },
      { noiDung: "Trâu sống thành bầy đàn là tập tính xã hội.", dung: true },
      { noiDung: "Tập tính học được có ngay từ khi mới sinh ra, không cần rèn luyện.", dung: false },
      { noiDung: "Tập tính săn sóc con non chỉ có ở thực vật.", dung: false }
    ], giaiThich: "Tập tính học được hình thành qua học tập, rèn luyện; săn sóc con non là tập tính của động vật." },
    { loai: 'traloingan', cauHoi: "Khả năng sinh vật tiếp nhận và phản ứng với kích thích từ môi trường gọi là gì? (nhập 2 từ)", dapAnChapNhan: ["cảm ứng", "cam ung"], giaiThich: "Đó là cảm ứng." },
    { loai: 'traloingan', cauHoi: "Tập tính sinh ra đã có, di truyền gọi là tập tính gì? (nhập: … sinh)", dapAnChapNhan: ["bẩm sinh", "tập tính bẩm sinh", "bam sinh"], giaiThich: "Đó là tập tính bẩm sinh." }
  ],
  tuLuan: [
    { de: "Cảm ứng ở sinh vật là gì? Nêu vai trò của cảm ứng và cho một ví dụ ở thực vật, một ví dụ ở động vật.", loiGiai: "• Cảm ứng là khả năng tiếp nhận kích thích từ môi trường và phản ứng lại.\n• Vai trò: giúp sinh vật thích nghi với thay đổi của môi trường để tồn tại và phát triển.\n• Ví dụ: thực vật – ngọn cây vươn về phía ánh sáng, lá trinh nữ cụp lại khi bị chạm; động vật – mèo vờn bắt chuột khi thấy chuột, chim di cư khi trời lạnh." },
    { de: "Phân biệt tập tính bẩm sinh và tập tính học được. Mỗi loại cho hai ví dụ.", loiGiai: "• Bẩm sinh: sinh ra đã có, di truyền. Ví dụ: nhện chăng tơ; trẻ sơ sinh biết khóc.\n• Học được: hình thành trong đời sống qua học tập, rèn luyện. Ví dụ: người dừng lại khi thấy đèn đỏ; vẹt nói được tiếng người do được dạy." }
  ],
  canKiemTra: true
});
