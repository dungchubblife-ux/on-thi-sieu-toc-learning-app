/* Bài ôn theo ĐỀ CƯƠNG CUỐI KÌ 1 – KHTN 6 (phần Vật lí) của trường (bản 2025-2026). Soạn 15/12/2026.
   Đề cương không có đáp án; đáp án do Emily tự giải. Các câu cần xem hình đã được bỏ. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  id: "l6-hk1-khtn-dc01", lop: 6, hocKy: 1, mon: "khtn",
  chuong: "Đề cương cuối kì 1 – Vật lí",
  tenBai: "Đề cương cuối kì 1 – Vật lí: Đo chiều dài, khối lượng, thời gian, nhiệt độ",
  youtube: "https://www.youtube.com/watch?v=yexxveXTkwo",
  lyThuyet: [
    { truoc: "Đo chiều dài", sau: "Đơn vị đo độ dài chính thức ở nước ta là mét (m). GHĐ của thước là độ dài lớn nhất ghi trên thước; ĐCNN là độ dài giữa hai vạch chia liên tiếp.\nCác bước: ước lượng độ dài → chọn thước phù hợp → đặt thước dọc theo vật, vạch 0 ngang một đầu vật → mắt nhìn vuông góc với cạnh thước ở đầu kia → đọc theo vạch gần nhất → ghi kết quả." },
    { truoc: "Đo khối lượng", sau: "Đơn vị khối lượng chính thức là kilôgam (kg). 1 tấn = 1000 kg; 1 kg = 1000 g; 1 lạng = 100 g.\nCân đồng hồ: ước lượng khối lượng, chọn cân phù hợp → chỉnh kim về vạch 0 → đặt vật lên đĩa cân → mắt nhìn vuông góc với vạch chia ở đầu kim → đọc và ghi kết quả. Kết quả đo là bội số của ĐCNN." },
    { truoc: "Đo thời gian", sau: "Đơn vị thời gian chính thức là giây (s). 1 phút = 60 s; 1 giờ = 60 phút = 3600 s. Đo nhiều lần thì lấy giá trị trung bình của tất cả các lần đo.\nBước: ước lượng thời gian → chọn đồng hồ → hiệu chỉnh đồng hồ → thực hiện phép đo → đọc, ghi kết quả. Đo thành tích chạy 200 m dùng đồng hồ bấm giây." },
    { truoc: "Đo nhiệt độ", sau: "Nhiệt độ cho biết mức độ nóng, lạnh của vật; vật càng nóng thì nhiệt độ càng cao. Nhiệt kế hoạt động dựa vào sự dãn nở vì nhiệt của chất lỏng.\nThang Celsius: nước đá đang tan 0 °C, nước đang sôi 100 °C. Thang Fahrenheit: nước đá tan 32 °F, nước sôi 212 °F." },
    { truoc: "Đổi nhiệt độ", sau: "°F = (°C × 1,8) + 32; °C = (°F − 32) : 1,8.\nVí dụ: 20 °C = 20·1,8 + 32 = 68 °F; 50 °F = (50 − 32) : 1,8 = 10 °C." },
    { truoc: "Dùng nhiệt kế y tế", sau: "Vẩy mạnh nhiệt kế để thủy ngân tụt xuống dưới 35 °C → đặt bầu nhiệt kế vào nách, chờ 2–3 phút → lấy ra đọc kết quả ngay. Nhiệt kế rượu và thủy ngân có giới hạn đo khác nhau: nước sôi (100 °C) vượt quá nhiệt độ sôi của rượu (80 °C) nên chỉ dùng nhiệt kế thủy ngân (sôi ở 357 °C)." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Đơn vị đo độ dài chính thức ở nước ta là", phuongAn: ["đềximét (dm)", "mét (m)", "centimét (cm)", "milimét (mm)"], dapAn: 1, giaiThich: "Mét (m) theo hệ đo lường chính thức." },
    { loai: "chon", cauHoi: "Giới hạn đo (GHĐ) của một thước là", phuongAn: ["chiều dài lớn nhất ghi trên thước", "chiều dài nhỏ nhất ghi trên thước", "chiều dài giữa hai vạch liên tiếp", "chiều dài giữa hai vạch chia nhỏ nhất"], dapAn: 0, giaiThich: "GHĐ là độ dài lớn nhất ghi trên thước." },
    { loai: "chon", cauHoi: "Độ chia nhỏ nhất (ĐCNN) của thước là", phuongAn: ["giá trị cuối cùng ghi trên thước", "giá trị nhỏ nhất ghi trên thước", "chiều dài giữa hai vạch chia liên tiếp trên thước", "cả ba đáp án đều sai"], dapAn: 2, giaiThich: "ĐCNN là khoảng cách giữa hai vạch chia liên tiếp." },
    { loai: "chon", cauHoi: "Thước thích hợp để đo bề dày quyển sách Khoa học tự nhiên 6 là", phuongAn: ["thước kẻ GHĐ 10 cm, ĐCNN 1 mm", "thước dây GHĐ 1 m, ĐCNN 1 cm", "thước cuộn GHĐ 3 m, ĐCNN 5 cm", "thước thẳng GHĐ 1,5 m, ĐCNN 1 cm"], dapAn: 0, giaiThich: "Bề dày nhỏ nên dùng thước ĐCNN nhỏ (1 mm)." },
    { loai: "chon", cauHoi: "Thứ tự đúng các bước đo chiều dài: (1) đặt thước, vạch 0 ngang đầu vật; (2) ước lượng để chọn thước; (3) đọc theo vạch gần nhất đầu kia; (4) ghi kết quả; (5) mắt nhìn vuông góc với cạnh thước.", phuongAn: ["(2), (1), (5), (3), (4)", "(3), (2), (1), (4), (5)", "(2), (1), (3), (4), (5)", "(2), (3), (1), (5), (4)"], dapAn: 0, giaiThich: "Ước lượng → đặt thước → nhìn vuông góc → đọc → ghi." },
    { loai: "chon", cauHoi: "Đơn vị đo khối lượng chính thức ở nước ta là", phuongAn: ["tấn", "miligam", "kilôgam", "gam"], dapAn: 2, giaiThich: "Kilôgam (kg)." },
    { loai: "chon", cauHoi: "Có 20 túi đường, mỗi túi 1 kg, sau đó thêm mỗi túi 2 lạng. Khối lượng 20 túi lúc này là", phuongAn: ["24 kg", "20 kg 10 lạng", "22 kg", "20 kg 20 lạng"], dapAn: 0, giaiThich: "Mỗi túi 1,2 kg; 20·1,2 = 24 kg." },
    { loai: "chon", cauHoi: "Dùng cân có ĐCNN 10 g, kết quả nào sau đây là đúng?", phuongAn: ["302 g", "200 g", "105 g", "298 g"], dapAn: 1, giaiThich: "Kết quả phải là bội số của 10 g." },
    { loai: "chon", cauHoi: "Đổi 3,5 phút = … giây.", phuongAn: ["210 giây", "270 giây", "150 giây", "15 giây"], dapAn: 0, giaiThich: "3,5·60 = 210." },
    { loai: "chon", cauHoi: "Đo thành tích của vận động viên chạy 200 m nên dùng", phuongAn: ["đồng hồ quả lắc", "đồng hồ treo tường", "đồng hồ bấm giây", "đồng hồ để bàn"], dapAn: 2, giaiThich: "Cần độ chính xác cao." },
    { loai: "chon", cauHoi: "Trong thang Celsius, nhiệt độ nước đá đang tan là", phuongAn: ["0 °C", "100 °C", "273 K", "373 K"], dapAn: 0, giaiThich: "Nước đá tan là 0 °C." },
    { loai: "chon", cauHoi: "Nhiệt kế nào có thể đo nhiệt độ nước đang sôi (rượu sôi 80 °C, thủy ngân sôi 357 °C)?", phuongAn: ["Nhiệt kế thủy ngân", "Nhiệt kế rượu", "Nhiệt kế y tế", "Cả ba loại"], dapAn: 0, giaiThich: "Nước sôi 100 °C < 357 °C." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về phép đo:", y: [
      { noiDung: "Khi đo nhiều lần thời gian, lấy giá trị trung bình của tất cả các lần đo.", dung: true },
      { noiDung: "Nhiệt kế hoạt động dựa vào sự dãn nở vì nhiệt của chất lỏng.", dung: true },
      { noiDung: "Đo chiều dài cần đặt mắt nhìn xiên cho dễ đọc.", dung: false },
      { noiDung: "Trước khi đo nên ước lượng để chọn dụng cụ phù hợp.", dung: true }],
      giaiThich: "Phải đặt mắt nhìn vuông góc với cạnh thước." },
    { loai: "dungsai", cauDan: "Xét các phép đổi đơn vị:", y: [
      { noiDung: "0,5 dm = 0,05 m.", dung: true },
      { noiDung: "1 tấn = 100 kg.", dung: false },
      { noiDung: "45 phút = 0,75 giờ.", dung: true },
      { noiDung: "2 giờ = 7200 giây.", dung: true }],
      giaiThich: "1 tấn = 1000 kg." },
    { loai: "traloingan", cauHoi: "Đổi 68 °F sang °C. (nhập số)", dapAnChapNhan: ["20"], giaiThich: "(68 − 32) : 1,8 = 20 °C." },
    { loai: "traloingan", cauHoi: "Đổi 20 °C sang °F. (nhập số)", dapAnChapNhan: ["68"], giaiThich: "20·1,8 + 32 = 68 °F." }
  ],
  tuLuan: [
    { de: "Đổi đơn vị: a) 0,5 dm = … m = … mm; b) 1,5 kg = … g = … tấn; c) 3 giờ = … phút = … giây; d) 45 phút = … giờ.",
      loiGiai: "a) 0,05 m = 50 mm.\nb) 1500 g = 0,0015 tấn.\nc) 180 phút = 10 800 giây.\nd) 45 : 60 = 0,75 giờ." },
    { de: "Đổi nhiệt độ: a) 50 °F → °C; b) 34 °F → °C; c) 20 °C → °F.",
      loiGiai: "a) (50 − 32) : 1,8 = 10 °C.\nb) (34 − 32) : 1,8 ≈ 1,1 °C.\nc) 20·1,8 + 32 = 68 °F." },
    { de: "Nêu các bước dùng nhiệt kế y tế (thủy ngân) để đo nhiệt độ cơ thể.",
      loiGiai: "Vẩy mạnh nhiệt kế để thủy ngân tụt xuống dưới 35 °C; đặt bầu nhiệt kế vào nách, kẹp tay lại chờ khoảng 2–3 phút; lấy nhiệt kế ra, đọc kết quả ngay; ghi lại nhiệt độ." }
  ],
  canKiemTra: true
});

window.APP_DATA.push({
  id: "l6-hk1-khtn-dc02", lop: 6, hocKy: 1, mon: "khtn",
  chuong: "Đề cương cuối kì 1 – Vật lí",
  tenBai: "Đề cương cuối kì 1 – Vật lí: Lực, biểu diễn lực, biến dạng lò xo, trọng lượng",
  youtube: "https://www.youtube.com/watch?v=yU_6eL3MeR0",
  lyThuyet: [
    { truoc: "Lực là gì?", sau: "Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác. Lực có thể làm vật biến dạng hoặc biến đổi chuyển động (nhanh lên, chậm đi, đổi hướng).\nLực tiếp xúc: xảy ra khi vật tác dụng lực trực tiếp chạm vào vật kia (đá bóng, đẩy xe). Lực không tiếp xúc: tác dụng từ xa (trọng lực, lực hút nam châm)." },
    { truoc: "Biểu diễn lực", sau: "Lực được biểu diễn bằng mũi tên có: gốc là điểm đặt; phương và chiều là phương và chiều của lực; độ dài tỉ lệ với độ lớn lực. Đơn vị của lực là niutơn (N); dụng cụ đo lực là lực kế.\nCác bước dùng lực kế: ước lượng độ lớn lực → chọn lực kế phù hợp → chỉnh về vạch 0 → móc vật, kéo theo phương của lực → đọc và ghi kết quả." },
    { truoc: "Biến dạng của lò xo", sau: "Độ biến dạng = |chiều dài lúc sau − chiều dài ban đầu|. Lò xo bị kéo thì dãn ra, bị nén thì ngắn lại. Vật có tính đàn hồi (lò xo, dây cao su) lấy lại hình dạng ban đầu khi thôi tác dụng lực.\nTrong giới hạn đàn hồi, độ dãn tỉ lệ thuận với khối lượng vật treo." },
    { truoc: "Lực đàn hồi", sau: "Lực đàn hồi xuất hiện khi vật bị biến dạng đàn hồi; có chiều ngược với chiều biến dạng, có thể là lực kéo hoặc lực nén. Biến dạng càng lớn thì lực đàn hồi càng lớn." },
    { truoc: "Trọng lực và trọng lượng", sau: "Trọng lực là lực hút của Trái Đất tác dụng lên vật; phương thẳng đứng, chiều hướng về phía Trái Đất. Độ lớn của trọng lực là trọng lượng P, đơn vị N.\nCông thức: P = 10·m (m tính bằng kg). Khối lượng chỉ lượng chất của vật, không đổi; trọng lượng thay đổi theo nơi đặt vật." },
    { truoc: "Ví dụ tính toán", sau: "Lò xo dài 10,5 cm; treo 100 g thì dài 11 cm (dãn 0,5 cm). Treo 500 g (gấp 5 lần) dãn 5·0,5 = 2,5 cm.\nTúi kẹo 250 g: P = 10·0,25 = 2,5 N; túi đường 1 kg: P = 10 N." }
  ],
  tracNghiem: [
    { loai: "chon", cauHoi: "Một quả bóng nằm yên được tác dụng một lực đẩy. Khẳng định nào đúng?", phuongAn: ["Quả bóng chỉ bị biến đổi chuyển động", "Quả bóng chỉ bị biến đổi hình dạng", "Quả bóng có thể vừa biến dạng vừa biến đổi chuyển động", "Quả bóng không bị biến đổi"], dapAn: 2, giaiThich: "Lực làm vật biến dạng, biến đổi chuyển động hoặc cả hai." },
    { loai: "chon", cauHoi: "Lực nào sau đây là lực tiếp xúc?", phuongAn: ["Lực của Trái Đất tác dụng lên bóng đèn treo trên trần", "Lực của quả cân tác dụng lên lò xo khi treo vào lò xo", "Lực của nam châm hút thanh sắt cách đó một đoạn", "Lực hút giữa Trái Đất và Mặt Trăng"], dapAn: 1, giaiThich: "Quả cân chạm trực tiếp vào lò xo." },
    { loai: "chon", cauHoi: "Trường hợp nào liên quan đến lực không tiếp xúc?", phuongAn: ["Vận động viên nâng tạ", "Người đẩy thùng hàng trên sân", "Giọt mưa đang rơi", "Bạn Lan cầm bút viết"], dapAn: 2, giaiThich: "Trọng lực là lực không tiếp xúc." },
    { loai: "chon", cauHoi: "Đơn vị của lực là", phuongAn: ["kilôgam (kg)", "centimét (cm)", "niutơn (N)", "lít (L)"], dapAn: 2, giaiThich: "Niutơn (N)." },
    { loai: "chon", cauHoi: "Muốn biểu diễn một lực cần biết các yếu tố", phuongAn: ["hướng của lực", "điểm đặt, phương, chiều", "điểm đặt, phương, độ lớn", "điểm đặt, phương, chiều và độ lớn"], dapAn: 3, giaiThich: "Lực có đủ bốn yếu tố." },
    { loai: "chon", cauHoi: "Lò xo có chiều dài tự nhiên 20 cm. Khi dài 24 cm thì độ biến dạng là", phuongAn: ["2 cm", "3 cm", "4 cm", "1 cm"], dapAn: 2, giaiThich: "24 − 20 = 4 cm." },
    { loai: "chon", cauHoi: "Biến dạng nào dưới đây là biến dạng đàn hồi?", phuongAn: ["Quả bóng đá đập vào tường nảy lại", "Tờ giấy bị cắt đôi", "Cục phấn rơi vỡ thành nhiều mảnh", "Lò xo bị kéo dãn không về hình dạng cũ"], dapAn: 0, giaiThich: "Bóng lấy lại hình dạng sau va chạm." },
    { loai: "chon", cauHoi: "Công thức tính trọng lượng của vật là", phuongAn: ["P = 10m", "P = m", "P = 0,1m", "m = 10P"], dapAn: 0, giaiThich: "P = 10·m." },
    { loai: "chon", cauHoi: "Trọng lực có phương và chiều như thế nào?", phuongAn: ["Nằm ngang, từ Đông sang Tây", "Nằm ngang, từ Tây sang Đông", "Thẳng đứng, hướng về phía Trái Đất", "Thẳng đứng, hướng ra xa Trái Đất"], dapAn: 2, giaiThich: "Vật rơi xuống đất." },
    { loai: "chon", cauHoi: "Phát biểu nào KHÔNG đúng về lực đàn hồi?", phuongAn: ["Xuất hiện khi vật bị biến dạng", "Ngược hướng với lực làm vật biến dạng", "Luôn là lực kéo", "Biến dạng càng lớn lực càng lớn"], dapAn: 2, giaiThich: "Lực đàn hồi có thể là lực kéo hoặc lực nén." },
    { loai: "chon", cauHoi: "Trong các trường hợp sau, trường hợp nào xảy ra do trọng lực?", phuongAn: ["Người công nhân đẩy thùng hàng", "Cành cây đung đưa trước gió", "Quả dừa rơi từ cây xuống", "Em bé đạp xe"], dapAn: 2, giaiThich: "Quả dừa rơi do Trái Đất hút." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về lực:", y: [
      { noiDung: "Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác.", dung: true },
      { noiDung: "Dụng cụ đo lực là lực kế.", dung: true },
      { noiDung: "Lực của nam châm hút thanh sắt từ xa là lực tiếp xúc.", dung: false },
      { noiDung: "Lực được biểu diễn bằng mũi tên.", dung: true }],
      giaiThich: "Nam châm hút từ xa là lực không tiếp xúc." },
    { loai: "dungsai", cauDan: "Xét các phát biểu về khối lượng và trọng lượng:", y: [
      { noiDung: "Đơn vị của trọng lượng là niutơn.", dung: true },
      { noiDung: "Vật có khối lượng 1 kg thì trọng lượng khoảng 10 N.", dung: true },
      { noiDung: "Trọng lượng tỉ lệ nghịch với khối lượng.", dung: false },
      { noiDung: "Ba khối kim loại đồng, sắt, nhôm cùng khối lượng 1 kg có trọng lượng bằng nhau.", dung: true }],
      giaiThich: "Trọng lượng tỉ lệ thuận với khối lượng." },
    { loai: "traloingan", cauHoi: "Tính trọng lượng của túi kẹo có khối lượng 250 g, đơn vị N. (nhập số)", dapAnChapNhan: ["2,5", "2.5"], giaiThich: "P = 10·0,25 = 2,5 N." },
    { loai: "traloingan", cauHoi: "Lò xo bị nén 1 cm, chiều dài lúc sau là 20 cm. Chiều dài tự nhiên là bao nhiêu cm? (nhập số)", dapAnChapNhan: ["21"], giaiThich: "20 + 1 = 21 cm." }
  ],
  tuLuan: [
    { de: "Lực là gì? Nêu tác dụng của lực. Phân biệt lực tiếp xúc và lực không tiếp xúc, lấy ví dụ.",
      loiGiai: "Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác. Lực làm vật biến dạng hoặc biến đổi chuyển động.\nLực tiếp xúc: vật tác dụng chạm trực tiếp vật kia (chân đá quả bóng). Lực không tiếp xúc: tác dụng từ xa (trọng lực, nam châm hút sắt)." },
    { de: "Một lò xo có độ dài ban đầu 10,5 cm. Treo quả cân 100 g thì lò xo dài 11 cm. Nếu treo quả cân 500 g thì lò xo dãn ra bao nhiêu so với ban đầu?",
      loiGiai: "Treo 100 g dãn 11 − 10,5 = 0,5 cm. Khối lượng 500 g gấp 5 lần nên độ dãn 5·0,5 = 2,5 cm." },
    { de: "Trọng lượng và khối lượng là gì? Nêu điểm khác nhau cơ bản. Tính trọng lượng túi kẹo 250 g và túi đường 1 kg.",
      loiGiai: "Khối lượng là lượng chất của vật (kg), không đổi. Trọng lượng là độ lớn lực hút của Trái Đất lên vật (N), P = 10m, thay đổi theo nơi đặt vật.\nTúi kẹo: 2,5 N; túi đường: 10 N." },
    { de: "Biểu diễn lực kéo 15 000 N theo phương nằm ngang, chiều từ trái sang phải, tỉ xích 1 cm ứng với 5000 N.",
      loiGiai: "Vẽ mũi tên nằm ngang, gốc tại điểm đặt, chiều sang phải, dài 15 000 : 5000 = 3 cm." }
  ],
  canKiemTra: true
});
