/* TOÁN 6 – HỌC KỲ 1 – đợt 2. Soạn tự động theo SGK Kết nối tri thức, giáo viên nên rà lại. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  "id": "l6-hk1-toan-b11",
  "lop": 6,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 6 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 11–12. Ước chung lớn nhất và bội chung nhỏ nhất",
  "youtube": "https://www.youtube.com/watch?v=HgJw5csWnPg",
  "lyThuyet": [
    {
      "truoc": "Ước chung và ƯCLN",
      "sau": "Ước chung của hai số là số chia hết cả hai số đó. ƯCLN là ước chung lớn nhất.\nVí dụ: ước chung của 12 và 18 là 1, 2, 3, 6; ƯCLN(12, 18) = 6."
    },
    {
      "truoc": "Cách tìm ƯCLN",
      "sau": "Phân tích mỗi số ra thừa số nguyên tố, chọn các thừa số nguyên tố chung, lấy mỗi thừa số với số mũ nhỏ nhất, rồi nhân lại.\nVí dụ: 24 = 2³·3 và 36 = 2²·3². Thừa số chung: 2 và 3. ƯCLN = 2²·3 = 12."
    },
    {
      "truoc": "Bội chung và BCNN",
      "sau": "Bội chung của hai số là số chia hết cho cả hai số. BCNN là bội chung nhỏ nhất khác 0.\nCách tìm: phân tích ra thừa số nguyên tố, chọn các thừa số chung và riêng, lấy mỗi thừa số với số mũ lớn nhất.\nVí dụ: 12 = 2²·3 và 18 = 2·3². BCNN = 2²·3² = 36."
    },
    {
      "truoc": "Hai số nguyên tố cùng nhau",
      "sau": "Hai số có ƯCLN bằng 1 gọi là nguyên tố cùng nhau. Ví dụ ƯCLN(8, 9) = 1.\nVới hai số a và b: ƯCLN(a, b) · BCNN(a, b) = a · b. Kiểm tra: 6 · 36 = 216 = 12 · 18."
    },
    {
      "truoc": "Khi nào dùng ƯCLN, khi nào dùng BCNN?",
      "sau": "• Chia đều thành nhiều phần nhất, cắt thành đoạn dài nhất: dùng ƯCLN.\n• Việc lặp lại cùng lúc, tìm lần gặp nhau tiếp theo, số nhỏ nhất chia hết cho nhiều số: dùng BCNN."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "ƯCLN(24, 36) bằng:",
      "phuongAn": [
        "6",
        "12",
        "24",
        "72"
      ],
      "dapAn": 1,
      "giaiThich": "24 = 2³·3, 36 = 2²·3². Lấy 2² và 3: 4·3 = 12."
    },
    {
      "loai": "chon",
      "cauHoi": "BCNN(4, 6) bằng:",
      "phuongAn": [
        "2",
        "12",
        "24",
        "10"
      ],
      "dapAn": 1,
      "giaiThich": "4 = 2², 6 = 2·3. Lấy 2² và 3: 12."
    },
    {
      "loai": "chon",
      "cauHoi": "Hai số nguyên tố cùng nhau có ƯCLN bằng:",
      "phuongAn": [
        "0",
        "1",
        "2",
        "chính nó"
      ],
      "dapAn": 1,
      "giaiThich": "Nguyên tố cùng nhau nghĩa là ƯCLN bằng 1."
    },
    {
      "loai": "chon",
      "cauHoi": "Số nhỏ nhất khác 0 chia hết cho cả 6 và 8 là:",
      "phuongAn": [
        "14",
        "24",
        "48",
        "2"
      ],
      "dapAn": 1,
      "giaiThich": "BCNN(6, 8) = 2³·3 = 24."
    },
    {
      "loai": "chon",
      "cauHoi": "Có 24 bút và 36 vở chia thành các phần bằng nhau, nhiều phần nhất. Số phần là:",
      "phuongAn": [
        "6",
        "12",
        "24",
        "4"
      ],
      "dapAn": 1,
      "giaiThich": "ƯCLN(24, 36) = 12. Mỗi phần có 2 bút và 3 vở."
    },
    {
      "loai": "chon",
      "cauHoi": "Cặp số nào nguyên tố cùng nhau?",
      "phuongAn": [
        "6 và 9",
        "8 và 12",
        "7 và 10",
        "10 và 15"
      ],
      "dapAn": 2,
      "giaiThich": "ƯCLN(7, 10) = 1. Các cặp còn lại có ước chung lớn hơn 1."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về ƯCLN và BCNN:",
      "y": [
        {
          "noiDung": "ƯCLN(12, 18) = 6",
          "dung": true
        },
        {
          "noiDung": "BCNN(12, 18) = 36",
          "dung": true
        },
        {
          "noiDung": "ƯCLN(a, b) luôn lớn hơn BCNN(a, b)",
          "dung": false
        },
        {
          "noiDung": "Hai số nguyên tố cùng nhau thì ƯCLN bằng 2",
          "dung": false
        }
      ],
      "giaiThich": "ƯCLN không lớn hơn BCNN; nguyên tố cùng nhau thì ƯCLN bằng 1."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về tìm ƯCLN, BCNN:",
      "y": [
        {
          "noiDung": "ƯCLN lấy số mũ nhỏ nhất của các thừa số chung",
          "dung": true
        },
        {
          "noiDung": "BCNN lấy số mũ lớn nhất của các thừa số chung và riêng",
          "dung": true
        },
        {
          "noiDung": "ƯCLN lấy cả thừa số riêng",
          "dung": false
        },
        {
          "noiDung": "BCNN lấy số mũ nhỏ nhất",
          "dung": false
        }
      ],
      "giaiThich": "ƯCLN chỉ lấy thừa số chung (mũ nhỏ nhất); BCNN lấy chung và riêng (mũ lớn nhất)."
    },
    {
      "loai": "traloingan",
      "cauHoi": "ƯCLN(20, 30) bằng bao nhiêu?",
      "dapAnChapNhan": [
        "10"
      ],
      "giaiThich": "20 = 2²·5, 30 = 2·3·5. Chung: 2 và 5, ƯCLN = 10."
    },
    {
      "loai": "traloingan",
      "cauHoi": "BCNN(3, 5) bằng bao nhiêu?",
      "dapAnChapNhan": [
        "15"
      ],
      "giaiThich": "3 và 5 nguyên tố cùng nhau nên BCNN = 3·5 = 15."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Chia 18 kẹo và 30 bánh vào các túi bằng nhau, nhiều túi nhất. Được bao nhiêu túi?",
      "dapAnChapNhan": [
        "6"
      ],
      "giaiThich": "ƯCLN(18, 30) = 6."
    }
  ],
  "tuLuan": [
    {
      "de": "An trực nhật 6 ngày một lần, Bình trực nhật 8 ngày một lần. Hôm nay hai bạn cùng trực. Sau ít nhất bao nhiêu ngày thì lại cùng trực?",
      "loiGiai": "Gợi ý: tìm BCNN(6, 8). 6 = 2·3, 8 = 2³. BCNN = 2³·3 = 24. Sau 24 ngày hai bạn lại cùng trực."
    },
    {
      "de": "Có 48 viên bi đỏ và 72 viên bi xanh. Chia vào các túi sao cho mỗi túi có số bi đỏ như nhau, số bi xanh như nhau. Chia được nhiều nhất bao nhiêu túi? Mỗi túi có mấy bi mỗi loại?",
      "loiGiai": "Gợi ý: ƯCLN(48, 72) = 24 (48 = 2⁴·3, 72 = 2³·3²). Nhiều nhất 24 túi; mỗi túi có 48 : 24 = 2 bi đỏ và 72 : 24 = 3 bi xanh."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l6-hk1-toan-b16",
  "lop": 6,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 6 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 16–17. Nhân, chia số nguyên và tính chất của phép nhân",
  "youtube": "https://www.youtube.com/watch?v=Q7D-5HXZ-FE",
  "lyThuyet": [
    {
      "truoc": "Nhân hai số nguyên",
      "sau": "• Cùng dấu: nhân hai giá trị tuyệt đối, kết quả dương. (−4)·(−5) = 20.\n• Khác dấu: nhân hai giá trị tuyệt đối, đặt dấu trừ. (−6)·3 = −18.\n• Nhân với 0 thì bằng 0."
    },
    {
      "truoc": "Mẹo nhớ quy tắc dấu",
      "sau": "Cùng dấu thì ra dương, khác dấu thì ra âm.\n(+)·(+) = (+); (−)·(−) = (+); (+)·(−) = (−); (−)·(+) = (−)."
    },
    {
      "truoc": "Chia số nguyên",
      "sau": "Chia hết hai số nguyên dùng quy tắc dấu như phép nhân.\n(−24) : (−6) = 4; 12 : (−3) = −4; (−45) : 9 = −5."
    },
    {
      "truoc": "Tính chất của phép nhân",
      "sau": "• Giao hoán: a·b = b·a.\n• Kết hợp: (a·b)·c = a·(b·c).\n• Nhân với 1: a·1 = a.\n• Phân phối: a·(b + c) = a·b + a·c."
    },
    {
      "truoc": "Tích nhiều số",
      "sau": "Tích có chứa số lượng chẵn thừa số âm thì dương; số lượng lẻ thừa số âm thì âm.\nVí dụ: (−2)·(−3)·(−4) có 3 thừa số âm nên bằng −24."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "(−4)·(−5) bằng:",
      "phuongAn": [
        "−20",
        "20",
        "−9",
        "9"
      ],
      "dapAn": 1,
      "giaiThich": "Cùng dấu âm nên tích dương: 4·5 = 20."
    },
    {
      "loai": "chon",
      "cauHoi": "(−6)·3 bằng:",
      "phuongAn": [
        "18",
        "−18",
        "−3",
        "3"
      ],
      "dapAn": 1,
      "giaiThich": "Khác dấu nên tích âm."
    },
    {
      "loai": "chon",
      "cauHoi": "(−24) : (−6) bằng:",
      "phuongAn": [
        "−4",
        "4",
        "18",
        "−18"
      ],
      "dapAn": 1,
      "giaiThich": "Cùng dấu âm nên thương dương: 24 : 6 = 4."
    },
    {
      "loai": "chon",
      "cauHoi": "12 : (−3) bằng:",
      "phuongAn": [
        "4",
        "−4",
        "9",
        "−9"
      ],
      "dapAn": 1,
      "giaiThich": "Khác dấu nên thương âm."
    },
    {
      "loai": "chon",
      "cauHoi": "(−2)·(−3)·(−4) bằng:",
      "phuongAn": [
        "24",
        "−24",
        "−9",
        "9"
      ],
      "dapAn": 1,
      "giaiThich": "Có 3 thừa số âm (lẻ) nên tích âm: 2·3·4 = 24, kết quả −24."
    },
    {
      "loai": "chon",
      "cauHoi": "5·(−2 + 7) bằng:",
      "phuongAn": [
        "25",
        "−25",
        "15",
        "35"
      ],
      "dapAn": 0,
      "giaiThich": "−2 + 7 = 5; 5·5 = 25."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về quy tắc dấu:",
      "y": [
        {
          "noiDung": "Cùng dấu thì tích dương",
          "dung": true
        },
        {
          "noiDung": "Khác dấu thì tích âm",
          "dung": true
        },
        {
          "noiDung": "Tích hai số âm là số âm",
          "dung": false
        },
        {
          "noiDung": "Nhân với 0 được −1",
          "dung": false
        }
      ],
      "giaiThich": "Tích hai số âm là số dương; nhân với 0 được 0."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về tính chất phép nhân:",
      "y": [
        {
          "noiDung": "a·b = b·a",
          "dung": true
        },
        {
          "noiDung": "a·(b + c) = a·b + a·c",
          "dung": true
        },
        {
          "noiDung": "a·1 = 0",
          "dung": false
        },
        {
          "noiDung": "(−3)·(−3) = −9",
          "dung": false
        }
      ],
      "giaiThich": "a·1 = a; (−3)·(−3) = 9."
    },
    {
      "loai": "traloingan",
      "cauHoi": "(−7)·(−8) bằng bao nhiêu?",
      "dapAnChapNhan": [
        "56"
      ],
      "giaiThich": "Cùng dấu nên tích dương: 7·8 = 56."
    },
    {
      "loai": "traloingan",
      "cauHoi": "(−45) : 9 bằng bao nhiêu?",
      "dapAnChapNhan": [
        "-5",
        "−5"
      ],
      "giaiThich": "Khác dấu nên thương âm: 45 : 9 = 5, kết quả −5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "(−2)·5·(−10) bằng bao nhiêu?",
      "dapAnChapNhan": [
        "100"
      ],
      "giaiThich": "Có 2 thừa số âm nên tích dương: 2·5·10 = 100."
    }
  ],
  "tuLuan": [
    {
      "de": "Tính nhanh: 25·(−4) + 25·(−6).",
      "loiGiai": "Gợi ý: đặt 25 làm thừa số chung: 25·[(−4) + (−6)] = 25·(−10) = −250."
    },
    {
      "de": "Nhiệt độ giảm 3 °C mỗi giờ trong 4 giờ liên tiếp. Lúc đầu là 5 °C. Hỏi nhiệt độ sau 4 giờ?",
      "loiGiai": "Gợi ý: thay đổi (−3)·4 = −12 °C. Nhiệt độ cuối: 5 + (−12) = −7 °C."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l6-hk1-toan-b21",
  "lop": 6,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 6 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 21–22. Hình có trục đối xứng và hình có tâm đối xứng",
  "youtube": "https://www.youtube.com/watch?v=XYbHZ8y25DY",
  "lyThuyet": [
    {
      "truoc": "Trục đối xứng",
      "sau": "Hình có trục đối xứng nếu gập hình theo một đường thẳng thì hai nửa trùng khít nhau. Đường thẳng đó là trục đối xứng."
    },
    {
      "truoc": "Số trục đối xứng của một số hình",
      "sau": "• Tam giác đều: 3 trục.\n• Hình vuông: 4 trục.\n• Hình chữ nhật (không phải hình vuông): 2 trục.\n• Hình thoi (không phải hình vuông): 2 trục (hai đường chéo).\n• Hình thang cân: 1 trục.\n• Lục giác đều: 6 trục.\n• Đường tròn: vô số trục (mọi đường kính)."
    },
    {
      "truoc": "Tâm đối xứng",
      "sau": "Hình có tâm đối xứng O nếu quay hình nửa vòng (180°) quanh O thì hình trùng với chính nó."
    },
    {
      "truoc": "Hình nào có tâm đối xứng?",
      "sau": "Có tâm đối xứng: hình bình hành, hình chữ nhật, hình thoi, hình vuông, lục giác đều, đường tròn.\nTâm của hình bình hành, hình chữ nhật, hình thoi là giao điểm hai đường chéo.\nKhông có tâm đối xứng: tam giác đều, hình thang cân."
    },
    {
      "truoc": "Chữ cái trong bảng chữ in hoa",
      "sau": "• Chữ H có 2 trục đối xứng và có tâm đối xứng.\n• Chữ Z có tâm đối xứng nhưng không có trục đối xứng.\n• Chữ A có 1 trục (dọc) và không có tâm đối xứng."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Tam giác đều có bao nhiêu trục đối xứng?",
      "phuongAn": [
        "1",
        "2",
        "3",
        "6"
      ],
      "dapAn": 2,
      "giaiThich": "Ba đường cao (cũng là trung tuyến) đều là trục đối xứng."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chữ nhật (không phải hình vuông) có mấy trục đối xứng?",
      "phuongAn": [
        "1",
        "2",
        "4",
        "vô số"
      ],
      "dapAn": 1,
      "giaiThich": "Hai đường nối trung điểm các cạnh đối."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình nào sau đây không có tâm đối xứng?",
      "phuongAn": [
        "Hình bình hành",
        "Hình chữ nhật",
        "Tam giác đều",
        "Hình thoi"
      ],
      "dapAn": 2,
      "giaiThich": "Quay tam giác đều nửa vòng quanh một điểm thì không trùng với chính nó."
    },
    {
      "loai": "chon",
      "cauHoi": "Đường tròn có bao nhiêu trục đối xứng?",
      "phuongAn": [
        "1",
        "2",
        "4",
        "Vô số"
      ],
      "dapAn": 3,
      "giaiThich": "Mọi đường kính đều là trục đối xứng."
    },
    {
      "loai": "chon",
      "cauHoi": "Tâm đối xứng của hình thoi là:",
      "phuongAn": [
        "Một đỉnh",
        "Trung điểm một cạnh",
        "Giao điểm hai đường chéo",
        "Không có"
      ],
      "dapAn": 2,
      "giaiThich": "Giao điểm hai đường chéo cũng là trung điểm mỗi đường chéo."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình vuông có mấy trục đối xứng?",
      "phuongAn": [
        "2",
        "3",
        "4",
        "8"
      ],
      "dapAn": 2,
      "giaiThich": "Hai đường chéo và hai đường nối trung điểm cạnh đối."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về trục đối xứng:",
      "y": [
        {
          "noiDung": "Lục giác đều có 6 trục đối xứng",
          "dung": true
        },
        {
          "noiDung": "Hình thang cân có 1 trục đối xứng",
          "dung": true
        },
        {
          "noiDung": "Hình thoi có 4 trục đối xứng",
          "dung": false
        },
        {
          "noiDung": "Tam giác đều có 2 trục đối xứng",
          "dung": false
        }
      ],
      "giaiThich": "Hình thoi (không vuông) có 2 trục; tam giác đều có 3 trục."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về tâm đối xứng:",
      "y": [
        {
          "noiDung": "Hình bình hành có tâm đối xứng",
          "dung": true
        },
        {
          "noiDung": "Chữ H có tâm đối xứng",
          "dung": true
        },
        {
          "noiDung": "Hình thang cân có tâm đối xứng",
          "dung": false
        },
        {
          "noiDung": "Tam giác đều có tâm đối xứng",
          "dung": false
        }
      ],
      "giaiThich": "Hình thang cân và tam giác đều không có tâm đối xứng."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình vuông có bao nhiêu trục đối xứng?",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "Có 4 trục: hai đường chéo và hai đường trung bình."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình chữ nhật có bao nhiêu trục đối xứng? (không phải hình vuông)",
      "dapAnChapNhan": [
        "2"
      ],
      "giaiThich": "Hai đường nối trung điểm các cạnh đối."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Lục giác đều có bao nhiêu trục đối xứng?",
      "dapAnChapNhan": [
        "6"
      ],
      "giaiThich": "Có 6 trục (3 đường chéo chính và 3 đường nối trung điểm cạnh đối)."
    }
  ],
  "tuLuan": [
    {
      "de": "Hình thoi có bao nhiêu trục đối xứng? Tâm đối xứng nằm ở đâu?",
      "loiGiai": "Gợi ý: hình thoi (không phải hình vuông) có 2 trục đối xứng, là hai đường chéo. Tâm đối xứng là giao điểm hai đường chéo."
    },
    {
      "de": "Kể tên ba vật dụng quanh em có trục đối xứng và nói rõ số trục của mỗi vật.",
      "loiGiai": "Gợi ý: cửa sổ hình chữ nhật (2 trục), mặt đồng hồ tròn (vô số trục), tấm biển tam giác đều cảnh báo (3 trục)."
    }
  ],
  "canKiemTra": true
});

