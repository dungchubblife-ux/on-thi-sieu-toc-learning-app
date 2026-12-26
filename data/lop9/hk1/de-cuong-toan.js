/* Bài ôn theo ĐỀ CƯƠNG CUỐI KÌ 1 Toán 9 của trường (bản 2025-2026). Soạn 15/12/2026.
   LƯU Ý: trong file Word của trường, công thức toán là hình ảnh nên Emily không đọc được.
   Phần chữ (các bài toán có lời văn, danh sách nội dung ôn) lấy từ đề cương; các câu còn lại
   Emily tự soạn theo đúng các chuyên đề trong đề cương. Đáp án do Emily tự giải: giáo viên nên rà lại. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  id: "l9-hk1-toan-dc01", lop: 9, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Căn bậc hai, căn thức bậc hai và căn bậc ba",
  youtube: "https://www.youtube.com/watch?v=bPw4f-14IjI",
  lyThuyet: [
    { truoc: "Căn bậc hai của một số", sau: "Căn bậc hai của số a ≥ 0 là số x sao cho x² = a.\n• a > 0: có hai căn bậc hai là √a và −√a.\n• a = 0: căn bậc hai là 0.\n• a < 0: không có căn bậc hai.\nCăn bậc hai số học của a là √a ≥ 0." },
    { truoc: "Điều kiện xác định và hằng đẳng thức √(A²)", sau: "√A xác định (có nghĩa) khi A ≥ 0.\n√(A²) = |A|: bằng A nếu A ≥ 0, bằng −A nếu A < 0." },
    { truoc: "Khai căn bậc hai với phép nhân và phép chia", sau: "• √(A·B) = √A · √B (A ≥ 0, B ≥ 0).\n• √(A/B) = √A / √B (A ≥ 0, B > 0).\nDùng để rút gọn, ví dụ √12 · √3 = √36 = 6." },
    { truoc: "Đưa thừa số ra ngoài và vào trong dấu căn", sau: "• √(A²·B) = |A|·√B (B ≥ 0).\n• A√B = √(A²·B) nếu A ≥ 0; A√B = −√(A²·B) nếu A < 0.\nVí dụ: √45 = √(9·5) = 3√5." },
    { truoc: "Khử mẫu và trục căn thức ở mẫu", sau: "• A/√B = A√B / B (B > 0).\n• 1/(√a + √b) = (√a − √b)/(a − b); 1/(√a − √b) = (√a + √b)/(a − b) (a, b ≥ 0, a ≠ b).\nVí dụ: 1/(√3 − 1) = (√3 + 1)/2." },
    { truoc: "Căn bậc ba", sau: "∛a = x khi x³ = a. Căn bậc ba xác định với mọi số a (kể cả số âm).\nVí dụ: ∛27 = 3; ∛(−8) = −2.\nTính chất: ∛(ab) = ∛a · ∛b; ∛(a/b) = ∛a / ∛b (b ≠ 0)." },
    { truoc: "Các bước giải bài toán rút gọn biểu thức chứa căn", sau: "1) Tìm điều kiện xác định.\n2) Phân tích tử và mẫu thành nhân tử, quy đồng nếu cần.\n3) Rút gọn.\n4) Thay giá trị của x (nhớ kiểm tra x thỏa điều kiện) hoặc giải phương trình, bất phương trình theo yêu cầu." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Căn bậc hai của 16 là", phuongAn: ["4", "−4", "4 và −4", "8"], dapAn: 2, giaiThich: "Số dương có hai căn bậc hai đối nhau: 4 và −4." },
    { loai: "chon", cauHoi: "Biểu thức √(x − 3) xác định khi", phuongAn: ["x ≤ 3", "x > 3", "x ≥ 3", "x ≠ 3"], dapAn: 2, giaiThich: "Cần x − 3 ≥ 0, tức x ≥ 3." },
    { loai: "chon", cauHoi: "Giá trị của √((−9)²) là", phuongAn: ["−9", "9", "81", "−81"], dapAn: 1, giaiThich: "√((−9)²) = |−9| = 9." },
    { loai: "chon", cauHoi: "Kết quả của phép tính √12 · √3 là", phuongAn: ["4", "6", "9", "36"], dapAn: 1, giaiThich: "√12 · √3 = √36 = 6." },
    { loai: "chon", cauHoi: "Đưa thừa số ra ngoài dấu căn: √45 bằng", phuongAn: ["5√3", "3√5", "9√5", "15"], dapAn: 1, giaiThich: "√45 = √(9·5) = 3√5." },
    { loai: "chon", cauHoi: "Với a < 0, √(a²) bằng", phuongAn: ["a", "−a", "a²", "−a²"], dapAn: 1, giaiThich: "√(a²) = |a| = −a khi a < 0." },
    { loai: "chon", cauHoi: "Kết quả trục căn thức ở mẫu của 1/(√3 − 1) là", phuongAn: ["√3 + 1", "(√3 + 1)/2", "√3 − 1", "(√3 − 1)/2"], dapAn: 1, giaiThich: "Nhân tử và mẫu với √3 + 1: (√3 + 1)/(3 − 1) = (√3 + 1)/2." },
    { loai: "chon", cauHoi: "Giá trị của ∛27 là", phuongAn: ["9", "3", "−3", "81"], dapAn: 1, giaiThich: "3³ = 27 nên ∛27 = 3." },
    { loai: "dungsai", cauDan: "Xét các phát biểu:", y: [
      { noiDung: "√16 = 4.", dung: true },
      { noiDung: "Căn bậc hai của 25 là 5.", dung: false },
      { noiDung: "√(x − 1) xác định khi x ≥ 1.", dung: true },
      { noiDung: "√(a²) = a với mọi số thực a.", dung: false }],
      giaiThich: "Căn bậc hai của 25 là 5 và −5 (căn bậc hai số học mới là 5). √(a²) = |a| nên chỉ bằng a khi a ≥ 0." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về căn bậc ba và phép biến đổi căn:", y: [
      { noiDung: "∛(−27) = −3.", dung: true },
      { noiDung: "√3 · √12 = 6.", dung: true },
      { noiDung: "2√5 = √10.", dung: false },
      { noiDung: "√(9/4) = 9/2.", dung: false }],
      giaiThich: "2√5 = √20; √(9/4) = 3/2." },
    { loai: "traloingan", cauHoi: "Tính √81 = ? (nhập số)", dapAnChapNhan: ["9"], giaiThich: "9² = 81 nên √81 = 9." },
    { loai: "traloingan", cauHoi: "Tính ∛125 = ? (nhập số)", dapAnChapNhan: ["5"], giaiThich: "5³ = 125 nên ∛125 = 5." }
  ],
  tuLuan: [
    { de: "Rút gọn A = √12 + √27 − √48.",
      loiGiai: "√12 = 2√3; √27 = 3√3; √48 = 4√3.\nA = 2√3 + 3√3 − 4√3 = √3." },
    { de: "Cho A = (x − 4)/(√x + 2) với x ≥ 0.\na) Rút gọn A.\nb) Tính A khi x = 49.\nc) Tìm x để A = 3.",
      loiGiai: "a) x − 4 = (√x − 2)(√x + 2) nên A = √x − 2.\nb) x = 49: √x = 7 nên A = 7 − 2 = 5.\nc) A = 3 ⇔ √x − 2 = 3 ⇔ √x = 5 ⇔ x = 25 (thỏa x ≥ 0)." },
    { de: "Tính giá trị của biểu thức 1/(√5 − 2) − 1/(√5 + 2).",
      loiGiai: "1/(√5 − 2) = (√5 + 2)/(5 − 4) = √5 + 2.\n1/(√5 + 2) = (√5 − 2)/(5 − 4) = √5 − 2.\nHiệu: (√5 + 2) − (√5 − 2) = 4." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l9-hk1-toan-dc02", lop: 9, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Hệ phương trình, phương trình, bất phương trình và bài toán lập phương trình",
  youtube: "https://www.youtube.com/watch?v=5lUG7jrxuNA",
  lyThuyet: [
    { truoc: "Phương trình và hệ hai phương trình bậc nhất hai ẩn", sau: "Phương trình bậc nhất hai ẩn: ax + by = c (a, b không đồng thời bằng 0), có vô số nghiệm (x₀; y₀).\nHệ hai phương trình bậc nhất hai ẩn: nghiệm chung của cả hai phương trình." },
    { truoc: "Hai cách giải hệ phương trình", sau: "• Phương pháp thế: rút một ẩn từ phương trình này, thế vào phương trình kia.\n• Phương pháp cộng đại số: nhân để hệ số của một ẩn bằng nhau (hoặc đối nhau), rồi trừ (hoặc cộng) hai phương trình." },
    { truoc: "Phương trình tích và phương trình chứa ẩn ở mẫu", sau: "• A·B = 0 ⇔ A = 0 hoặc B = 0.\n• Phương trình chứa ẩn ở mẫu: tìm ĐKXĐ (mẫu ≠ 0) → quy đồng, khử mẫu → giải → đối chiếu ĐKXĐ." },
    { truoc: "Bất đẳng thức và bất phương trình bậc nhất một ẩn", sau: "• a < b ⇒ a + c < b + c.\n• Nhân hai vế với c > 0: giữ chiều; nhân với c < 0: ĐỔI chiều.\nBPT dạng ax + b < 0 (hoặc >, ≤, ≥) với a ≠ 0. Khi chia hai vế cho số âm phải đổi chiều bất đẳng thức." },
    { truoc: "Các bước giải bài toán bằng cách lập hệ phương trình", sau: "Bước 1: Chọn ẩn, đặt điều kiện, biểu diễn các đại lượng khác theo ẩn.\nBước 2: Lập hệ phương trình (hoặc phương trình).\nBước 3: Giải.\nBước 4: Đối chiếu điều kiện rồi kết luận." },
    { truoc: "Công thức hay dùng khi lập phương trình", sau: "• Quãng đường S = v·t.\n• Xuôi dòng: v = v(ca nô) + v(nước); ngược dòng: v = v(ca nô) − v(nước).\n• Công việc: năng suất = 1 / thời gian hoàn thành một mình.\n• Giảm giá a%: giá mới = giá cũ × (1 − a/100)." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Cặp số (2; 1) là nghiệm của phương trình nào dưới đây?", phuongAn: ["x + y = 4", "2x − y = 3", "x − 2y = 1", "x + 2y = 5"], dapAn: 1, giaiThich: "Thay x = 2, y = 1: 2·2 − 1 = 3 đúng." },
    { loai: "chon", cauHoi: "Hệ phương trình x + y = 5 và x − y = 1 có nghiệm (x; y) là", phuongAn: ["(2; 3)", "(3; 2)", "(4; 1)", "(1; 4)"], dapAn: 1, giaiThich: "Cộng hai phương trình: 2x = 6 nên x = 3, suy ra y = 2." },
    { loai: "chon", cauHoi: "Điều kiện xác định của phương trình 1/(x − 2) = 3 là", phuongAn: ["x ≠ 0", "x ≠ 2", "x ≠ 3", "x > 2"], dapAn: 1, giaiThich: "Mẫu x − 2 ≠ 0 nên x ≠ 2." },
    { loai: "chon", cauHoi: "Nghiệm của bất phương trình 2x − 6 > 0 là", phuongAn: ["x > 3", "x < 3", "x > −3", "x < −3"], dapAn: 0, giaiThich: "2x > 6 ⇔ x > 3." },
    { loai: "chon", cauHoi: "Nghiệm của bất phương trình −3x ≤ 9 là", phuongAn: ["x ≤ −3", "x ≥ −3", "x ≥ 3", "x ≤ 3"], dapAn: 1, giaiThich: "Chia hai vế cho −3 (số âm) nên đổi chiều: x ≥ −3." },
    { loai: "chon", cauHoi: "Phương trình (x − 1)(x + 2) = 0 có tập nghiệm là", phuongAn: ["{1; 2}", "{−1; 2}", "{1; −2}", "{−1; −2}"], dapAn: 2, giaiThich: "x − 1 = 0 hoặc x + 2 = 0 nên x = 1 hoặc x = −2." },
    { loai: "chon", cauHoi: "Nếu a < b thì bất đẳng thức nào sau đây đúng?", phuongAn: ["−2a < −2b", "−2a > −2b", "−2a = −2b", "2a > 2b"], dapAn: 1, giaiThich: "Nhân hai vế với số âm thì đổi chiều: −2a > −2b." },
    { loai: "chon", cauHoi: "Hệ phương trình 2x + y = 7 và x − y = 2 có nghiệm (x; y) là", phuongAn: ["(3; 1)", "(1; 3)", "(2; 3)", "(4; −1)"], dapAn: 0, giaiThich: "Cộng hai phương trình: 3x = 9, x = 3; y = x − 2 = 1." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về phương trình, hệ phương trình:", y: [
      { noiDung: "Phương trình x + y = 2 có vô số nghiệm.", dung: true },
      { noiDung: "Hệ x + y = 1 và x + y = 3 vô nghiệm.", dung: true },
      { noiDung: "x = 2 là nghiệm của phương trình 1/(x − 2) = 1.", dung: false },
      { noiDung: "Nhân hai vế của bất phương trình với số âm thì giữ nguyên chiều.", dung: false }],
      giaiThich: "x = 2 làm mẫu bằng 0 nên không thỏa ĐKXĐ. Nhân với số âm phải đổi chiều." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về bất phương trình và phương trình tích:", y: [
      { noiDung: "x > 3 là nghiệm của bất phương trình 2x − 1 > 5.", dung: true },
      { noiDung: "x = 1 là một nghiệm của bất phương trình 3x − 2 ≤ 1.", dung: true },
      { noiDung: "−x > 2 tương đương với x > −2.", dung: false },
      { noiDung: "Phương trình (x − 3)(x + 1) = 0 chỉ có nghiệm x = 3.", dung: false }],
      giaiThich: "−x > 2 ⇔ x < −2. Phương trình tích còn có nghiệm x = −1." },
    { loai: "traloingan", cauHoi: "Nghiệm của phương trình 3x − 12 = 0 là x = ? (nhập số)", dapAnChapNhan: ["4"], giaiThich: "3x = 12 nên x = 4." },
    { loai: "traloingan", cauHoi: "Hệ x + y = 7 và x − y = 1 có nghiệm x = ? (nhập số)", dapAnChapNhan: ["4"], giaiThich: "Cộng hai phương trình: 2x = 8 nên x = 4 (y = 3)." }
  ],
  tuLuan: [
    { de: "a) Giải hệ phương trình: 2x + y = 5 và x − y = 1.\nb) Giải phương trình: (x − 3)(2x + 4) = 0.\nc) Giải bất phương trình: 3x − 5 < 7.",
      loiGiai: "a) Cộng hai phương trình: 3x = 6 ⇒ x = 2; y = x − 1 = 1. Nghiệm (2; 1).\nb) x − 3 = 0 hoặc 2x + 4 = 0 ⇒ x = 3 hoặc x = −2.\nc) 3x < 12 ⇒ x < 4." },
    { de: "Bạn Mạnh mua 5 quyển vở và 2 chiếc bút hết 62 000 đồng. Bạn Minh mua 3 quyển vở và 4 chiếc bút hết 54 000 đồng (cùng loại vở, bút). Tính giá mỗi quyển vở và mỗi chiếc bút.",
      loiGiai: "Gọi giá một quyển vở là x, một chiếc bút là y (đồng, x, y > 0).\nHệ: 5x + 2y = 62 000; 3x + 4y = 54 000.\nNhân phương trình đầu với 2: 10x + 4y = 124 000. Trừ cho phương trình sau: 7x = 70 000 ⇒ x = 10 000.\nThế vào: 2y = 62 000 − 50 000 = 12 000 ⇒ y = 6 000.\nĐáp số: vở 10 000 đồng, bút 6 000 đồng." },
    { de: "Bạn Bình mua một quyển từ điển và một món đồ chơi, tổng giá niêm yết là 750 nghìn đồng. Khi thanh toán, từ điển được giảm 20%, đồ chơi giảm 10%, Bình trả 630 nghìn đồng. Hỏi giá niêm yết của mỗi thứ?",
      loiGiai: "Gọi giá từ điển là x, đồ chơi là y (nghìn đồng).\nHệ: x + y = 750; 0,8x + 0,9y = 630.\nThế x = 750 − y: 0,8(750 − y) + 0,9y = 630 ⇒ 600 + 0,1y = 630 ⇒ y = 300; x = 450.\nĐáp số: từ điển 450 nghìn đồng, đồ chơi 300 nghìn đồng." },
    { de: "Một xe máy đi từ A đến B trong một thời gian dự định. Nếu tăng vận tốc thêm 14 km/h thì đến B sớm hơn dự định 2 giờ. Nếu giảm vận tốc đi 4 km/h thì đến B muộn hơn 1 giờ. Tính vận tốc và thời gian dự định.",
      loiGiai: "Gọi vận tốc dự định là v (km/h), thời gian dự định là t (giờ). Quãng đường AB = vt.\n(v + 14)(t − 2) = vt ⇒ 14t − 2v − 28 = 0 ⇒ v = 7t − 14.\n(v − 4)(t + 1) = vt ⇒ v − 4t − 4 = 0 ⇒ v = 4t + 4.\nSuy ra 7t − 14 = 4t + 4 ⇒ t = 6; v = 28.\nĐáp số: vận tốc 28 km/h, thời gian dự định 6 giờ." },
    { de: "Một ca nô đi xuôi dòng từ A đến B rồi ngược dòng từ B về A, cả đi lẫn về mất 3 giờ. Tốc độ ca nô khi nước lặng là 27 km/h, AB dài 40 km. Tính tốc độ dòng nước.",
      loiGiai: "Gọi tốc độ dòng nước là x (km/h, 0 < x < 27).\n40/(27 + x) + 40/(27 − x) = 3.\nQuy đồng: 40(27 − x) + 40(27 + x) = 3(729 − x²) ⇒ 2160 = 2187 − 3x² ⇒ x² = 9 ⇒ x = 3 (nhận), x = −3 (loại).\nĐáp số: 3 km/h." },
    { de: "Hai tổ cùng làm chung thì xong công việc trong 6 giờ. Sau 2 giờ làm chung thì tổ II được điều đi nơi khác, tổ I làm nốt phần còn lại trong 10 giờ. Hỏi mỗi tổ làm riêng thì sau bao lâu xong công việc?",
      loiGiai: "Mỗi giờ hai tổ làm được 1/6 công việc. Sau 2 giờ làm chung được 2/6 = 1/3, còn lại 2/3.\nTổ I làm 2/3 trong 10 giờ nên mỗi giờ làm 1/15 ⇒ tổ I làm một mình mất 15 giờ.\nMỗi giờ tổ II làm: 1/6 − 1/15 = 1/10 ⇒ tổ II làm một mình mất 10 giờ.\nĐáp số: tổ I 15 giờ, tổ II 10 giờ." },
    { de: "Một công nhân dự định làm 14 sản phẩm trong thời gian đã định. Thực tế được giao 21 sản phẩm nên để hoàn thành đúng thời gian, mỗi giờ phải làm thêm 3 sản phẩm. Tính năng suất dự định.",
      loiGiai: "Gọi năng suất dự định là x (sản phẩm/giờ, x > 0). Thời gian dự định: 14/x.\nThực tế năng suất x + 3, làm 21 sản phẩm: 21/(x + 3) = 14/x.\n21x = 14(x + 3) ⇒ 7x = 42 ⇒ x = 6.\nĐáp số: 6 sản phẩm/giờ." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l9-hk1-toan-dc03", lop: 9, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Hệ thức giữa cạnh và góc trong tam giác vuông",
  youtube: "https://www.youtube.com/watch?v=_I_igvDQru0",
  lyThuyet: [
    { truoc: "Tỉ số lượng giác của góc nhọn", sau: "Trong tam giác vuông, với góc nhọn α:\n• sin α = cạnh đối / cạnh huyền\n• cos α = cạnh kề / cạnh huyền\n• tan α = cạnh đối / cạnh kề\n• cot α = cạnh kề / cạnh đối" },
    { truoc: "Tỉ số lượng giác của hai góc phụ nhau", sau: "Nếu α + β = 90° thì:\nsin α = cos β; cos α = sin β; tan α = cot β; cot α = tan β.\nNgoài ra: tan α · cot α = 1; sin²α + cos²α = 1." },
    { truoc: "Một số giá trị đặc biệt", sau: "sin 30° = cos 60° = 1/2\nsin 45° = cos 45° = √2/2\nsin 60° = cos 30° = √3/2\ntan 45° = 1; tan 30° = √3/3; tan 60° = √3." },
    { truoc: "Hệ thức giữa cạnh và góc trong tam giác vuông", sau: "Tam giác ABC vuông tại A, BC = a, AC = b, AB = c:\n• b = a·sin B = a·cos C\n• c = a·sin C = a·cos B\n• b = c·tan B = c·cot C\n• c = b·tan C = b·cot B" },
    { truoc: "Định lí Pythagore", sau: "Tam giác ABC vuông tại A: BC² = AB² + AC².\nVí dụ AB = 3, AC = 4 thì BC = 5." },
    { truoc: "Giải tam giác vuông", sau: "Giải tam giác vuông là tìm tất cả các cạnh và góc chưa biết khi đã biết hai yếu tố (trong đó có ít nhất một cạnh).\nCách làm: dùng Pythagore, tỉ số lượng giác, và tổng hai góc nhọn bằng 90°." },
    { truoc: "Ứng dụng thực tế", sau: "Bài toán thang dựa tường, chiều cao cột, độ dốc, bóng của vật… được đưa về tam giác vuông rồi dùng sin, cos, tan.\nChú ý làm tròn đúng yêu cầu (số thập phân hoặc độ, phút)." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Cho tam giác ABC vuông tại A. Khi đó sin B bằng", phuongAn: ["AB/BC", "AC/BC", "AC/AB", "AB/AC"], dapAn: 1, giaiThich: "sin B = cạnh đối / cạnh huyền = AC/BC." },
    { loai: "chon", cauHoi: "Cho tam giác ABC vuông tại A. Khi đó tan B bằng", phuongAn: ["AB/AC", "AC/AB", "AC/BC", "AB/BC"], dapAn: 1, giaiThich: "tan B = đối / kề = AC/AB." },
    { loai: "chon", cauHoi: "Giá trị của sin 30° là", phuongAn: ["√3/2", "1/2", "√2/2", "1"], dapAn: 1, giaiThich: "sin 30° = 1/2." },
    { loai: "chon", cauHoi: "Nếu α + β = 90° thì sin α bằng", phuongAn: ["cos β", "sin β", "tan β", "cot β"], dapAn: 0, giaiThich: "Hai góc phụ nhau: sin góc này bằng cos góc kia." },
    { loai: "chon", cauHoi: "Tam giác ABC vuông tại A có BC = 10 cm, góc B = 30°. Độ dài AC là", phuongAn: ["5 cm", "5√3 cm", "10 cm", "20 cm"], dapAn: 0, giaiThich: "AC = BC·sin B = 10·sin 30° = 5 cm." },
    { loai: "chon", cauHoi: "Tam giác ABC vuông tại A có AB = 3, AC = 4. Khi đó sin C bằng", phuongAn: ["3/5", "4/5", "3/4", "4/3"], dapAn: 0, giaiThich: "BC = 5; sin C = AB/BC = 3/5." },
    { loai: "chon", cauHoi: "Giá trị của tan 45° là", phuongAn: ["0", "1/2", "1", "√3"], dapAn: 2, giaiThich: "tan 45° = 1." },
    { loai: "chon", cauHoi: "Một chiếc thang dài 5 m dựa vào tường và hợp với mặt đất một góc 60°. Khoảng cách từ chân thang đến tường là", phuongAn: ["2,5 m", "5√3/2 m", "2,5√3 m", "10 m"], dapAn: 0, giaiThich: "Khoảng cách = 5·cos 60° = 2,5 m." },
    { loai: "dungsai", cauDan: "Xét các phát biểu:", y: [
      { noiDung: "sin 30° = cos 60°.", dung: true },
      { noiDung: "tan α · cot α = 1 (α là góc nhọn).", dung: true },
      { noiDung: "Trong tam giác vuông, cạnh huyền nhỏ hơn mỗi cạnh góc vuông.", dung: false },
      { noiDung: "Khi góc nhọn α tăng thì cos α cũng tăng.", dung: false }],
      giaiThich: "Cạnh huyền là cạnh lớn nhất; khi góc nhọn tăng thì sin, tan tăng còn cos, cot giảm." },
    { loai: "dungsai", cauDan: "Cho tam giác ABC vuông tại A. Xét các hệ thức:", y: [
      { noiDung: "BC² = AB² + AC².", dung: true },
      { noiDung: "AB = BC·cos B.", dung: true },
      { noiDung: "AC = BC·cos B.", dung: false },
      { noiDung: "AB = AC·tan B.", dung: false }],
      giaiThich: "AC = BC·sin B (AC đối diện góc B). AC = AB·tan B nên AB = AC·cot B." },
    { loai: "traloingan", cauHoi: "Tam giác ABC vuông tại A có AB = 6, AC = 8. Độ dài BC bằng bao nhiêu? (nhập số)", dapAnChapNhan: ["10"], giaiThich: "BC² = 36 + 64 = 100 nên BC = 10." },
    { loai: "traloingan", cauHoi: "Biết α + β = 90° và sin α = 0,6. Tính cos β. (nhập số)", dapAnChapNhan: ["0,6", "0.6", "3/5"], giaiThich: "cos β = sin α = 0,6." }
  ],
  tuLuan: [
    { de: "Tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm. Tính BC, sin B, cos B, tan B và số đo góc B (làm tròn đến độ).",
      loiGiai: "BC = √(6² + 8²) = √100 = 10 cm.\nsin B = AC/BC = 8/10 = 0,8; cos B = AB/BC = 6/10 = 0,6; tan B = AC/AB = 8/6 = 4/3.\nsin B = 0,8 ⇒ góc B ≈ 53°." },
    { de: "Một chiếc thang dài 50 m dựa vào bức tường. Khoảng cách từ đầu chạm tường đến mặt đất là 43 m. Tính góc của thang với mặt đất (làm tròn đến độ) và khoảng cách từ chân thang đến tường (làm tròn đến 0,1 m).",
      loiGiai: "Gọi α là góc giữa thang và mặt đất: sin α = 43/50 = 0,86 ⇒ α ≈ 59°.\nKhoảng cách chân thang đến tường: √(50² − 43²) = √(2500 − 1849) = √651 ≈ 25,5 m." },
    { de: "Lúc 2 giờ đúng, kim giờ dài 4 cm và kim phút dài 6 cm. Tính khoảng cách giữa hai đầu kim.",
      loiGiai: "Lúc 2 giờ, kim phút chỉ số 12, kim giờ chỉ số 2, góc giữa hai kim là 60°.\nHạ đường cao từ đầu kim giờ xuống kim phút: chân đường cao cách tâm 4·cos 60° = 2 cm, độ dài đường cao 4·sin 60° = 2√3 cm.\nPhần còn lại trên kim phút: 6 − 2 = 4 cm.\nKhoảng cách: √(4² + (2√3)²) = √28 = 2√7 ≈ 5,29 cm." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l9-hk1-toan-dc04", lop: 9, hocKy: 1, mon: "toan",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1: Đường tròn, tiếp tuyến, vị trí tương đối",
  youtube: "https://www.youtube.com/watch?v=XOaoEWs2PfQ",
  lyThuyet: [
    { truoc: "Đường tròn và tính đối xứng", sau: "Đường tròn (O; R) gồm các điểm cách O một khoảng R.\n• Có tâm đối xứng là O và vô số trục đối xứng (mọi đường kính).\n• Đường kính là dây lớn nhất.\n• Đường kính vuông góc với dây thì đi qua trung điểm của dây (và ngược lại, với dây không đi qua tâm)." },
    { truoc: "Quan hệ giữa dây và khoảng cách đến tâm", sau: "• Hai dây bằng nhau ⇔ cách đều tâm.\n• Dây lớn hơn ⇔ gần tâm hơn.\nTính độ dài dây: nếu d là khoảng cách từ tâm đến dây thì dây = 2·√(R² − d²)." },
    { truoc: "Góc ở tâm, số đo cung", sau: "• Góc ở tâm có đỉnh là tâm đường tròn.\n• Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó.\n• Số đo cung lớn = 360° − số đo cung nhỏ.\n• Nửa đường tròn có số đo 180°." },
    { truoc: "Độ dài cung, diện tích hình quạt, hình vành khuyên", sau: "• Độ dài cung n°: l = πRn/180.\n• Diện tích hình quạt n°: S = πR²n/360.\n• Hình vành khuyên (hai đường tròn đồng tâm R > r): S = π(R² − r²)." },
    { truoc: "Vị trí tương đối của đường thẳng và đường tròn", sau: "Gọi d là khoảng cách từ tâm O đến đường thẳng:\n• d > R: không giao nhau.\n• d = R: tiếp xúc (đường thẳng là tiếp tuyến).\n• d < R: cắt nhau tại hai điểm." },
    { truoc: "Tiếp tuyến của đường tròn", sau: "• Dấu hiệu: đường thẳng đi qua một điểm của đường tròn và vuông góc với bán kính tại điểm đó là tiếp tuyến.\n• Hai tiếp tuyến cắt nhau tại M (tiếp điểm A, B): MA = MB; MO là phân giác của góc AMB; OM là phân giác của góc AOB." },
    { truoc: "Vị trí tương đối của hai đường tròn", sau: "Hai đường tròn (O; R) và (O'; r), R ≥ r, d = OO':\n• d > R + r: ngoài nhau.\n• d = R + r: tiếp xúc ngoài.\n• R − r < d < R + r: cắt nhau tại hai điểm.\n• d = R − r: tiếp xúc trong.\n• d < R − r: đựng nhau." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Đường tròn có bao nhiêu trục đối xứng?", phuongAn: ["Không có", "Một", "Hai", "Vô số"], dapAn: 3, giaiThich: "Mọi đường thẳng đi qua tâm đều là trục đối xứng." },
    { loai: "chon", cauHoi: "Đường tròn (O) bán kính 5 cm, khoảng cách từ O đến dây AB là 4 cm. Độ dài dây AB là", phuongAn: ["3 cm", "6 cm", "8 cm", "10 cm"], dapAn: 1, giaiThich: "Nửa dây = √(25 − 16) = 3 nên AB = 6 cm." },
    { loai: "chon", cauHoi: "Từ điểm M ngoài đường tròn (O) kẻ hai tiếp tuyến MA, MB. Biết MA = 5 cm thì MB bằng", phuongAn: ["2,5 cm", "5 cm", "10 cm", "Không xác định"], dapAn: 1, giaiThich: "Hai tiếp tuyến cắt nhau thì MA = MB." },
    { loai: "chon", cauHoi: "Góc ở tâm có số đo 80° thì cung nhỏ bị chắn có số đo", phuongAn: ["40°", "80°", "160°", "280°"], dapAn: 1, giaiThich: "Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó." },
    { loai: "chon", cauHoi: "Độ dài cung 90° của đường tròn bán kính 4 cm là", phuongAn: ["2π cm", "4π cm", "π cm", "8π cm"], dapAn: 0, giaiThich: "l = π·4·90/180 = 2π cm." },
    { loai: "chon", cauHoi: "Hai đường tròn (O; 3) và (O'; 5) có OO' = 8. Vị trí tương đối của chúng là", phuongAn: ["Ngoài nhau", "Tiếp xúc ngoài", "Cắt nhau", "Tiếp xúc trong"], dapAn: 1, giaiThich: "OO' = 8 = 3 + 5 nên hai đường tròn tiếp xúc ngoài." },
    { loai: "chon", cauHoi: "Đường tròn (O; 5 cm) và đường thẳng d cách O một khoảng 4 cm. Vị trí tương đối là", phuongAn: ["Không giao nhau", "Tiếp xúc", "Cắt nhau tại hai điểm", "Không xác định được"], dapAn: 2, giaiThich: "d = 4 < R = 5 nên đường thẳng cắt đường tròn tại hai điểm." },
    { loai: "chon", cauHoi: "Diện tích hình quạt tròn bán kính 6 cm, ứng với cung 60° là", phuongAn: ["6π cm²", "12π cm²", "36π cm²", "3π cm²"], dapAn: 0, giaiThich: "S = π·36·60/360 = 6π cm²." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về đường tròn:", y: [
      { noiDung: "Đường kính là dây lớn nhất của đường tròn.", dung: true },
      { noiDung: "Dây càng gần tâm thì càng nhỏ.", dung: false },
      { noiDung: "Số đo của nửa đường tròn bằng 180°.", dung: true },
      { noiDung: "Hai đường tròn có đúng một điểm chung thì cắt nhau.", dung: false }],
      giaiThich: "Dây càng gần tâm thì càng lớn. Hai đường tròn có đúng một điểm chung thì tiếp xúc nhau." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về tiếp tuyến và vị trí tương đối:", y: [
      { noiDung: "Đường thẳng vuông góc với bán kính tại mút nằm trên đường tròn là tiếp tuyến.", dung: true },
      { noiDung: "Hai tiếp tuyến cắt nhau tại M thì M cách đều hai tiếp điểm.", dung: true },
      { noiDung: "Hai đường tròn (O; R), (O'; r) với R > r và OO' = R − r thì tiếp xúc ngoài.", dung: false },
      { noiDung: "Nếu khoảng cách từ tâm đến đường thẳng nhỏ hơn bán kính thì đường thẳng không cắt đường tròn.", dung: false }],
      giaiThich: "OO' = R − r là tiếp xúc trong. d < R thì đường thẳng cắt đường tròn tại hai điểm." },
    { loai: "traloingan", cauHoi: "Số đo của nửa đường tròn bằng bao nhiêu độ? (nhập số)", dapAnChapNhan: ["180", "180°"], giaiThich: "Nửa đường tròn có số đo 180°." },
    { loai: "traloingan", cauHoi: "Hai đường tròn (O; 5 cm) và (O'; 3 cm) tiếp xúc ngoài thì OO' bằng bao nhiêu cm? (nhập số)", dapAnChapNhan: ["8"], giaiThich: "OO' = R + r = 5 + 3 = 8 cm." }
  ],
  tuLuan: [
    { de: "Cho đường tròn (O; R) và điểm A nằm ngoài đường tròn. Kẻ hai tiếp tuyến AB, AC (B, C là tiếp điểm). Chứng minh bốn điểm A, B, O, C cùng thuộc một đường tròn.",
      loiGiai: "AB, AC là tiếp tuyến nên OB ⊥ AB, OC ⊥ AC, tức là góc ABO = góc ACO = 90°.\nGọi I là trung điểm của AO. Tam giác ABO vuông tại B nên IB = AO/2; tam giác ACO vuông tại C nên IC = AO/2.\nVậy IA = IB = IC = IO = AO/2, suy ra A, B, O, C cùng thuộc đường tròn tâm I, đường kính AO." },
    { de: "Cho đường tròn (O; R), d là tiếp tuyến tại B. Điểm A di động trên d, kẻ tiếp tuyến AC (C là tiếp điểm). AO cắt BC tại D.\na) Chứng minh bốn điểm A, B, O, C cùng thuộc một đường tròn.\nb) Chứng minh OA · OD = R².",
      loiGiai: "a) Góc ABO = góc ACO = 90° (tiếp tuyến vuông góc bán kính) nên A, B, O, C cùng thuộc đường tròn đường kính AO.\nb) AB = AC (hai tiếp tuyến cắt nhau) và OB = OC = R nên AO là đường trung trực của BC, suy ra AO ⊥ BC tại D.\nTrong tam giác OBA vuông tại B có BD là đường cao: OB² = OD · OA, tức OA · OD = R²." },
    { de: "Cho nửa đường tròn tâm O đường kính AB. Kẻ các tiếp tuyến Ax, By cùng phía với nửa đường tròn. Lấy điểm C bất kì trên nửa đường tròn, tiếp tuyến tại C cắt Ax, By lần lượt tại M, N.\na) Chứng minh bốn điểm O, A, M, C cùng thuộc một đường tròn.\nb) Chứng minh tam giác OMN vuông.",
      loiGiai: "a) Góc MAO = 90° (Ax là tiếp tuyến), góc MCO = 90° (MN là tiếp tuyến tại C). Hai điểm A, C cùng nhìn MO dưới góc vuông nên O, A, M, C cùng thuộc đường tròn đường kính MO.\nb) MA, MC là hai tiếp tuyến cắt nhau nên OM là phân giác của góc AOC. Tương tự ON là phân giác của góc COB.\nGóc AOC + góc COB = 180° nên góc MON = (1/2)·180° = 90°. Vậy tam giác OMN vuông tại O." },
    { de: "Kim phút của một đồng hồ treo tường dài 16 cm. Hỏi trong 20 phút, đầu kim phút vạch được một cung tròn dài bao nhiêu cm (làm tròn đến 0,1 cm)?",
      loiGiai: "60 phút kim phút quay 360°, nên 20 phút quay 120°.\nĐộ dài cung: l = π·16·120/180 = 32π/3 ≈ 33,5 cm." }
  ],
  canKiemTra: true
});
