/* Bài ôn theo ĐỀ CƯƠNG CUỐI KÌ 1 – KHTN 9 (phần Vật lí) của trường (bản 2025-2026). Soạn 15/12/2026.
   Đề cương không có đáp án nên đáp án do Emily tự giải: giáo viên nên rà lại. Lấy g = 10 m/s². */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  id: "l9-hk1-khtn-dc01", lop: 9, hocKy: 1, mon: "khtn",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1 (Vật lí): Động năng, thế năng, cơ năng, công và công suất",
  youtube: "https://www.youtube.com/watch?v=xE-oybFHGp0",
  lyThuyet: [
    { truoc: "Động năng là gì? Công thức và đơn vị", sau: "Động năng là năng lượng của vật do chuyển động mà có.\nCông thức: Wđ = ½·m·v²\nTrong đó m là khối lượng (kg), v là vận tốc (m/s), Wđ tính bằng jun (J).\nVật có khối lượng và vận tốc càng lớn thì động năng càng lớn; vật đứng yên có động năng bằng 0." },
    { truoc: "Thế năng là gì? Công thức và đơn vị", sau: "• Thế năng hấp dẫn: năng lượng của vật do ở độ cao so với mốc thế năng. Wt = m·g·h (m: kg; g ≈ 10 m/s²; h: m; Wt: J).\n• Thế năng đàn hồi: năng lượng của vật bị biến dạng đàn hồi (lò xo bị nén hoặc giãn).\nVật càng cao (so với mốc) thì thế năng hấp dẫn càng lớn." },
    { truoc: "Cơ năng và sự bảo toàn cơ năng", sau: "Cơ năng = động năng + thế năng: W = Wđ + Wt (đơn vị: J).\nNếu chỉ có trọng lực tác dụng (không có ma sát, lực cản) thì cơ năng được bảo toàn: khi vật rơi, thế năng chuyển hóa thành động năng và tổng cơ năng không đổi." },
    { truoc: "Công cơ học là gì? Công thức và đơn vị", sau: "Công cơ học xuất hiện khi có lực tác dụng làm vật dịch chuyển.\nKhi lực cùng phương với chuyển động: A = F·s (F: N; s: m; A: J).\n• Công dương: lực cùng chiều chuyển động.\n• Công âm: lực ngược chiều chuyển động (ví dụ lực ma sát).\n• Lực vuông góc với chuyển động hoặc vật không dịch chuyển: công bằng 0." },
    { truoc: "Công suất là gì? Công thức và đơn vị", sau: "Công suất cho biết công thực hiện được trong một đơn vị thời gian, tức độ nhanh chậm của việc thực hiện công.\nP = A / t (A: J; t: s; P: W).\nĐơn vị thường dùng: oát (W), kilôoát (kW = 1000 W), mêgaoát (MW = 10⁶ W), mã lực (HP ≈ 746 W)." },
    { truoc: "Mẹo giải bài tập cơ năng – công – công suất", sau: "1) Đổi đơn vị về hệ SI (kg, m, s).\n2) Chọn mốc thế năng (thường là mặt đất, h = 0).\n3) Vật rơi tự do: Wđ cuối = Wt đầu (không ma sát).\n4) Công suất: P = A/t hoặc P = F·v." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Công thức tính động năng của vật là", phuongAn: ["W = F·s", "W = ½·m·v²", "W = m·g·h", "W = P·t"], dapAn: 1, giaiThich: "Động năng Wđ = ½mv²." },
    { loai: "chon", cauHoi: "Vật nào sau đây có động năng?", phuongAn: ["Hòn đá nằm trên bàn", "Xe đạp đang chạy", "Quyển sách trên giá", "Bút chì để yên"], dapAn: 1, giaiThich: "Vật đang chuyển động mới có động năng." },
    { loai: "chon", cauHoi: "Lò xo bị nén có loại năng lượng nào?", phuongAn: ["Động năng", "Thế năng hấp dẫn", "Thế năng đàn hồi", "Công suất"], dapAn: 2, giaiThich: "Lò xo bị biến dạng đàn hồi có thế năng đàn hồi." },
    { loai: "chon", cauHoi: "Cơ năng của vật là tổng của", phuongAn: ["công và công suất", "động năng và thế năng", "lực và thời gian", "khối lượng và vận tốc"], dapAn: 1, giaiThich: "W = Wđ + Wt." },
    { loai: "chon", cauHoi: "Lực không sinh công khi lực có phương", phuongAn: ["song song với chuyển động", "vuông góc với chuyển động", "ngược chiều chuyển động", "cùng chiều chuyển động"], dapAn: 1, giaiThich: "Lực vuông góc với hướng dịch chuyển thì công bằng 0." },
    { loai: "chon", cauHoi: "Một vật có khối lượng 2 kg chuyển động với vận tốc 3 m/s. Động năng của vật là", phuongAn: ["3 J", "6 J", "9 J", "18 J"], dapAn: 2, giaiThich: "Wđ = ½·2·3² = 9 J." },
    { loai: "chon", cauHoi: "Vật 2 kg ở độ cao 5 m so với mặt đất (g = 10 m/s²). Thế năng hấp dẫn của vật là", phuongAn: ["10 J", "50 J", "100 J", "200 J"], dapAn: 2, giaiThich: "Wt = m·g·h = 2·10·5 = 100 J." },
    { loai: "chon", cauHoi: "Một máy thực hiện công 3000 J trong 10 s. Công suất của máy là", phuongAn: ["30 W", "300 W", "3000 W", "30 000 W"], dapAn: 1, giaiThich: "P = A/t = 3000/10 = 300 W." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về năng lượng cơ học:", y: [
      { noiDung: "Vật đứng yên thì động năng bằng 0.", dung: true },
      { noiDung: "Cùng khối lượng, vật ở độ cao lớn hơn thì thế năng hấp dẫn nhỏ hơn.", dung: false },
      { noiDung: "Khi vật rơi tự do (bỏ qua cản), cơ năng được bảo toàn.", dung: true },
      { noiDung: "Đơn vị của công suất là jun (J).", dung: false }],
      giaiThich: "Thế năng tăng theo độ cao. Đơn vị công suất là oát (W)." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về công và công suất:", y: [
      { noiDung: "Khi lực cùng phương với chuyển động, công A = F·s.", dung: true },
      { noiDung: "Lực ma sát cản trở chuyển động thực hiện công âm.", dung: true },
      { noiDung: "Vật đứng yên thì lực tác dụng luôn sinh công lớn.", dung: false },
      { noiDung: "1 kW = 100 W.", dung: false }],
      giaiThich: "Vật không dịch chuyển thì công bằng 0. 1 kW = 1000 W." },
    { loai: "traloingan", cauHoi: "Đơn vị của công suất là gì? (viết kí hiệu)", dapAnChapNhan: ["W", "w", "oát", "watt"], giaiThich: "Đơn vị công suất là oát (W)." },
    { loai: "traloingan", cauHoi: "Vật 4 kg chuyển động với vận tốc 2 m/s. Động năng của vật bằng bao nhiêu J? (nhập số)", dapAnChapNhan: ["8"], giaiThich: "Wđ = ½·4·2² = 8 J." }
  ],
  tuLuan: [
    { de: "Một vật nặng 0,5 kg được thả rơi tự do từ độ cao 20 m (g = 10 m/s², bỏ qua sức cản không khí). Tính thế năng ban đầu và vận tốc của vật khi chạm đất.",
      loiGiai: "Chọn mốc thế năng tại mặt đất.\nThế năng ban đầu: Wt = m·g·h = 0,5·10·20 = 100 J.\nCơ năng bảo toàn: khi chạm đất thế năng bằng 0 và toàn bộ chuyển thành động năng: ½·m·v² = 100 ⇒ 0,25·v² = 100 ⇒ v² = 400 ⇒ v = 20 m/s." },
    { de: "Một người kéo một thùng hàng bằng lực 200 N làm thùng dịch chuyển 15 m trong 30 s theo hướng của lực. Tính công và công suất của người đó.",
      loiGiai: "Công: A = F·s = 200·15 = 3000 J.\nCông suất: P = A/t = 3000/30 = 100 W." },
    { de: "Nêu định nghĩa, công thức và đơn vị của động năng, thế năng hấp dẫn và cơ năng.",
      loiGiai: "• Động năng: năng lượng do chuyển động; Wđ = ½mv² (J).\n• Thế năng hấp dẫn: năng lượng do ở độ cao; Wt = mgh (J).\n• Cơ năng: tổng động năng và thế năng; W = Wđ + Wt (J); được bảo toàn khi chỉ có trọng lực (không ma sát)." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l9-hk1-khtn-dc02", lop: 9, hocKy: 1, mon: "khtn",
  chuong: "Đề cương cuối kì 1",
  tenBai: "Đề cương cuối kì 1 (Vật lí): Khúc xạ, phản xạ toàn phần, lăng kính, thấu kính",
  youtube: "https://www.youtube.com/watch?v=bxVuj5vlEjw",
  lyThuyet: [
    { truoc: "Hiện tượng khúc xạ ánh sáng", sau: "Là hiện tượng tia sáng bị gãy khúc (đổi hướng) tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác.\nTia tới SI, pháp tuyến NN', tia khúc xạ IR; góc tới i, góc khúc xạ r.\nTia tới vuông góc với mặt phân cách (i = 0°) thì truyền thẳng (r = 0°)." },
    { truoc: "Chiết suất và định luật khúc xạ", sau: "Chiết suất n của môi trường: n = c/v (c: tốc độ ánh sáng trong chân không, v: trong môi trường). Chiết suất càng lớn, ánh sáng truyền càng chậm.\nĐịnh luật khúc xạ: sin i / sin r = n₂ / n₁.\nKhông khí → nước (n₂ > n₁): tia khúc xạ lệch gần pháp tuyến (r < i)." },
    { truoc: "Phản xạ toàn phần", sau: "Là hiện tượng toàn bộ tia sáng bị phản xạ trở lại môi trường cũ tại mặt phân cách, không có tia khúc xạ.\nĐiều kiện: (1) ánh sáng truyền từ môi trường có chiết suất lớn sang môi trường có chiết suất nhỏ hơn; (2) góc tới i ≥ góc tới hạn i_gh, với sin i_gh = n₂/n₁.\nỨng dụng: sợi cáp quang." },
    { truoc: "Lăng kính và hiện tượng tán sắc", sau: "Lăng kính là khối chất trong suốt (thường là thủy tinh) có hai mặt bên phẳng không song song, mặt cắt thường là tam giác.\nTán sắc ánh sáng: chùm ánh sáng trắng qua lăng kính bị tách thành nhiều chùm màu (đỏ, cam, vàng, lục, lam, chàm, tím). Tia đỏ lệch ít nhất, tia tím lệch nhiều nhất." },
    { truoc: "Thấu kính: cấu tạo và phân loại", sau: "Thấu kính là khối chất trong suốt giới hạn bởi hai mặt cầu hoặc một mặt cầu và một mặt phẳng.\n• Thấu kính hội tụ: rìa mỏng, giữa dày; chùm tia tới song song cho chùm tia ló hội tụ tại tiêu điểm F'.\n• Thấu kính phân kì: rìa dày, giữa mỏng; chùm tia tới song song cho chùm tia ló phân kì.\nThấu kính phân kì dùng làm kính cận; thấu kính hội tụ dùng làm kính lão." },
    { truoc: "Ba tia sáng đặc biệt", sau: "• Tia tới song song với trục chính cho tia ló đi qua tiêu điểm F' (thấu kính hội tụ) hoặc có đường kéo dài qua F' (phân kì).\n• Tia tới qua quang tâm O truyền thẳng.\n• Tia tới qua tiêu điểm F (thấu kính hội tụ) cho tia ló song song trục chính." },
    { truoc: "Đặc điểm ảnh của vật tạo bởi thấu kính", sau: "• Thấu kính hội tụ: vật ngoài tiêu cự (d > f) cho ảnh thật, ngược chiều với vật; vật trong tiêu cự (d < f) cho ảnh ảo, cùng chiều, lớn hơn vật.\n• Thấu kính phân kì: luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật.\nCông thức (ảnh thật): 1/f = 1/d + 1/d'; độ cao ảnh: A'B'/AB = d'/d." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Khúc xạ ánh sáng là hiện tượng", phuongAn: ["tia sáng bị gãy khúc khi truyền qua mặt phân cách hai môi trường", "tia sáng bị hắt trở lại môi trường cũ", "tia sáng bị hấp thụ hoàn toàn", "tia sáng luôn đi thẳng"], dapAn: 0, giaiThich: "Đó là định nghĩa của khúc xạ ánh sáng." },
    { loai: "chon", cauHoi: "Khi tia tới vuông góc với mặt phân cách (i = 0°) thì góc khúc xạ r bằng", phuongAn: ["0°", "45°", "90°", "Không xác định"], dapAn: 0, giaiThich: "Tia sáng truyền thẳng nên r = 0°." },
    { loai: "chon", cauHoi: "Điều kiện để xảy ra phản xạ toàn phần là", phuongAn: ["ánh sáng đi từ môi trường chiết suất nhỏ sang lớn và i < i_gh", "ánh sáng đi từ môi trường chiết suất lớn sang nhỏ và i ≥ i_gh", "ánh sáng đi từ chân không vào nước", "góc tới bằng 0°"], dapAn: 1, giaiThich: "Cần đi từ môi trường chiết quang hơn sang kém và i ≥ góc tới hạn." },
    { loai: "chon", cauHoi: "Thiết bị nào ứng dụng hiện tượng phản xạ toàn phần?", phuongAn: ["Gương phẳng", "Kính lúp", "Sợi cáp quang", "Kính cận"], dapAn: 2, giaiThich: "Cáp quang truyền ánh sáng nhờ phản xạ toàn phần." },
    { loai: "chon", cauHoi: "Khi chiếu chùm ánh sáng trắng qua lăng kính, màu bị lệch nhiều nhất là", phuongAn: ["đỏ", "lục", "vàng", "tím"], dapAn: 3, giaiThich: "Tia tím lệch nhiều nhất, tia đỏ lệch ít nhất." },
    { loai: "chon", cauHoi: "Thấu kính hội tụ có đặc điểm", phuongAn: ["rìa dày hơn giữa", "giữa dày hơn rìa", "dày đều", "mỏng đều"], dapAn: 1, giaiThich: "Thấu kính hội tụ có rìa mỏng, giữa dày." },
    { loai: "chon", cauHoi: "Tia sáng song song với trục chính qua thấu kính hội tụ cho tia ló", phuongAn: ["đi thẳng không đổi hướng", "đi qua tiêu điểm F'", "bị phản xạ", "song song với tia tới"], dapAn: 1, giaiThich: "Tia ló đi qua tiêu điểm ảnh F'." },
    { loai: "chon", cauHoi: "Ảnh của vật tạo bởi thấu kính phân kì luôn là", phuongAn: ["ảnh thật, ngược chiều, nhỏ hơn vật", "ảnh thật, cùng chiều, lớn hơn vật", "ảnh ảo, cùng chiều, nhỏ hơn vật", "ảnh ảo, ngược chiều, lớn hơn vật"], dapAn: 2, giaiThich: "Thấu kính phân kì cho ảnh ảo, cùng chiều, nhỏ hơn vật." },
    { loai: "chon", cauHoi: "Chiết suất của nước là 4/3. Tốc độ ánh sáng trong nước (c = 3·10⁸ m/s) là", phuongAn: ["2,25·10⁸ m/s", "4·10⁸ m/s", "1,5·10⁸ m/s", "3·10⁸ m/s"], dapAn: 0, giaiThich: "v = c/n = 3·10⁸ : (4/3) = 2,25·10⁸ m/s." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về khúc xạ ánh sáng:", y: [
      { noiDung: "Khi i = 0° thì r = 0°.", dung: true },
      { noiDung: "Khi ánh sáng đi từ không khí vào nước, góc khúc xạ lớn hơn góc tới.", dung: false },
      { noiDung: "Môi trường có chiết suất lớn thì ánh sáng truyền chậm hơn.", dung: true },
      { noiDung: "Phản xạ toàn phần xảy ra khi ánh sáng đi từ không khí vào nước.", dung: false }],
      giaiThich: "Từ không khí vào nước thì r < i. Phản xạ toàn phần cần đi từ môi trường chiết quang hơn sang kém (ví dụ nước → không khí)." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về lăng kính và thấu kính:", y: [
      { noiDung: "Ánh sáng trắng qua lăng kính bị tán sắc.", dung: true },
      { noiDung: "Thấu kính hội tụ cho ảnh thật, ngược chiều khi vật ở ngoài tiêu cự.", dung: true },
      { noiDung: "Tia đỏ bị lệch nhiều nhất khi qua lăng kính.", dung: false },
      { noiDung: "Ảnh của vật qua thấu kính phân kì có thể là ảnh thật.", dung: false }],
      giaiThich: "Tia tím lệch nhiều nhất. Thấu kính phân kì chỉ cho ảnh ảo." },
    { loai: "traloingan", cauHoi: "Kính cận dùng thấu kính loại gì? (điền 2 từ)", dapAnChapNhan: ["phân kì", "phân kỳ", "thấu kính phân kì"], giaiThich: "Kính cận là thấu kính phân kì." },
    { loai: "traloingan", cauHoi: "Chiết suất tuyệt đối của chân không bằng bao nhiêu? (nhập số)", dapAnChapNhan: ["1"], giaiThich: "n = c/c = 1." }
  ],
  tuLuan: [
    { de: "Chiếu một tia sáng từ không khí vào nước (chiết suất n = 4/3) với góc tới i = 30°. Tính: a) tốc độ ánh sáng trong nước (c = 3·10⁸ m/s); b) góc khúc xạ; c) góc lệch D giữa tia tới và tia khúc xạ; d) điều kiện của góc tới để có phản xạ toàn phần khi ánh sáng đi từ nước ra không khí.",
      loiGiai: "a) v = c/n = 3·10⁸ : (4/3) = 2,25·10⁸ m/s.\nb) sin i / sin r = n ⇒ sin r = sin 30°/(4/3) = 0,5·0,75 = 0,375 ⇒ r ≈ 22°.\nc) D = i − r ≈ 30° − 22° = 8°.\nd) Phản xạ toàn phần khi ánh sáng đi từ nước ra không khí và góc tới i ≥ i_gh với sin i_gh = 1/n = 0,75 ⇒ i_gh ≈ 48,6°." },
    { de: "Vật AB cao 6 cm đặt vuông góc với trục chính của một thấu kính hội tụ có tiêu cự 20 cm, A nằm trên trục chính và cách quang tâm 30 cm.\na) Dựng ảnh. b) Nêu tính chất ảnh. c) Xác định vị trí và chiều cao ảnh A'B'.",
      loiGiai: "a) Vẽ hai tia: tia tới song song trục chính cho tia ló qua F'; tia qua quang tâm truyền thẳng. Giao điểm hai tia ló là B'; hạ vuông góc xuống trục chính được A'.\nb) d = 30 cm > f = 20 cm nên ảnh thật, ngược chiều và lớn hơn vật.\nc) 1/f = 1/d + 1/d' ⇒ 1/d' = 1/20 − 1/30 = 1/60 ⇒ d' = 60 cm.\nA'B'/AB = d'/d = 2 ⇒ A'B' = 12 cm." },
    { de: "Vật sáng AB cao 8 cm đặt vuông góc với trục chính của thấu kính phân kì có tiêu cự 20 cm, A nằm trên trục chính cách quang tâm 20 cm.\na) Dựng ảnh. b) Nêu tính chất ảnh. c) Xác định vị trí và chiều cao ảnh A'B'.",
      loiGiai: "a) Tia tới song song trục chính cho tia ló có đường kéo dài qua F'; tia qua quang tâm truyền thẳng. Giao điểm của đường kéo dài hai tia ló là B' (ảnh ảo); hạ vuông góc xuống trục chính được A'.\nb) Ảnh ảo, cùng chiều, nhỏ hơn vật.\nc) Với thấu kính phân kì (ảnh ảo): 1/d' = 1/d + 1/f = 1/20 + 1/20 = 1/10 ⇒ d' = 10 cm (ảnh ảo, cách thấu kính 10 cm, cùng phía với vật).\nA'B'/AB = d'/d = 1/2 ⇒ A'B' = 4 cm." }
  ],
  canKiemTra: true
});
