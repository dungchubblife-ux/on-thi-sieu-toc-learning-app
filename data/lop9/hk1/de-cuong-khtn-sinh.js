/* Bài ôn theo ĐỀ CƯƠNG CUỐI KÌ 1 – KHTN 9 (phần Sinh học) của trường (bản 2025-2026). Soạn 15/12/2026.
   Đề cương không có đáp án nên đáp án do Emily tự giải: giáo viên nên rà lại, nhất là bảng mã di truyền ở bài 05. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  id: "l9-hk1-khtn-dc05", lop: 9, hocKy: 1, mon: "khtn",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1 (Sinh học): DNA, RNA, tái bản, phiên mã, dịch mã",
  youtube: "https://www.youtube.com/watch?v=-CtC6NpX8ZQ",
  lyThuyet: [
    { truoc: "Cấu trúc của DNA", sau: "DNA là đại phân tử gồm các đơn phân là nucleotide, có 4 loại: A (adenine), T (thymine), G (guanine), C (cytosine). Nguyên tố hóa học: C, H, O, N, P.\nCấu trúc xoắn kép gồm hai mạch song song, ngược chiều; đường kính 20 Å, mỗi chu kì xoắn dài 34 Å (10 cặp nucleotide).\nNguyên tắc bổ sung: A liên kết T (2 liên kết hydrogen), G liên kết C (3 liên kết hydrogen) ⇒ A = T, G = C, A + G = T + C." },
    { truoc: "Chức năng của DNA", sau: "DNA mang, bảo quản và truyền đạt thông tin di truyền.\nDNA chủ yếu nằm trong nhân tế bào (cùng với protein histone tạo nên nhiễm sắc thể)." },
    { truoc: "Cấu trúc và chức năng của RNA", sau: "RNA có cấu trúc một mạch, kích thước nhỏ hơn DNA, gồm 4 loại đơn phân A, U, G, C (uracil thay thymine).\n• mRNA: truyền thông tin về cấu trúc protein đến ribosome.\n• tRNA: vận chuyển amino acid, có bộ ba đối mã (anticodon).\n• rRNA: cấu tạo nên ribosome." },
    { truoc: "Tái bản DNA", sau: "Là quá trình tạo hai phân tử DNA con giống hệt DNA mẹ.\nCác bước: (1) DNA tháo xoắn, tách thành hai mạch đơn; (2) các nucleotide tự do liên kết với mỗi mạch khuôn theo nguyên tắc bổ sung (A–T, G–C), nhờ enzyme DNA polymerase; (3) hai mạch (một mạch mới, một mạch khuôn) xoắn lại thành DNA con.\nTái bản theo nguyên tắc bổ sung và bán bảo toàn." },
    { truoc: "Phiên mã", sau: "Là quá trình truyền thông tin từ gene (DNA) sang mRNA.\nEnzyme RNA polymerase di chuyển trên mạch khuôn theo chiều 3' → 5' và tổng hợp mRNA theo chiều 5' → 3'.\nNguyên tắc bổ sung: A–U, T–A, G–C, C–G (mạch khuôn – mRNA)." },
    { truoc: "Mã di truyền và dịch mã", sau: "Mã di truyền là bộ ba nucleotide (codon) trên mRNA mã hóa một amino acid. Các mã di truyền khác nhau ở thành phần và trình tự nucleotide.\nBộ ba mở đầu: AUG. Bộ ba kết thúc không mã hóa amino acid: UAA, UAG, UGA.\nDịch mã: ribosome dịch chuyển trên mRNA, tRNA mang amino acid khớp anticodon với codon, các amino acid nối nhau thành chuỗi polypeptide." },
    { truoc: "Mối quan hệ gene – tính trạng", sau: "Gene (DNA) → phiên mã → mRNA → dịch mã → protein → biểu hiện thành tính trạng.\nProtein tham gia cấu trúc và chức năng của tế bào nên quyết định tính trạng của cơ thể." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Kí hiệu của phân tử RNA thông tin là", phuongAn: ["mRNA", "rRNA", "tRNA", "RNA"], dapAn: 0, giaiThich: "mRNA là RNA thông tin." },
    { loai: "chon", cauHoi: "Phiên mã là quá trình", phuongAn: ["tổng hợp chuỗi polypeptide", "tổng hợp nhiều DNA từ DNA ban đầu", "truyền đạt thông tin di truyền từ gene đến mRNA", "duy trì thông tin di truyền qua các thế hệ"], dapAn: 2, giaiThich: "Phiên mã: gene → mRNA." },
    { loai: "chon", cauHoi: "Dịch mã là quá trình", phuongAn: ["tổng hợp chuỗi polypeptide", "tái bản DNA", "truyền đạt thông tin từ gene đến mRNA", "duy trì thông tin di truyền qua các thế hệ"], dapAn: 0, giaiThich: "Dịch mã tổng hợp chuỗi polypeptide từ mRNA." },
    { loai: "chon", cauHoi: "Trong phân tử DNA, loại nitrogenous base nào liên kết với adenine?", phuongAn: ["Thymine", "Guanine", "Cytosine", "Adenine"], dapAn: 0, giaiThich: "A liên kết với T." },
    { loai: "chon", cauHoi: "Loại nucleotide có ở RNA mà không có ở DNA là", phuongAn: ["Adenine", "Thymine", "Cytosine", "Uracil"], dapAn: 3, giaiThich: "RNA có uracil (U), DNA có thymine (T)." },
    { loai: "chon", cauHoi: "Chức năng của tRNA là", phuongAn: ["truyền thông tin về cấu trúc protein đến ribosome", "vận chuyển amino acid cho quá trình tổng hợp protein", "tham gia cấu tạo nhân tế bào", "tham gia cấu tạo màng tế bào"], dapAn: 1, giaiThich: "tRNA mang amino acid tới ribosome." },
    { loai: "chon", cauHoi: "Một mạch đơn của DNA có trình tự –A–T–G–C–A–. Trình tự đoạn mạch bổ sung là", phuongAn: ["–T–A–C–G–T–", "–T–A–C–A–T–", "–A–T–G–C–A–", "–A–C–G–T–A–"], dapAn: 0, giaiThich: "A–T, T–A, G–C, C–G: –T–A–C–G–T–." },
    { loai: "chon", cauHoi: "Một đoạn DNA có mạch gốc 3'–TACGGTATGC–5'. Trình tự mRNA được phiên mã là", phuongAn: ["5'–ATGCCATACG–3'", "5'–AUGCCAUACG–3'", "3'–AUGCCAUACG–5'", "5'–TACGGTATGC–3'"], dapAn: 1, giaiThich: "Phiên mã theo bổ sung (T→A, A→U, C→G, G→C), mRNA có chiều 5'–3': 5'–AUGCCAUACG–3'." },
    { loai: "chon", cauHoi: "Các codon nào dưới đây không mã hóa amino acid?", phuongAn: ["UAA, UAG, UGA", "AAU, GAU, UAC", "AUA, UAA, UGC", "CUG, ACC, GUA"], dapAn: 0, giaiThich: "UAA, UAG, UGA là ba bộ ba kết thúc." },
    { loai: "chon", cauHoi: "tRNA có bộ ba đối mã CCA nhận biết và gắn với glycine. Codon trên mRNA mã hóa glycine này là", phuongAn: ["GGT", "CCU", "GGU", "UUC"], dapAn: 2, giaiThich: "Codon bổ sung với anticodon CCA là GGU." },
    { loai: "chon", cauHoi: "Quá trình nào thể hiện đúng mối quan hệ giữa gene và tính trạng?", phuongAn: ["Gene → RNA → DNA → tính trạng", "Gene → mRNA → protein → tính trạng", "DNA → tRNA → tính trạng", "Gene → protein → RNA → tính trạng"], dapAn: 1, giaiThich: "Gene → mRNA → protein → tính trạng." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về DNA và RNA:", y: [
      { noiDung: "DNA có cấu trúc chuỗi xoắn kép.", dung: true },
      { noiDung: "Adenine liên kết bổ sung với guanine.", dung: false },
      { noiDung: "RNA có base uracil thay cho thymine.", dung: true },
      { noiDung: "Dịch mã là quá trình tổng hợp mRNA từ DNA.", dung: false }],
      giaiThich: "A liên kết với T; dịch mã tổng hợp chuỗi polypeptide còn phiên mã mới tổng hợp mRNA." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về phiên mã và dịch mã:", y: [
      { noiDung: "Enzyme RNA polymerase tham gia quá trình phiên mã.", dung: true },
      { noiDung: "Ribosome tham gia trực tiếp vào dịch mã.", dung: true },
      { noiDung: "DNA tham gia trực tiếp vào quá trình dịch mã.", dung: false },
      { noiDung: "Mỗi mã di truyền gồm hai nucleotide.", dung: false }],
      giaiThich: "Dịch mã dùng mRNA, tRNA, ribosome, amino acid (không dùng DNA trực tiếp). Mã di truyền là bộ ba." },
    { loai: "traloingan", cauHoi: "Bộ ba mở đầu trên mRNA là gì? (viết 3 chữ cái)", dapAnChapNhan: ["AUG", "aug"], giaiThich: "Bộ ba mở đầu là AUG." },
    { loai: "traloingan", cauHoi: "DNA được tạo từ bao nhiêu loại nucleotide? (nhập số)", dapAnChapNhan: ["4", "bốn"], giaiThich: "Bốn loại: A, T, G, C." }
  ],
  tuLuan: [
    { de: "Cho đoạn mạch khuôn của gene: –A–G–G–G–T–T–G–C–T–C–C–T–.\na) Xác định trình tự nucleotide ở mạch bổ sung.\nb) Xác định trình tự mRNA phiên mã từ mạch khuôn này và số codon.\nc) Biết GGA: glycine; UCC: serine; CAA: glutamine; CGA: arginine. Xác định trình tự amino acid.",
      loiGiai: "a) Mạch bổ sung: –T–C–C–C–A–A–C–G–A–G–G–A–.\nb) mRNA: –U–C–C–C–A–A–C–G–A–G–G–A– (12 nucleotide) gồm 4 codon: UCC – CAA – CGA – GGA.\nc) Serine – glutamine – arginine – glycine." },
    { de: "So sánh cấu trúc của DNA và RNA.",
      loiGiai: "• Giống nhau: đều là đại phân tử, cấu tạo theo nguyên tắc đa phân, đơn phân là nucleotide, có chứa C, H, O, N, P.\n• DNA: 2 mạch xoắn kép; đơn phân A, T, G, C (có đường deoxyribose); kích thước lớn; mang và truyền thông tin di truyền.\n• RNA: thường 1 mạch; đơn phân A, U, G, C (đường ribose); kích thước nhỏ hơn; gồm mRNA, tRNA, rRNA tham gia tổng hợp protein." },
    { de: "Hoàn thành bảng phân biệt quá trình tái bản DNA và quá trình phiên mã theo các đặc điểm: mạch làm khuôn; loại nucleotide môi trường cung cấp; kết quả.",
      loiGiai: "• Mạch làm khuôn: tái bản – cả hai mạch của DNA; phiên mã – một mạch của gene (mạch khuôn).\n• Nucleotide môi trường cung cấp: tái bản – A, T, G, C (nucleotide DNA); phiên mã – A, U, G, C (ribonucleotide).\n• Kết quả: tái bản – 2 phân tử DNA giống DNA mẹ; phiên mã – 1 phân tử RNA (mRNA)." },
    { de: "Một đoạn mạch gốc của gene (chiều 3'→5'): 3'–TAC TGG GAT TTT ACG–5'.\na) Viết trình tự mRNA.\nb) Xác định chuỗi amino acid (dùng bảng mã chuẩn: AUG–Met, ACC–Thr, CUA–Leu, AAA–Lys, UGC–Cys, GCC–Ala).\nc) Nếu codon thứ 2 bị đột biến thay A bằng G thì hậu quả ra sao?",
      loiGiai: "a) mRNA 5'–AUG ACC CUA AAA UGC–3'.\nb) Methionine – threonine – leucine – lysine – cysteine.\nc) Codon thứ 2 ACC → GCC: amino acid thứ 2 từ threonine thành alanine (đột biến thay thế, thay đổi 1 amino acid). Mức phân tử: protein có thể bị thay đổi cấu trúc. Mức tính trạng: tính trạng có thể không đổi hoặc thay đổi (tùy amino acid mới có ảnh hưởng chức năng protein hay không)." },
    { de: "Gene quyết định tính trạng như thế nào? Dựa vào kiến thức “từ gene đến tính trạng”, nêu cơ sở của sự đa dạng về tính trạng ở các loài.",
      loiGiai: "• Gene (DNA) được phiên mã thành mRNA, mRNA được dịch mã thành protein; protein tham gia cấu trúc và hoạt động sinh lí của tế bào, biểu hiện thành tính trạng.\n• Sự đa dạng về tính trạng ở các loài có cơ sở là: trình tự nucleotide của gene khác nhau ⇒ trình tự amino acid và cấu trúc protein khác nhau ⇒ tính trạng khác nhau; ngoài ra còn do đột biến và tác động của môi trường." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l9-hk1-khtn-dc06", lop: 9, hocKy: 1, mon: "khtn",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1 (Sinh học): Đột biến gene, nhiễm sắc thể, nguyên phân và giảm phân",
  youtube: "https://www.youtube.com/watch?v=9wjGWC8mEqw",
  lyThuyet: [
    { truoc: "Đột biến gene", sau: "Là những biến đổi trong cấu trúc của gene.\nCác dạng đột biến điểm: mất, thêm hoặc thay thế một cặp nucleotide.\n• Mất hoặc thêm một cặp nucleotide làm thay đổi tổng số nucleotide của gene; thay thế cặp nucleotide thì không đổi số nucleotide.\n• Thay cặp G–C bằng A–T làm giảm số liên kết hydrogen.\nĐột biến gene có thể có lợi, có hại hoặc trung tính; là nguyên liệu cho chọn giống và tiến hóa." },
    { truoc: "Nhiễm sắc thể (NST)", sau: "NST là cấu trúc nằm trong nhân tế bào, dễ bắt màu thuốc nhuộm kiềm; gồm DNA và protein histone. NST là vật chất di truyền ở cấp độ tế bào.\nMỗi loài có bộ NST đặc trưng: lưỡng bội 2n (người 2n = 46; ruồi giấm 2n = 8), đơn bội n (giao tử).\nTâm động nằm giữa: NST tâm giữa." },
    { truoc: "Nguyên phân", sau: "Là hình thức phân bào của tế bào soma (và tế bào sinh dục sơ khai).\nGồm kì trung gian và các kì: đầu, giữa, sau, cuối.\nKết quả: 1 tế bào mẹ 2n → 2 tế bào con 2n giống nhau và giống mẹ.\nÝ nghĩa: sinh trưởng, thay thế tế bào, sinh sản vô tính." },
    { truoc: "Giảm phân", sau: "Là hình thức phân bào xảy ra ở tế bào sinh dục chín, gồm hai lần phân bào liên tiếp, NST nhân đôi một lần.\nKết quả: 1 tế bào 2n → 4 tế bào con n.\nỞ kì giữa giảm phân I, các NST kép xếp thành 2 hàng ở mặt phẳng xích đạo; ở kì giữa nguyên phân xếp thành 1 hàng." },
    { truoc: "Đột biến cấu trúc NST", sau: "Là những biến đổi làm thay đổi cấu trúc của NST: mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn.\n• Lặp đoạn làm tăng số lượng gene trên NST.\n• Ý nghĩa: tạo kiểu hình mới, cung cấp nguyên liệu cho tiến hóa và chọn giống, loại bỏ gene có hại.\n• Tác hại: mất cân bằng hệ gene, giảm sức sống, giảm khả năng sinh sản hoặc gây chết." },
    { truoc: "Đột biến số lượng NST", sau: "Làm thay đổi số lượng NST trong bộ NST:\n• Lệch bội: tăng hoặc giảm số lượng một hoặc một số cặp NST. Ví dụ: hội chứng Đao do thừa một NST số 21 (3 NST số 21).\n• Đa bội: tăng số lượng tất cả các cặp NST (3n, 4n…). Thể đa bội sinh trưởng nhanh, chống chịu tốt, phổ biến ở thực vật.\nNguyên nhân chủ yếu: rối loạn phân li NST trong phân bào." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Đột biến gene là", phuongAn: ["những biến đổi về số lượng gene trong cơ thể", "những biến đổi trong cấu trúc của gene", "những biến đổi trong cấu trúc protein", "những biến đổi trong cấu trúc RNA"], dapAn: 1, giaiThich: "Đột biến gene là biến đổi trong cấu trúc gene." },
    { loai: "chon", cauHoi: "Những dạng đột biến nào làm thay đổi tổng số nucleotide của gene? (1) Thay thế cặp nucleotide cùng loại; (2) Mất một cặp nucleotide; (3) Thêm một cặp nucleotide; (4) Thay thế cặp nucleotide khác loại.", phuongAn: ["(1) và (2)", "(3) và (4)", "(1) và (4)", "(2) và (3)"], dapAn: 3, giaiThich: "Mất và thêm cặp nucleotide làm thay đổi số nucleotide." },
    { loai: "chon", cauHoi: "Nhiễm sắc thể được cấu tạo bởi", phuongAn: ["RNA và glucose", "DNA và ribosome", "DNA và protein histone", "RNA và lipid"], dapAn: 2, giaiThich: "NST gồm DNA và protein histone." },
    { loai: "chon", cauHoi: "Qua nguyên phân, từ một tế bào mẹ có bộ NST 2n sẽ tạo ra", phuongAn: ["một tế bào con 2n", "hai tế bào con n", "hai tế bào con 2n", "một tế bào con n"], dapAn: 2, giaiThich: "Nguyên phân tạo 2 tế bào con 2n." },
    { loai: "chon", cauHoi: "Sơ đồ nào mô tả đúng kết quả của giảm phân?", phuongAn: ["1 tế bào (2n) → 2 tế bào (2n)", "1 tế bào (2n) → 4 tế bào (n)", "1 tế bào (2n) → 4 tế bào (2n)", "1 tế bào (2n) → 2 tế bào (n)"], dapAn: 1, giaiThich: "Giảm phân cho 4 tế bào con n." },
    { loai: "chon", cauHoi: "Thứ tự đúng các kì phân chia nhân trong nguyên phân là", phuongAn: ["kì đầu, kì giữa, kì sau, kì cuối", "kì sau, kì đầu, kì giữa, kì cuối", "kì giữa, kì đầu, kì cuối, kì sau", "kì đầu, kì sau, kì giữa, kì cuối"], dapAn: 0, giaiThich: "Đầu → giữa → sau → cuối." },
    { loai: "chon", cauHoi: "Ruồi giấm có bộ NST lưỡng bội là", phuongAn: ["2n = 16", "n = 8", "2n = 8", "n = 16"], dapAn: 2, giaiThich: "Ruồi giấm 2n = 8." },
    { loai: "chon", cauHoi: "Dạng đột biến nào làm tăng số lượng gene trên NST?", phuongAn: ["Lặp đoạn", "Đảo đoạn", "Mất đoạn", "Chuyển đoạn"], dapAn: 0, giaiThich: "Lặp đoạn làm một đoạn NST lặp lại, tăng số bản sao gene." },
    { loai: "chon", cauHoi: "Hội chứng Đao ở người là do", phuongAn: ["lặp đoạn NST số 21", "mất đoạn NST số 21", "thừa một NST số 21", "đảo đoạn NST số 21"], dapAn: 2, giaiThich: "Người bệnh có 3 NST số 21." },
    { loai: "chon", cauHoi: "Cơ thể có bộ NST 3n thuộc dạng", phuongAn: ["lệch bội", "thể ba nhiễm", "thể đa bội", "thể không nhiễm"], dapAn: 2, giaiThich: "Tăng cả bộ NST (3n) là đa bội." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về đột biến gene:", y: [
      { noiDung: "Đột biến gene luôn gây hại cho sinh vật.", dung: false },
      { noiDung: "Đột biến gene có thể có lợi, có hại hoặc trung tính.", dung: true },
      { noiDung: "Thay cặp G–C bằng cặp A–T làm giảm số liên kết hydrogen.", dung: true },
      { noiDung: "Mất một cặp nucleotide không làm thay đổi số nucleotide của gene.", dung: false }],
      giaiThich: "Mất một cặp nucleotide làm giảm số nucleotide; G≡C có 3 liên kết hydrogen, A=T chỉ có 2." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về nhiễm sắc thể và phân bào:", y: [
      { noiDung: "Đột biến cấu trúc NST gồm mất, lặp, đảo và chuyển đoạn.", dung: true },
      { noiDung: "Đột biến đa bội làm tăng số lượng tất cả các cặp NST.", dung: true },
      { noiDung: "Hội chứng Đao do mất đoạn NST số 21.", dung: false },
      { noiDung: "Nguyên phân tạo ra 4 tế bào con có bộ NST n.", dung: false }],
      giaiThich: "Hội chứng Đao do thừa NST số 21; nguyên phân tạo 2 tế bào con 2n." },
    { loai: "traloingan", cauHoi: "Ruồi giấm có bộ NST lưỡng bội 2n bằng bao nhiêu? (nhập số)", dapAnChapNhan: ["8"], giaiThich: "2n = 8." },
    { loai: "traloingan", cauHoi: "Người có 2n = 46. Một tinh trùng bình thường chứa bao nhiêu NST? (nhập số)", dapAnChapNhan: ["23"], giaiThich: "Giao tử có bộ NST n = 23." }
  ],
  tuLuan: [
    { de: "Trình bày các dạng đột biến gene. Lấy ví dụ chứng minh đột biến gene vừa có lợi, vừa có hại.",
      loiGiai: "• Các dạng đột biến điểm: mất một cặp nucleotide; thêm một cặp nucleotide; thay thế một cặp nucleotide bằng cặp khác.\n• Đột biến gene vừa có lợi, vừa có hại (đúng), tùy môi trường và tổ hợp gene:\n  – Có hại: đột biến gây bệnh bạch tạng, bệnh hồng cầu hình liềm, ung thư…\n  – Có lợi: đột biến làm vi khuẩn kháng thuốc (có lợi cho vi khuẩn), đột biến tạo giống lúa chín sớm, năng suất cao dùng trong chọn giống." },
    { de: "Phân biệt nguyên phân và giảm phân.",
      loiGiai: "• Nơi xảy ra: nguyên phân ở tế bào soma (và sinh dục sơ khai); giảm phân ở tế bào sinh dục chín.\n• Số lần phân bào: nguyên phân 1 lần; giảm phân 2 lần liên tiếp.\n• Kết quả: nguyên phân 1 tế bào 2n → 2 tế bào con 2n; giảm phân 1 tế bào 2n → 4 tế bào con n.\n• Ý nghĩa: nguyên phân giúp cơ thể lớn lên, thay thế tế bào, sinh sản vô tính; giảm phân tạo giao tử, góp phần giữ ổn định bộ NST qua thụ tinh và tạo biến dị tổ hợp." },
    { de: "Phân biệt bộ NST đơn bội và bộ NST lưỡng bội.",
      loiGiai: "• Bộ NST lưỡng bội (2n): bộ NST có từng cặp tương đồng, có trong tế bào soma (ví dụ người 2n = 46).\n• Bộ NST đơn bội (n): chỉ có một NST của mỗi cặp tương đồng, có trong giao tử (ví dụ người n = 23).\n• Thụ tinh: giao tử n kết hợp giao tử n tạo hợp tử 2n." },
    { de: "Nêu khái niệm, các dạng, ý nghĩa và tác hại của đột biến nhiễm sắc thể.",
      loiGiai: "• Khái niệm: những biến đổi về cấu trúc hoặc số lượng của một hoặc nhiều NST trong tế bào.\n• Đột biến cấu trúc: mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn. Đột biến số lượng: lệch bội và đa bội.\n• Ý nghĩa: tạo kiểu hình mới, cung cấp nguyên liệu cho tiến hóa và chọn giống (thể đa bội sinh trưởng nhanh, chống chịu tốt).\n• Tác hại: làm mất cân bằng hệ gene, giảm sức sống, giảm khả năng sinh sản hoặc gây chết (ví dụ hội chứng Đao)." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l9-hk1-khtn-dc07", lop: 9, hocKy: 1, mon: "khtn",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1 (Sinh học): Nhiễm sắc thể giới tính, xác định giới tính và quy luật Mendel",
  youtube: "https://www.youtube.com/watch?v=e3KfSys7AdI",
  lyThuyet: [
    { truoc: "NST thường và NST giới tính", sau: "• NST thường: nhiều cặp, tồn tại thành từng cặp tương đồng, giống nhau ở hai giới, chứa gene quy định tính trạng thường.\n• NST giới tính: thường chỉ có một cặp trong tế bào sinh dưỡng, có thể giống (XX) hoặc khác nhau (XY) giữa hai giới, chứa gene quy định giới tính và một số tính trạng khác." },
    { truoc: "Cơ chế xác định giới tính ở người", sau: "Người nữ: XX, giảm phân cho một loại trứng X. Người nam: XY, giảm phân cho hai loại tinh trùng X và Y với số lượng gần bằng nhau.\nThụ tinh: tinh trùng X + trứng X → XX (gái); tinh trùng Y + trứng X → XY (trai).\nVì vậy tỉ lệ trai : gái sơ sinh xấp xỉ 1 : 1; giới tính của con do tinh trùng của bố quyết định.\nHội chứng XXY (Klinefelter): nam." },
    { truoc: "Các kiểu xác định giới tính khác", sau: "• Ruồi giấm, động vật có vú: cái XX, đực XY.\n• Chim: đực ZZ, cái ZW.\n• Châu chấu: cái XX, đực XO.\n• Ong: hệ đơn bội – lưỡng bội (trứng không thụ tinh → ong đực n; trứng thụ tinh → ong cái, ong thợ 2n).\nYếu tố môi trường (nhiệt độ, hormone…) cũng ảnh hưởng đến phân hóa giới tính." },
    { truoc: "Một số thuật ngữ di truyền của Mendel", sau: "• Di truyền: hiện tượng truyền đạt các tính trạng của bố mẹ cho con cháu. Biến dị: hiện tượng con khác bố mẹ và khác nhau ở nhiều chi tiết.\n• P: cặp bố mẹ xuất phát; F1: thế hệ con thứ nhất; F2: thế hệ con sinh ra từ F1; kí hiệu × là phép lai.\n• Dòng thuần: đồng hợp về tất cả các cặp gene quy định tính trạng." },
    { truoc: "Quy luật phân li", sau: "Mỗi tính trạng do một cặp allele quy định; do sự phân li đồng đều của cặp allele trong giảm phân nên mỗi giao tử chỉ chứa một allele của cặp.\nLai P thuần chủng tương phản: F1 đồng tính (chỉ biểu hiện tính trạng trội); F1 tự thụ phấn: F2 phân li kiểu hình 3 trội : 1 lặn, kiểu gene 1 AA : 2 Aa : 1 aa." },
    { truoc: "Quy luật phân li độc lập", sau: "Các cặp allele phân li độc lập và tổ hợp tự do trong giảm phân và thụ tinh.\nLai hai cặp tính trạng, P thuần chủng: F2 phân li kiểu hình 9 : 3 : 3 : 1; AaBb tự thụ cho aabb = 1/16.\nSố loại giao tử của kiểu gene có k cặp dị hợp là 2ᵏ (ví dụ aaBbdd cho 2 loại; AaBb cho 4 loại).\nÝ nghĩa: tạo nhiều biến dị tổ hợp cho chọn giống và tiến hóa." },
    { truoc: "Phương pháp nghiên cứu của Mendel", sau: "Tạo các dòng thuần chủng → lai các dòng thuần khác nhau về một hoặc hai tính trạng tương phản → sử dụng xác suất thống kê phân tích kết quả, đưa ra giả thuyết → tiến hành thí nghiệm chứng minh giả thuyết.\nCây đậu Hà Lan thuận lợi vì hoa lưỡng tính, tự thụ phấn nghiêm ngặt." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Người nam bình thường tạo ra những loại tinh trùng nào?", phuongAn: ["Chỉ tinh trùng X", "Chỉ tinh trùng Y", "Tinh trùng X và tinh trùng Y", "Tinh trùng XX"], dapAn: 2, giaiThich: "Người nam XY cho hai loại tinh trùng X và Y." },
    { loai: "chon", cauHoi: "Theo cơ chế xác định giới tính ở người, người con trai nhận từ bố bộ NST nào?", phuongAn: ["44A + Y", "22A + Y", "44A + X", "22A + X"], dapAn: 1, giaiThich: "Tinh trùng chứa 22 NST thường và 1 NST giới tính Y." },
    { loai: "chon", cauHoi: "Tỉ lệ sinh con trai và con gái ở người xấp xỉ 1 : 1 vì", phuongAn: ["trứng chia đều X và Y", "tinh trùng X và Y được tạo ra với số lượng gần bằng nhau", "tinh trùng Y lớn hơn nên dễ thụ tinh hơn", "do di truyền của mẹ"], dapAn: 1, giaiThich: "Hai loại tinh trùng X, Y bằng nhau, xác suất thụ tinh ngang nhau." },
    { loai: "chon", cauHoi: "Ở châu chấu, giới tính đực được kí hiệu là", phuongAn: ["XY", "XO", "ZW", "XX"], dapAn: 1, giaiThich: "Châu chấu đực XO, cái XX." },
    { loai: "chon", cauHoi: "Nội dung của quy luật phân li là", phuongAn: ["các gene trên một NST cùng phân li và tổ hợp với nhau", "mỗi tính trạng do một cặp allele quy định, mỗi giao tử chỉ chứa một allele của cặp", "các cặp gene phân li phụ thuộc nhau", "kiểu hình F1 luôn giống mẹ"], dapAn: 1, giaiThich: "Mỗi giao tử chứa một trong hai allele của cặp." },
    { loai: "chon", cauHoi: "Số loại giao tử có thể tạo ra từ kiểu gene aaBbdd là", phuongAn: ["2", "6", "3", "4"], dapAn: 0, giaiThich: "Chỉ có một cặp dị hợp (Bb): 2¹ = 2 loại." },
    { loai: "chon", cauHoi: "Cơ thể AaBb tự thụ phấn (các gene phân li độc lập). Tỉ lệ kiểu gene aabb ở đời con là", phuongAn: ["2/16", "1/16", "9/16", "3/16"], dapAn: 1, giaiThich: "aa (1/4) × bb (1/4) = 1/16." },
    { loai: "chon", cauHoi: "Ở chuột, lông đen (B) trội so với nâu (b); đuôi ngắn (E) trội so với đuôi dài (e). Phép lai BbEe × Bbee cho tỉ lệ con lông đen, đuôi dài là", phuongAn: ["1/16", "3/16", "3/8", "1/2"], dapAn: 2, giaiThich: "Lông đen B_ = 3/4; đuôi dài ee = 1/2; 3/4 × 1/2 = 3/8." },
    { loai: "chon", cauHoi: "Trong di truyền học, kí hiệu P là", phuongAn: ["kí hiệu phép lai", "kí hiệu cặp bố mẹ xuất phát", "kí hiệu giao tử", "kí hiệu thế hệ con thứ nhất"], dapAn: 1, giaiThich: "P là cặp bố mẹ xuất phát." },
    { loai: "chon", cauHoi: "Dòng thuần là", phuongAn: ["các cơ thể đồng hợp về tất cả các cặp gene quy định tính trạng", "các cơ thể dị hợp về một số cặp gene", "các cơ thể đồng hợp về một số cặp gene", "các cơ thể dị hợp về tất cả các cặp gene"], dapAn: 0, giaiThich: "Dòng thuần đồng hợp tất cả các cặp gene xét tới." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về xác định giới tính ở người:", y: [
      { noiDung: "Người nữ tạo ra hai loại trứng X và Y.", dung: false },
      { noiDung: "Người nam tạo ra hai loại tinh trùng X và Y.", dung: true },
      { noiDung: "Hợp tử XX phát triển thành bé gái.", dung: true },
      { noiDung: "Người có kiểu NST XXY là nữ.", dung: false }],
      giaiThich: "Người nữ chỉ tạo trứng X; người XXY (Klinefelter) là nam." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về quy luật Mendel:", y: [
      { noiDung: "Đậu Hà Lan có hoa lưỡng tính, tự thụ phấn nghiêm ngặt.", dung: true },
      { noiDung: "P thuần chủng tương phản thì F1 đồng tính.", dung: true },
      { noiDung: "F2 phân li kiểu hình theo tỉ lệ 1 : 1.", dung: false },
      { noiDung: "Cơ thể dị hợp về một cặp gene là dòng thuần.", dung: false }],
      giaiThich: "F2 phân li 3 : 1; dòng thuần phải đồng hợp." },
    { loai: "traloingan", cauHoi: "Kiểu gene AaBb cho bao nhiêu loại giao tử? (nhập số)", dapAnChapNhan: ["4"], giaiThich: "2² = 4 loại giao tử: AB, Ab, aB, ab." },
    { loai: "traloingan", cauHoi: "Trong thí nghiệm lai một cặp tính trạng, tỉ lệ kiểu hình ở F2 là ... trội : 1 lặn. (nhập số)", dapAnChapNhan: ["3"], giaiThich: "Tỉ lệ 3 trội : 1 lặn." }
  ],
  tuLuan: [
    { de: "Ở đậu Hà Lan, lai các cá thể thuần chủng hạt vàng với hạt xanh, F1 thu được 100% hạt vàng. Cho F1 tự thụ phấn, F2 có 3 hạt vàng : 1 hạt xanh.\na) Viết sơ đồ lai.\nb) Xác định tính trạng trội, tính trạng lặn.",
      loiGiai: "b) Tính trạng hạt vàng là trội (F1 đồng tính hạt vàng), hạt xanh là lặn. Quy ước: A: hạt vàng; a: hạt xanh.\na) P: AA (vàng) × aa (xanh); G: A; a.\nF1: Aa (100% vàng).\nF1 × F1: Aa × Aa; G: A, a × A, a.\nF2: 1 AA : 2 Aa : 1 aa ⇒ 3 hạt vàng : 1 hạt xanh." },
    { de: "Ở đậu Hà Lan: A quả xanh trội so với a quả vàng; B cây cao trội so với b cây thấp. Viết sơ đồ lai P: Aabb × aaBb và cho biết kiểu gene, kiểu hình biến dị tổ hợp ở đời con.",
      loiGiai: "P: Aabb (xanh, thấp) × aaBb (vàng, cao).\nGiao tử: Ab, ab × aB, ab.\nF1: AaBb (xanh, cao); Aabb (xanh, thấp); aaBb (vàng, cao); aabb (vàng, thấp), tỉ lệ 1 : 1 : 1 : 1.\nBiến dị tổ hợp là kiểu hình khác bố mẹ: xanh – cao (AaBb) và vàng – thấp (aabb)." },
    { de: "Có quan điểm cho rằng “Việc sinh con trai hay con gái là do người mẹ quyết định”. Em có đồng ý không? Giải thích. Vì sao tỉ lệ bé trai và bé gái sơ sinh xấp xỉ 1 : 1?",
      loiGiai: "• Không đồng ý. Giới tính do sự phân li của cặp NST giới tính trong giảm phân và tổ hợp lại trong thụ tinh.\n• Mẹ (XX) chỉ tạo một loại trứng X; bố (XY) tạo hai loại tinh trùng X và Y. Tinh trùng X thụ tinh với trứng X tạo hợp tử XX (gái); tinh trùng Y thụ tinh với trứng X tạo hợp tử XY (trai). Như vậy tinh trùng của bố quyết định giới tính con.\n• Tỉ lệ 1 : 1: giảm phân ở người nam tạo hai loại tinh trùng X, Y với số lượng ngang nhau; hai loại này thụ tinh với trứng X với xác suất như nhau." },
    { de: "a) Thế nào là hiện tượng di truyền, hiện tượng biến dị?\nb) Bố mẹ đều có da đen, mắt nâu, tóc xoăn sinh người con thứ nhất da trắng, mắt nâu, tóc thẳng; người con thứ hai da đen, mắt xanh, tóc xoăn. Trường hợp nào là di truyền, trường hợp nào là biến dị?",
      loiGiai: "a) Di truyền là hiện tượng truyền đạt các tính trạng của bố mẹ cho con cháu. Biến dị là hiện tượng con sinh ra khác bố mẹ và khác nhau về nhiều chi tiết.\nb) Con thứ nhất: mắt nâu là di truyền; da trắng, tóc thẳng là biến dị.\nCon thứ hai: da đen, tóc xoăn là di truyền; mắt xanh là biến dị." }
  ],
  canKiemTra: true
});
