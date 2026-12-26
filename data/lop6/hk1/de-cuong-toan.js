/* Bài ôn theo ĐỀ CƯƠNG CUỐI KÌ 1 – TOÁN 6 của trường (bản 2025-2026). Soạn 15/12/2026.
   Lưu ý: nhiều ký hiệu toán (tập hợp, lũy thừa, hình vẽ) trong file Word là ảnh/công thức nên không đọc được.
   Emily tự ra câu theo đúng các chủ đề và bài toán lời văn đọc được trong đề cương; đáp án đã tự kiểm tra, giáo viên nên rà lại. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  id: "l6-hk1-toan-dc01", lop: 6, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Tập hợp, lũy thừa, thứ tự thực hiện phép tính, dấu hiệu chia hết, số nguyên tố",
  youtube: "https://www.youtube.com/watch?v=tOnttvrDajY",
  lyThuyet: [
    { truoc: "Tập hợp", sau: "Tập hợp gồm các phần tử. Cách viết: liệt kê các phần tử (A = {1; 2; 3}) hoặc nêu tính chất đặc trưng (A = {x ∈ ℕ | x < 4}).\nKí hiệu: 2 ∈ A (2 thuộc A), 5 ∉ A (5 không thuộc A).\nVí dụ: các số tự nhiên lớn hơn hoặc bằng 11 và nhỏ hơn 18 là 11, 12, 13, 14, 15, 16, 17 (7 phần tử)." },
    { truoc: "Lũy thừa với số mũ tự nhiên", sau: "aⁿ = a·a·…·a (n thừa số a). Tích aᵐ·aⁿ = aᵐ⁺ⁿ; aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n).\nVí dụ: 100·10·10·10 = 10²·10³ = 10⁵. 3⁴ = 81 và 4³ = 64." },
    { truoc: "Thứ tự thực hiện phép tính", sau: "• Biểu thức không có dấu ngoặc: lũy thừa → nhân, chia → cộng, trừ.\n• Biểu thức có dấu ngoặc: ( ) → [ ] → { }.\nVí dụ: 3 + 4·2² = 3 + 4·4 = 3 + 16 = 19." },
    { truoc: "Dấu hiệu chia hết", sau: "• Chia hết cho 2: chữ số tận cùng là 0, 2, 4, 6, 8.\n• Chia hết cho 5: tận cùng là 0 hoặc 5.\n• Chia hết cho 3 (hoặc 9): tổng các chữ số chia hết cho 3 (hoặc 9).\nVí dụ: 369 có tổng các chữ số 18 nên chia hết cho cả 3 và 9. 4950 chia hết cho 2, 3, 5, 9." },
    { truoc: "Số nguyên tố, hợp số", sau: "• Số nguyên tố: lớn hơn 1, chỉ có hai ước là 1 và chính nó (2, 3, 5, 7, 11, 13…).\n• Hợp số: lớn hơn 1, có nhiều hơn hai ước.\nPhân tích một số ra thừa số nguyên tố: 48 = 2⁴·3." },
    { truoc: "Bài toán lời văn đơn giản", sau: "Đọc kĩ đề, xác định phép tính (chia lấy phần nguyên, nhân, cộng…).\nVí dụ: vở 12 nghìn đồng một quyển, có 200 nghìn: 200 : 12 = 16 dư 8 ⇒ mua được nhiều nhất 16 quyển." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Số phần tử của tập hợp các số tự nhiên lớn hơn hoặc bằng 11 và nhỏ hơn 18 là", phuongAn: ["5", "6", "7", "8"], dapAn: 2, giaiThich: "11, 12, 13, 14, 15, 16, 17: có 7 phần tử." },
    { loai: "chon", cauHoi: "Số phần tử của tập hợp A = {x ∈ ℕ | 3 < x ≤ 8} là", phuongAn: ["4", "5", "6", "7"], dapAn: 1, giaiThich: "A = {4; 5; 6; 7; 8}." },
    { loai: "chon", cauHoi: "Trong các số 2021, 250, 125, 408, các số chia hết cho 2 là", phuongAn: ["2021 và 250", "250 và 125", "125 và 408", "250 và 408"], dapAn: 3, giaiThich: "Tận cùng chẵn: 250 và 408." },
    { loai: "chon", cauHoi: "Số nào chia hết cho cả 3 và 9?", phuongAn: ["369", "359", "366", "361"], dapAn: 0, giaiThich: "3 + 6 + 9 = 18 chia hết cho 9." },
    { loai: "chon", cauHoi: "Số nào chia hết cho cả 2 và 5?", phuongAn: ["2021", "2022", "2020", "2019"], dapAn: 2, giaiThich: "Tận cùng 0." },
    { loai: "chon", cauHoi: "Số nào chia hết cho 2, 3, 5 và 9?", phuongAn: ["4950", "4509", "9045", "5049"], dapAn: 0, giaiThich: "4950 tận cùng 0 và có tổng chữ số 18." },
    { loai: "chon", cauHoi: "Kết quả phép nhân 100·10·10·10 dưới dạng lũy thừa là", phuongAn: ["10⁵", "10⁴", "10³", "10⁶"], dapAn: 0, giaiThich: "100 = 10², nên 10²·10³ = 10⁵." },
    { loai: "chon", cauHoi: "Thứ tự thực hiện phép tính trong biểu thức không có dấu ngoặc là", phuongAn: ["cộng, trừ → nhân, chia → lũy thừa", "nhân, chia → cộng, trừ → lũy thừa", "lũy thừa → cộng, trừ → nhân, chia", "lũy thừa → nhân, chia → cộng, trừ"], dapAn: 3, giaiThich: "Lũy thừa trước, rồi nhân chia, sau cùng cộng trừ." },
    { loai: "chon", cauHoi: "Phân tích số 48 ra thừa số nguyên tố ta được", phuongAn: ["2⁴·3²", "4²·3", "2⁴·3", "2²·3²"], dapAn: 2, giaiThich: "48 = 16·3 = 2⁴·3." },
    { loai: "chon", cauHoi: "Số nào sau đây là số nguyên tố?", phuongAn: ["21", "27", "29", "33"], dapAn: 2, giaiThich: "29 chỉ có hai ước là 1 và 29." },
    { loai: "chon", cauHoi: "Quyển vở giá 12 nghìn đồng. Nam có 200 nghìn đồng. Nam mua được nhiều nhất bao nhiêu quyển?", phuongAn: ["17", "16", "18", "15"], dapAn: 1, giaiThich: "200 : 12 = 16 dư 8." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về dấu hiệu chia hết và số nguyên tố:", y: [
      { noiDung: "Số có tận cùng là 0 thì chia hết cho cả 2 và 5.", dung: true },
      { noiDung: "Số 2 là số nguyên tố chẵn duy nhất.", dung: true },
      { noiDung: "Số 1 là số nguyên tố.", dung: false },
      { noiDung: "Số có tổng các chữ số chia hết cho 9 thì chia hết cho 9.", dung: true }],
      giaiThich: "Số 1 không là số nguyên tố cũng không là hợp số." },
    { loai: "dungsai", cauDan: "Xét các phép tính:", y: [
      { noiDung: "3 + 4·2² = 19.", dung: true },
      { noiDung: "2³ = 6.", dung: false },
      { noiDung: "3⁴ lớn hơn 4³.", dung: true },
      { noiDung: "5² = 10.", dung: false }],
      giaiThich: "2³ = 8; 5² = 25; 3⁴ = 81 > 4³ = 64." },
    { loai: "traloingan", cauHoi: "Tính 2·3² − 5. (nhập số)", dapAnChapNhan: ["13"], giaiThich: "2·9 − 5 = 13." },
    { loai: "traloingan", cauHoi: "Có bao nhiêu số nguyên tố nhỏ hơn 10? (nhập số)", dapAnChapNhan: ["4"], giaiThich: "2, 3, 5, 7." }
  ],
  tuLuan: [
    { de: "Tính giá trị biểu thức: a) 3 + 4·2²; b) 2·3² − 5; c) 100 : 5 + 3³.",
      loiGiai: "a) 3 + 4·4 = 3 + 16 = 19.\nb) 2·9 − 5 = 18 − 5 = 13.\nc) 20 + 27 = 47." },
    { de: "Phân tích các số 48, 60 ra thừa số nguyên tố. Số 4950 có chia hết cho 9 không? Vì sao?",
      loiGiai: "48 = 2⁴·3; 60 = 2²·3·5.\n4950 có tổng chữ số 4 + 9 + 5 + 0 = 18 chia hết cho 9 nên 4950 chia hết cho 9." },
    { de: "Một quyển vở ô li 80 trang giá 12 nghìn đồng. Bạn Nam có 200 nghìn đồng. Nam mua được nhiều nhất bao nhiêu quyển và còn dư bao nhiêu tiền?",
      loiGiai: "200 : 12 = 16 dư 8. Nam mua được nhiều nhất 16 quyển vở và còn dư 8 nghìn đồng." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l6-hk1-toan-dc02", lop: 6, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Ước, bội, ƯCLN, BCNN và bài toán lời văn",
  youtube: "https://www.youtube.com/watch?v=e_GxjE0-EOM",
  lyThuyet: [
    { truoc: "Ước và bội", sau: "Nếu a chia hết cho b (b ≠ 0) thì a là bội của b, b là ước của a.\nSố 0 là bội của mọi số tự nhiên khác 0. Số 1 là ước của mọi số.\nVí dụ: Ư(30) = {1; 2; 3; 5; 6; 10; 15; 30}; các bội của 8 nhỏ hơn 40: 0; 8; 16; 24; 32." },
    { truoc: "Ước chung, ƯCLN", sau: "Ước chung của hai hay nhiều số là ước của tất cả các số đó. ƯCLN là ước chung lớn nhất.\nCách tìm ƯCLN: phân tích ra thừa số nguyên tố, chọn các thừa số nguyên tố chung, mỗi thừa số lấy số mũ nhỏ nhất rồi nhân lại. Ví dụ ƯCLN(24; 36) = 12." },
    { truoc: "Bội chung, BCNN", sau: "Bội chung là bội của tất cả các số đó; BCNN là bội chung nhỏ nhất khác 0.\nCách tìm BCNN: chọn các thừa số nguyên tố chung và riêng, mỗi thừa số lấy số mũ lớn nhất rồi nhân lại. Ví dụ BCNN(8; 10) = 40." },
    { truoc: "Dùng ƯCLN để giải bài toán", sau: "Bài toán chia đều thành nhiều nhất các phần, nhóm, tổ… ⇒ dùng ƯCLN.\nVí dụ: chia 76 nam và 84 nữ vào các tổ sao cho mỗi tổ có số nam bằng nhau và số nữ bằng nhau, nhiều nhất: ƯCLN(76; 84) = 4 tổ." },
    { truoc: "Dùng BCNN để giải bài toán", sau: "Bài toán “sau ít nhất bao lâu thì cùng xảy ra” hoặc “số nhỏ nhất chia hết cho nhiều số” ⇒ dùng BCNN.\nVí dụ: Thủy 4 ngày, Hà 6 ngày, Tuấn 7 ngày một lần: BCNN(4; 6; 7) = 84 ngày." },
    { truoc: "Cách trình bày", sau: "1) Chọn đúng dạng (ƯCLN hay BCNN). 2) Phân tích ra thừa số nguyên tố. 3) Tính. 4) Kiểm tra lại với đề và kết luận." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Số nào sau đây là ước của 50?", phuongAn: ["15", "18", "30", "25"], dapAn: 3, giaiThich: "50 : 25 = 2." },
    { loai: "chon", cauHoi: "Các ước là số tự nhiên nhỏ hơn 10 của 30 là", phuongAn: ["1; 2; 3; 5", "1; 2; 3; 4; 5", "1; 2; 3; 5; 6", "2; 3; 4; 5; 6"], dapAn: 2, giaiThich: "Ư(30) gồm 1, 2, 3, 5, 6, 10, 15, 30." },
    { loai: "chon", cauHoi: "Số nào sau đây là bội của 13?", phuongAn: ["25", "26", "38", "51"], dapAn: 1, giaiThich: "26 = 13·2." },
    { loai: "chon", cauHoi: "Các bội của 8 nhỏ hơn 40 là", phuongAn: ["0; 8; 24; 32", "0; 8; 16; 32", "8; 16; 24; 32", "0; 8; 16; 24; 32"], dapAn: 3, giaiThich: "8·0, 8·1, … 8·4." },
    { loai: "chon", cauHoi: "Chọn phát biểu SAI:", phuongAn: ["Mọi số tự nhiên chỉ có ước là 1 và chính nó", "Số 0 là bội của mọi số tự nhiên khác 0", "Nếu a chia hết cho b thì b là ước của a (b ≠ 0)", "Nếu a chia hết cho b thì a là bội của b (b ≠ 0)"], dapAn: 0, giaiThich: "Chỉ số nguyên tố mới có đúng hai ước." },
    { loai: "chon", cauHoi: "ƯCLN(24; 36) là", phuongAn: ["1", "6", "12", "24"], dapAn: 2, giaiThich: "24 = 2³·3; 36 = 2²·3² ⇒ ƯCLN = 2²·3 = 12." },
    { loai: "chon", cauHoi: "BCNN(8; 10) là", phuongAn: ["20", "40", "80", "18"], dapAn: 1, giaiThich: "8 = 2³; 10 = 2·5 ⇒ BCNN = 2³·5 = 40." },
    { loai: "chon", cauHoi: "Đội có 76 nam và 84 nữ chia vào các tổ có số nam bằng nhau, số nữ bằng nhau. Chia được nhiều nhất bao nhiêu tổ?", phuongAn: ["2", "4", "6", "8"], dapAn: 1, giaiThich: "ƯCLN(76; 84) = 4." },
    { loai: "chon", cauHoi: "Khu đất hình chữ nhật 52 m × 36 m chia thành các hình vuông bằng nhau. Cạnh hình vuông lớn nhất là", phuongAn: ["2 m", "4 m", "6 m", "9 m"], dapAn: 1, giaiThich: "ƯCLN(52; 36) = 4." },
    { loai: "chon", cauHoi: "Thủy 4 ngày, Hà 6 ngày đến câu lạc bộ một lần, Tuấn mỗi chủ nhật (7 ngày). Hôm nay cả ba gặp nhau, sau ít nhất bao nhiêu ngày thì lại gặp nhau?", phuongAn: ["42", "84", "28", "168"], dapAn: 1, giaiThich: "BCNN(4; 6; 7) = 84." },
    { loai: "chon", cauHoi: "Học sinh khoảng 700 đến 800 em, xếp 40 em hoặc 45 em một xe đều vừa đủ. Số học sinh là", phuongAn: ["720", "760", "780", "800"], dapAn: 0, giaiThich: "BCNN(40; 45) = 360, bội trong khoảng là 720." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về ƯCLN, BCNN:", y: [
      { noiDung: "ƯCLN(24; 180) = 12.", dung: true },
      { noiDung: "BCNN của hai số bất kì luôn lớn hơn hoặc bằng mỗi số đó.", dung: true },
      { noiDung: "ƯCLN(30; 90) = 90.", dung: false },
      { noiDung: "Nếu a chia hết cho b thì ƯCLN(a; b) = b.", dung: true }],
      giaiThich: "ƯCLN(30; 90) = 30." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về ước và bội:", y: [
      { noiDung: "Số 1 là ước của mọi số tự nhiên.", dung: true },
      { noiDung: "Số 0 là bội của mọi số tự nhiên khác 0.", dung: true },
      { noiDung: "Ư(12) = {1; 2; 3; 4; 6; 12}.", dung: true },
      { noiDung: "Số nguyên tố có ba ước.", dung: false }],
      giaiThich: "Số nguyên tố có đúng hai ước." },
    { loai: "traloingan", cauHoi: "Tìm ƯCLN(30; 90). (nhập số)", dapAnChapNhan: ["30"], giaiThich: "90 chia hết cho 30." },
    { loai: "traloingan", cauHoi: "Tìm BCNN(24; 10). (nhập số)", dapAnChapNhan: ["120"], giaiThich: "24 = 2³·3; 10 = 2·5 ⇒ 2³·3·5 = 120." }
  ],
  tuLuan: [
    { de: "Tìm ƯCLN và BCNN của: a) 300 và 280; b) 14; 21 và 56.",
      loiGiai: "a) 300 = 2²·3·5²; 280 = 2³·5·7. ƯCLN = 2²·5 = 20; BCNN = 2³·3·5²·7 = 4200.\nb) 14 = 2·7; 21 = 3·7; 56 = 2³·7. ƯCLN = 7; BCNN = 2³·3·7 = 168." },
    { de: "Lớp của An chuẩn bị 240 thanh sô cô la và 160 cái bánh để chia thành các phần quà như nhau. Hỏi chuẩn bị được nhiều nhất bao nhiêu phần quà? Mỗi phần có mấy thanh sô cô la và mấy cái bánh?",
      loiGiai: "ƯCLN(240; 160) = 80 ⇒ nhiều nhất 80 phần quà.\nMỗi phần có 240 : 80 = 3 thanh sô cô la và 160 : 80 = 2 cái bánh." },
    { de: "Lớp 6A có 42 học sinh, 6B có 36, 6C có 30. Ba lớp xếp thành cùng một số hàng dọc như nhau, không lớp nào có người lẻ hàng. Tính số hàng dọc nhiều nhất có thể xếp.",
      loiGiai: "Số hàng là ước chung của 42, 36, 30, nhiều nhất là ƯCLN(42; 36; 30) = 6. Vậy xếp được nhiều nhất 6 hàng dọc." },
    { de: "Lớp 6A có 20 bạn nam và 16 bạn nữ chia thành các nhóm nhỏ gồm cả nam và nữ, số nam và số nữ chia đều vào các nhóm. Chia được nhiều nhất bao nhiêu nhóm? Mỗi nhóm có bao nhiêu nam, bao nhiêu nữ?",
      loiGiai: "ƯCLN(20; 16) = 4 ⇒ nhiều nhất 4 nhóm. Mỗi nhóm có 20 : 4 = 5 nam và 16 : 4 = 4 nữ." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l6-hk1-toan-dc03", lop: 6, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Số nguyên (so sánh, cộng, trừ, số đối, trục số)",
  youtube: "https://www.youtube.com/watch?v=CGoCjPhhF5w",
  lyThuyet: [
    { truoc: "Số nguyên và trục số", sau: "Tập hợp số nguyên ℤ gồm số nguyên dương, số 0 và số nguyên âm. Trên trục số, số nguyên âm nằm bên trái số 0, số nguyên dương nằm bên phải.\nVí dụ: điểm cách 0 bốn đơn vị theo chiều âm biểu diễn số −4. Năm 776 trước Công nguyên được viết −776." },
    { truoc: "Số đối", sau: "Hai số nguyên có tổng bằng 0 gọi là hai số đối nhau (a và −a). Số đối của 7 là −7, số đối của −3 là 3. Tổng của hai số đối nhau bằng 0." },
    { truoc: "So sánh số nguyên", sau: "Trên trục số, số ở bên trái nhỏ hơn số ở bên phải. Mọi số âm nhỏ hơn 0 và nhỏ hơn mọi số dương. Hai số âm: số nào có giá trị tuyệt đối lớn hơn thì nhỏ hơn.\nVí dụ: −2022 < −2021 < −12 < −5." },
    { truoc: "Cộng hai số nguyên", sau: "• Cùng dấu: cộng giá trị tuyệt đối, giữ nguyên dấu. (−8) + (−12) = −20.\n• Khác dấu: lấy số có giá trị tuyệt đối lớn trừ số có giá trị tuyệt đối nhỏ, dấu của số có giá trị tuyệt đối lớn. 15 + (−27) = −12." },
    { truoc: "Trừ hai số nguyên", sau: "a − b = a + (−b). Ví dụ: 9 − (−4) = 9 + 4 = 13; (−9) − (−4) = −9 + 4 = −5.\nQuy tắc dấu ngoặc: có dấu “−” đằng trước thì đổi dấu mọi số hạng trong ngoặc." },
    { truoc: "Tìm x và ước nguyên", sau: "Tìm x: chuyển vế đổi dấu. x + 7 = 2 ⇒ x = 2 − 7 = −5; 10 − x = 4 ⇒ x = 6.\nƯớc nguyên của 2 là −2; −1; 1; 2. Các số nguyên x thỏa −4 < x < 4 là −3; −2; −1; 0; 1; 2; 3 (tổng bằng 0)." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Điểm cách 0 bốn đơn vị theo chiều âm là", phuongAn: ["4", "−4", "3", "−3"], dapAn: 1, giaiThich: "Chiều âm: −4." },
    { loai: "chon", cauHoi: "Số nguyên chỉ năm “Thế vận hội đầu tiên diễn ra năm 776 trước Công nguyên” là", phuongAn: ["−1776", "776", "−776", "1776"], dapAn: 2, giaiThich: "Trước Công nguyên là số âm." },
    { loai: "chon", cauHoi: "Tổng của hai số đối nhau là", phuongAn: ["10", "1", "−1", "0"], dapAn: 3, giaiThich: "a + (−a) = 0." },
    { loai: "chon", cauHoi: "Kết quả của (−8) + 6 + (−12) là", phuongAn: ["14", "−14", "10", "−10"], dapAn: 1, giaiThich: "−8 + 6 = −2; −2 − 12 = −14." },
    { loai: "chon", cauHoi: "Sắp xếp −5; −12; −2021; −2022 theo thứ tự tăng dần:", phuongAn: ["−2022; −2021; −12; −5", "−2021; −2022; −12; −5", "−12; −5; −2021; −2022", "−5; −12; −2021; −2022"], dapAn: 0, giaiThich: "Số âm có giá trị tuyệt đối lớn thì nhỏ hơn." },
    { loai: "chon", cauHoi: "Tập các ước nguyên của 2 là", phuongAn: ["{1; 2}", "{−2; −1; 1; 2}", "{−2; 2}", "{0; 1; 2}"], dapAn: 1, giaiThich: "Mỗi ước dương có thêm số đối." },
    { loai: "chon", cauHoi: "Số đối của −7 là", phuongAn: ["−7", "7", "0", "1/7"], dapAn: 1, giaiThich: "−(−7) = 7." },
    { loai: "chon", cauHoi: "Tổng các số nguyên x thỏa −4 < x < 4 là", phuongAn: ["−4", "4", "0", "−8"], dapAn: 2, giaiThich: "Các số đối nhau triệt tiêu nhau." },
    { loai: "chon", cauHoi: "Tính (−9) − (−4).", phuongAn: ["−13", "−5", "5", "13"], dapAn: 1, giaiThich: "−9 + 4 = −5." },
    { loai: "chon", cauHoi: "Tìm x biết x + 7 = 2.", phuongAn: ["9", "−9", "5", "−5"], dapAn: 3, giaiThich: "x = 2 − 7 = −5." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về số nguyên:", y: [
      { noiDung: "Mọi số nguyên âm đều nhỏ hơn 0.", dung: true },
      { noiDung: "−5 > −2.", dung: false },
      { noiDung: "Số đối của 0 là 0.", dung: true },
      { noiDung: "Tổng hai số nguyên âm là một số nguyên âm.", dung: true }],
      giaiThich: "−5 < −2 vì −5 nằm bên trái −2 trên trục số." },
    { loai: "dungsai", cauDan: "Xét các phép tính:", y: [
      { noiDung: "15 + (−27) = −12.", dung: true },
      { noiDung: "(−20) + 5 = −25.", dung: false },
      { noiDung: "9 − (−4) = 13.", dung: true },
      { noiDung: "(−3) + 3 = 0.", dung: true }],
      giaiThich: "(−20) + 5 = −15." },
    { loai: "traloingan", cauHoi: "Tính (−8) + (−12). (nhập số)", dapAnChapNhan: ["-20", "−20"], giaiThich: "Cùng dấu âm: −(8 + 12) = −20." },
    { loai: "traloingan", cauHoi: "Tìm x biết 10 − x = 4. (nhập số)", dapAnChapNhan: ["6"], giaiThich: "x = 10 − 4 = 6." }
  ],
  tuLuan: [
    { de: "Thực hiện phép tính: a) 15 + (−27); b) (−9) − (−4); c) (−8) + 6 + (−12); d) 25 − (−5) + (−30).",
      loiGiai: "a) −12.\nb) −9 + 4 = −5.\nc) −2 + (−12) = −14.\nd) 25 + 5 − 30 = 0." },
    { de: "Tìm số nguyên x biết: a) x + 7 = 2; b) 10 − x = 4; c) x − (−3) = 1.",
      loiGiai: "a) x = 2 − 7 = −5.\nb) x = 10 − 4 = 6.\nc) x + 3 = 1 ⇒ x = −2." },
    { de: "Sắp xếp các số −5; 3; −12; 0; −2021; 7 theo thứ tự tăng dần và tìm số đối của từng số.",
      loiGiai: "Tăng dần: −2021 < −12 < −5 < 0 < 3 < 7.\nSố đối: 2021; 12; 5; 0; −3; −7." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l6-hk1-toan-dc04", lop: 6, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Các hình phẳng trong thực tiễn, chu vi, diện tích, đối xứng",
  youtube: "https://www.youtube.com/watch?v=RGHxNyFkFT0",
  lyThuyet: [
    { truoc: "Tam giác đều, hình vuông, lục giác đều", sau: "• Tam giác đều: 3 cạnh bằng nhau, 3 góc bằng nhau.\n• Hình vuông: 4 cạnh bằng nhau, 4 góc vuông, hai đường chéo bằng nhau và vuông góc.\n• Lục giác đều: 6 cạnh bằng nhau, 6 góc bằng nhau." },
    { truoc: "Hình chữ nhật, hình thoi", sau: "• Hình chữ nhật: 4 góc vuông, hai đường chéo bằng nhau, cắt nhau tại trung điểm mỗi đường. Chu vi = 2(a + b); diện tích = a·b.\n• Hình thoi: 4 cạnh bằng nhau, hai đường chéo vuông góc, cắt nhau tại trung điểm mỗi đường. Diện tích = (d₁·d₂)/2; chu vi = 4a." },
    { truoc: "Hình bình hành, hình thang cân", sau: "• Hình bình hành: các cạnh đối song song và bằng nhau, hai đường chéo cắt nhau tại trung điểm; S = đáy·chiều cao.\n• Hình thang cân: hai cạnh đáy song song, hai cạnh bên bằng nhau, hai góc kề một đáy bằng nhau, hai đường chéo bằng nhau." },
    { truoc: "Công thức chu vi và diện tích", sau: "Hình vuông cạnh a: P = 4a; S = a². Hình chữ nhật: P = 2(a + b); S = a·b.\nVí dụ: hình vuông cạnh 5 cm có chu vi 20 cm và diện tích 25 cm². Đổi đơn vị: 1 dm = 10 cm; 1 dm² = 100 cm²." },
    { truoc: "Đối xứng", sau: "• Hình có trục đối xứng: tam giác đều (3 trục), hình vuông (4 trục), hình chữ nhật (2 trục), hình thoi (2 trục), hình thang cân (1 trục), lục giác đều (6 trục).\n• Hình có tâm đối xứng: hình bình hành, hình chữ nhật, hình thoi, hình vuông, lục giác đều. Tam giác đều và hình thang cân không có tâm đối xứng." },
    { truoc: "Bài toán thực tế", sau: "Rào quanh khu vườn hình chữ nhật: dùng chu vi. Lát gạch, phủ cỏ, trồng cây: dùng diện tích.\nSố gạch = diện tích sân : diện tích một viên (cùng đơn vị)." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Hình vuông cạnh 5 cm có chu vi và diện tích lần lượt là", phuongAn: ["20 cm và 25 cm²", "25 cm và 20 cm²", "20 cm² và 25 cm", "20 cm và 10 cm²"], dapAn: 0, giaiThich: "P = 4·5 = 20 cm; S = 25 cm²." },
    { loai: "chon", cauHoi: "Hình thang cân có hai đáy 6 cm và 12 cm, cạnh bên 7 cm. Chu vi là", phuongAn: ["25 cm", "45 cm", "32 cm", "30 cm"], dapAn: 2, giaiThich: "6 + 12 + 7 + 7 = 32 cm." },
    { loai: "chon", cauHoi: "Hình thoi có chu vi 40 cm thì độ dài cạnh là", phuongAn: ["1 dm", "20 cm", "10 dm", "40 cm"], dapAn: 0, giaiThich: "40 : 4 = 10 cm = 1 dm." },
    { loai: "chon", cauHoi: "Hình bình hành có đáy 1 dm và chiều cao 5 cm. Diện tích là", phuongAn: ["5 cm²", "5 dm²", "50 cm²", "50 dm²"], dapAn: 2, giaiThich: "10 cm · 5 cm = 50 cm²." },
    { loai: "chon", cauHoi: "Dùng dây thép gai rào quanh khu vườn hình chữ nhật 20 m × 30 m. Cần bao nhiêu mét dây?", phuongAn: ["80 m", "90 m", "100 m", "110 m"], dapAn: 2, giaiThich: "2·(20 + 30) = 100 m." },
    { loai: "chon", cauHoi: "Tam giác đều có bao nhiêu trục đối xứng?", phuongAn: ["2", "3", "4", "5"], dapAn: 1, giaiThich: "Ba trục (ba đường cao)." },
    { loai: "chon", cauHoi: "Hình nào dưới đây không có tâm đối xứng?", phuongAn: ["Lục giác đều", "Tam giác đều", "Hình bình hành", "Hình thoi"], dapAn: 1, giaiThich: "Tam giác đều không có tâm đối xứng." },
    { loai: "chon", cauHoi: "Tính chất nào KHÔNG phải của hình thang cân?", phuongAn: ["Hai đường chéo bằng nhau", "Các góc đối bằng nhau", "Hai cạnh đáy song song", "Hai cạnh bên bằng nhau"], dapAn: 1, giaiThich: "Hình thang cân có hai góc kề một đáy bằng nhau, không phải các góc đối." },
    { loai: "chon", cauHoi: "Phát biểu nào sau đây SAI?", phuongAn: ["Hình vuông có hai đường chéo vuông góc", "Hình lục giác đều có sáu góc bằng nhau", "Hình tam giác đều có ba đường chéo bằng nhau", "Hình vuông có bốn góc bằng nhau bằng 90°"], dapAn: 2, giaiThich: "Tam giác không có đường chéo." },
    { loai: "chon", cauHoi: "Tính diện tích hình bình hành có một cạnh 20 cm và chiều cao tương ứng 5 cm.", phuongAn: ["25 cm²", "50 cm²", "100 cm²", "200 cm²"], dapAn: 2, giaiThich: "20·5 = 100 cm²." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về các hình phẳng:", y: [
      { noiDung: "Hình chữ nhật có 4 góc vuông, hai đường chéo bằng nhau.", dung: true },
      { noiDung: "Hình thoi có 4 cạnh bằng nhau.", dung: true },
      { noiDung: "Hình thoi có 4 góc bằng nhau.", dung: false },
      { noiDung: "Hình bình hành có hai cạnh đối bằng nhau.", dung: true }],
      giaiThich: "Hình thoi chỉ có các góc đối bằng nhau." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về đối xứng:", y: [
      { noiDung: "Hình vuông có 4 trục đối xứng.", dung: true },
      { noiDung: "Hình thang cân có trục đối xứng nhưng không có tâm đối xứng.", dung: true },
      { noiDung: "Hình thoi có tâm đối xứng nhưng không có trục đối xứng.", dung: false },
      { noiDung: "Hình bình hành có tâm đối xứng.", dung: true }],
      giaiThich: "Hình thoi có 2 trục đối xứng." },
    { loai: "traloingan", cauHoi: "Chu vi hình chữ nhật có chiều dài 30 m và chiều rộng 20 m là bao nhiêu mét? (nhập số)", dapAnChapNhan: ["100"], giaiThich: "2·(30 + 20) = 100." },
    { loai: "traloingan", cauHoi: "Tam giác đều MNP có MN = 12 cm. Độ dài cạnh NP là bao nhiêu cm? (nhập số)", dapAnChapNhan: ["12"], giaiThich: "Ba cạnh bằng nhau." }
  ],
  tuLuan: [
    { de: "Sân bóng mini hình chữ nhật có chiều rộng 25 m, chiều dài gấp đôi chiều rộng. Phủ cỏ nhân tạo giá 180 000 đồng/m². a) Tính diện tích sân. b) Cần bao nhiêu tiền mua cỏ?",
      loiGiai: "a) Chiều dài 50 m; diện tích = 25·50 = 1250 m².\nb) Tiền = 1250·180 000 = 225 000 000 đồng." },
    { de: "Một mảnh vườn hình chữ nhật có chiều rộng 30 m, chiều dài gấp 2 lần chiều rộng. a) Tính chu vi. b) Xung quanh cắm cọc làm hàng rào, cứ 2 m cắm một cọc và bớt một cửa ra vào rộng 4 m. Cần bao nhiêu cọc?",
      loiGiai: "a) Dài 60 m; chu vi = 2·(30 + 60) = 180 m.\nb) Đoạn cần rào: 180 − 4 = 176 m; số cọc: 176 : 2 = 88 cọc (hàng rào khép kín)." },
    { de: "Chu vi một hình chữ nhật là 236 cm, chiều rộng kém chiều dài 26 cm. Tính diện tích hình chữ nhật. Hình thoi có chu vi 36 cm, đường chéo lớn 16 cm, đường chéo nhỏ bằng nửa đường chéo lớn: tính cạnh và diện tích.",
      loiGiai: "• Nửa chu vi: 118 cm; dài = (118 + 26)/2 = 72 cm; rộng = 46 cm; S = 72·46 = 3312 cm².\n• Cạnh hình thoi: 36 : 4 = 9 cm; đường chéo nhỏ 8 cm; S = (16·8)/2 = 64 cm²." },
    { de: "Ông An có sân hình chữ nhật ABCD với AB = 10 m, AD = 14 m. Ông lát gạch hình vuông cạnh 50 cm. Tính diện tích sân và số viên gạch cần dùng.",
      loiGiai: "S = 10·14 = 140 m². Một viên gạch: 0,5·0,5 = 0,25 m². Số gạch = 140 : 0,25 = 560 viên." }
  ],
  canKiemTra: true
});
