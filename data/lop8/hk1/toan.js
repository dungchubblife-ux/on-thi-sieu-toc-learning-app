/* TOÁN 8 – HỌC KỲ 1. Phần cũ theo mục lục Kết nối tri thức (loigiaihay.com, vietjack.com). Phần bổ sung (Định lí Pythagore, hình chóp tam giác đều và tứ giác đều, loại dữ liệu và chọn biểu đồ, xác suất) theo đề cương ôn tập học kì 1 của trường do người dùng cung cấp. Câu hỏi do người soạn tự viết. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  "id": "l8-hk1-toan-b01",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương I. Đa thức",
  "tenBai": "Bài 1–2. Đơn thức và đa thức",
  "youtube": "https://www.youtube.com/watch?v=TC0pph9uBe4",
  "lyThuyet": [
    {
      "truoc": "Đơn thức là gì?",
      "sau": "Biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc tích của các số và các biến.\nVí dụ: 5; x; 3x²y."
    },
    {
      "truoc": "Hệ số, phần biến và bậc của đơn thức?",
      "sau": "Đơn thức thu gọn có một hệ số (số) và phần biến (các biến, mỗi biến một lần).\nBậc = tổng số mũ của các biến.\nVí dụ: −7x³y có hệ số −7, phần biến x³y, bậc 4."
    },
    {
      "truoc": "Hai đơn thức đồng dạng?",
      "sau": "Là hai đơn thức có hệ số khác 0 và cùng phần biến.\nVí dụ: 3x²y và −5x²y đồng dạng; 3x²y và 3xy² thì không."
    },
    {
      "truoc": "Đa thức là gì? Bậc của đa thức?",
      "sau": "Đa thức là tổng của những đơn thức; mỗi đơn thức là một hạng tử.\nThu gọn bằng cách cộng các hạng tử đồng dạng. Bậc của đa thức là bậc của hạng tử có bậc cao nhất."
    },
    {
      "truoc": "Mẹo nhớ khi thu gọn?",
      "sau": "Nhóm các hạng tử đồng dạng trước rồi mới cộng hệ số, giữ nguyên phần biến.\nVí dụ: 2x²y + 3x²y = 5x²y (không phải 5x⁴y²)."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Biểu thức nào sau đây là đơn thức?",
      "phuongAn": [
        "x + y",
        "3x²y",
        "x − 1",
        "2x + 3y²"
      ],
      "dapAn": 1,
      "giaiThich": "3x²y là tích của số và các biến nên là đơn thức; các biểu thức còn lại có phép cộng hoặc trừ."
    },
    {
      "loai": "chon",
      "cauHoi": "Bậc của đơn thức 5x²y³ là:",
      "phuongAn": [
        "3",
        "4",
        "5",
        "6"
      ],
      "dapAn": 2,
      "giaiThich": "Bậc = 2 + 3 = 5."
    },
    {
      "loai": "chon",
      "cauHoi": "Hệ số của đơn thức −7x³y là:",
      "phuongAn": [
        "7",
        "−7",
        "3",
        "1"
      ],
      "dapAn": 1,
      "giaiThich": "Hệ số là số đứng trước phần biến: −7."
    },
    {
      "loai": "chon",
      "cauHoi": "Đơn thức nào đồng dạng với 3x²y?",
      "phuongAn": [
        "3xy²",
        "−5x²y",
        "x²y²",
        "3x²"
      ],
      "dapAn": 1,
      "giaiThich": "−5x²y có cùng phần biến x²y."
    },
    {
      "loai": "chon",
      "cauHoi": "Bậc của đa thức x³y + 2x²y² − 5 là:",
      "phuongAn": [
        "2",
        "3",
        "4",
        "5"
      ],
      "dapAn": 2,
      "giaiThich": "x³y bậc 4; 2x²y² bậc 4; −5 bậc 0. Bậc cao nhất là 4."
    },
    {
      "loai": "chon",
      "cauHoi": "Thu gọn 2x²y + 3x²y ta được:",
      "phuongAn": [
        "6x²y",
        "5x²y²",
        "5x²y",
        "5x⁴y²"
      ],
      "dapAn": 2,
      "giaiThich": "Cộng hệ số: 2 + 3 = 5, giữ phần biến x²y."
    },
    {
      "loai": "dungsai",
      "cauDan": "Xét các phát biểu về đơn thức và đa thức:",
      "y": [
        {
          "noiDung": "Mỗi đơn thức cũng là một đa thức.",
          "dung": true
        },
        {
          "noiDung": "Bậc của đơn thức 3x²y là 3.",
          "dung": true
        },
        {
          "noiDung": "Hai đơn thức 2xy² và −xy² là đồng dạng.",
          "dung": true
        },
        {
          "noiDung": "Đa thức x² + 2x − x² + 3 sau khi thu gọn là 2x + 3, có bậc 2.",
          "dung": false
        }
      ],
      "giaiThich": "Đa thức thu gọn là 2x + 3, bậc 1 (không phải bậc 2)."
    },
    {
      "loai": "dungsai",
      "cauDan": "Cho P = 4x²y − 3xy + 2x²y + 5. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "Thu gọn được P = 6x²y − 3xy + 5.",
          "dung": true
        },
        {
          "noiDung": "Bậc của P là 3.",
          "dung": true
        },
        {
          "noiDung": "P có 4 hạng tử sau khi thu gọn.",
          "dung": false
        },
        {
          "noiDung": "Hệ số của hạng tử x²y là 6.",
          "dung": true
        }
      ],
      "giaiThich": "Sau khi thu gọn P có 3 hạng tử: 6x²y, −3xy và 5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Bậc của đơn thức −4x³y²z là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "6"
      ],
      "giaiThich": "3 + 2 + 1 = 6."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Giá trị của đơn thức 2x²y tại x = −1, y = 3 là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "6"
      ],
      "giaiThich": "2·(−1)²·3 = 2·1·3 = 6."
    }
  ],
  "tuLuan": [
    {
      "de": "Thu gọn rồi tìm bậc: P = 3x²y − 2xy² + 5x²y + xy² − 4.",
      "loiGiai": "Nhóm đồng dạng: (3x²y + 5x²y) + (−2xy² + xy²) − 4 = 8x²y − xy² − 4.\nBậc của hạng tử 8x²y là 3, của −xy² là 3 nên bậc của P là 3."
    },
    {
      "de": "Tính giá trị của Q = x²y − 2xy + 3 tại x = 2, y = −1.",
      "loiGiai": "Thay vào: 2²·(−1) − 2·2·(−1) + 3 = −4 + 4 + 3 = 3."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b02",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương I. Đa thức",
  "tenBai": "Bài 3. Phép cộng và phép trừ đa thức",
  "youtube": "https://www.youtube.com/watch?v=BvhCEVdwKZo",
  "lyThuyet": [
    {
      "truoc": "Cách cộng hai đa thức?",
      "sau": "Viết tổng hai đa thức trong ngoặc, bỏ ngoặc, nhóm các hạng tử đồng dạng rồi cộng hệ số.\nVí dụ: (2x² + 3x) + (x² − 5x) = 3x² − 2x."
    },
    {
      "truoc": "Cách trừ hai đa thức?",
      "sau": "Viết hiệu A − B, bỏ ngoặc (đổi dấu mọi hạng tử của B), rồi thu gọn.\nVí dụ: (3x + 2) − (x − 4) = 3x + 2 − x + 4 = 2x + 6."
    },
    {
      "truoc": "Quy tắc bỏ dấu ngoặc?",
      "sau": "• Dấu + trước ngoặc: bỏ ngoặc, giữ nguyên dấu các hạng tử.\n• Dấu − trước ngoặc: bỏ ngoặc, ĐỔI DẤU tất cả hạng tử trong ngoặc."
    },
    {
      "truoc": "Lỗi sai hay gặp?",
      "sau": "Quên đổi dấu hạng tử thứ hai khi trừ.\n−(x − 2) = −x + 2 (không phải −x − 2)."
    },
    {
      "truoc": "Trình bày kết quả thế nào?",
      "sau": "Thu gọn rồi sắp xếp theo lũy thừa giảm dần của biến.\nVí dụ: viết 3x² − 2x + 1 thay vì 1 − 2x + 3x²."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "(3x + 2) + (2x − 5) bằng:",
      "phuongAn": [
        "5x + 7",
        "5x − 3",
        "x − 3",
        "5x + 3"
      ],
      "dapAn": 1,
      "giaiThich": "3x + 2x = 5x; 2 − 5 = −3."
    },
    {
      "loai": "chon",
      "cauHoi": "(4x² − x) − (x² + 2x) bằng:",
      "phuongAn": [
        "3x² + x",
        "3x² − x",
        "5x² + x",
        "3x² − 3x"
      ],
      "dapAn": 3,
      "giaiThich": "4x² − x − x² − 2x = 3x² − 3x."
    },
    {
      "loai": "chon",
      "cauHoi": "Bỏ ngoặc −(a − b + c) ta được:",
      "phuongAn": [
        "−a − b − c",
        "−a + b − c",
        "−a − b + c",
        "a − b + c"
      ],
      "dapAn": 1,
      "giaiThich": "Đổi dấu cả ba hạng tử: −a + b − c."
    },
    {
      "loai": "chon",
      "cauHoi": "Cho A = x² + 2x và B = x² − 1. Khi đó A − B bằng:",
      "phuongAn": [
        "2x − 1",
        "2x² + 2x − 1",
        "2x + 1",
        "2x² + 2x + 1"
      ],
      "dapAn": 2,
      "giaiThich": "x² + 2x − x² + 1 = 2x + 1."
    },
    {
      "loai": "chon",
      "cauHoi": "Tổng của 2x²y và −5x²y là:",
      "phuongAn": [
        "−7x²y",
        "−3x²y",
        "3x²y",
        "−3x⁴y²"
      ],
      "dapAn": 1,
      "giaiThich": "2 + (−5) = −3, giữ phần biến x²y."
    },
    {
      "loai": "chon",
      "cauHoi": "Nếu A + B = 5x + 1 và A = 2x − 3 thì B bằng:",
      "phuongAn": [
        "3x − 2",
        "3x + 2",
        "7x − 2",
        "3x + 4"
      ],
      "dapAn": 3,
      "giaiThich": "B = (5x + 1) − (2x − 3) = 3x + 4."
    },
    {
      "loai": "dungsai",
      "cauDan": "Cho P = x² + 3x và Q = 2x² − x. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "P + Q = 3x² + 2x.",
          "dung": true
        },
        {
          "noiDung": "P − Q = −x² + 4x.",
          "dung": true
        },
        {
          "noiDung": "Q − P = x² − 4x.",
          "dung": true
        },
        {
          "noiDung": "P + Q có bậc 1.",
          "dung": false
        }
      ],
      "giaiThich": "P + Q = 3x² + 2x có bậc 2."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về quy tắc dấu ngoặc:",
      "y": [
        {
          "noiDung": "Dấu trừ trước ngoặc: khi bỏ ngoặc phải đổi dấu mọi hạng tử trong ngoặc.",
          "dung": true
        },
        {
          "noiDung": "−(x − 2) = −x − 2.",
          "dung": false
        },
        {
          "noiDung": "(x − 2) + (3 − x) = 1.",
          "dung": true
        },
        {
          "noiDung": "Dấu cộng trước ngoặc: bỏ ngoặc, giữ nguyên dấu các hạng tử.",
          "dung": true
        }
      ],
      "giaiThich": "−(x − 2) = −x + 2."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tính (5x − 2) − (3x − 7). Nhập kết quả dạng ax + b (ví dụ 4x + 1).",
      "dapAnChapNhan": [
        "2x + 5",
        "2x+5",
        "5 + 2x",
        "5+2x"
      ],
      "giaiThich": "5x − 2 − 3x + 7 = 2x + 5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Sau khi thu gọn (4x² + x) + (2x − 3x²), hệ số của x là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "3"
      ],
      "giaiThich": "Tổng là x² + 3x, hệ số của x là 3."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho A = 3x² − 2x + 1 và B = x² + 4x − 5. Tính A + B và A − B.",
      "loiGiai": "A + B = (3x² + x²) + (−2x + 4x) + (1 − 5) = 4x² + 2x − 4.\nA − B = 3x² − 2x + 1 − x² − 4x + 5 = 2x² − 6x + 6."
    },
    {
      "de": "Tìm đa thức M biết M + (2x² − 3x) = 5x² + x − 2.",
      "loiGiai": "M = (5x² + x − 2) − (2x² − 3x) = 5x² + x − 2 − 2x² + 3x = 3x² + 4x − 2."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b03",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương I. Đa thức",
  "tenBai": "Bài 4. Phép nhân đa thức",
  "youtube": "https://www.youtube.com/watch?v=A8keWKg7MKE",
  "lyThuyet": [
    {
      "truoc": "Nhân đơn thức với đa thức?",
      "sau": "Nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích.\nA(B + C) = AB + AC.\nVí dụ: 2x(x − 3) = 2x² − 6x."
    },
    {
      "truoc": "Nhân đa thức với đa thức?",
      "sau": "Nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích.\n(A + B)(C + D) = AC + AD + BC + BD."
    },
    {
      "truoc": "Ví dụ cơ bản?",
      "sau": "(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.\n(x − 1)(x + 4) = x² + 4x − x − 4 = x² + 3x − 4."
    },
    {
      "truoc": "Lưu ý về dấu?",
      "sau": "Cẩn thận dấu của từng hạng tử khi nhân: (+)(+) = +, (−)(−) = +, (+)(−) = −.\nVí dụ: (−x)(x² − 2x + 1) = −x³ + 2x² − x."
    },
    {
      "truoc": "Mẹo kiểm tra kết quả?",
      "sau": "Thay một giá trị dễ (như x = 1 hoặc x = 0) vào hai vế để kiểm tra.\nVí dụ: (x + 2)(x + 3) tại x = 1 là 12; x² + 5x + 6 tại x = 1 cũng là 12."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "2x(x − 3) bằng:",
      "phuongAn": [
        "2x² − 3",
        "2x − 6x",
        "2x² + 6x",
        "2x² − 6x"
      ],
      "dapAn": 3,
      "giaiThich": "2x·x = 2x²; 2x·(−3) = −6x."
    },
    {
      "loai": "chon",
      "cauHoi": "(x + 2)(x + 3) bằng:",
      "phuongAn": [
        "x² + 6",
        "x² + 5x + 5",
        "x² + 5x + 6",
        "x² + x + 6"
      ],
      "dapAn": 2,
      "giaiThich": "x² + 3x + 2x + 6 = x² + 5x + 6."
    },
    {
      "loai": "chon",
      "cauHoi": "(x − 1)(x + 4) bằng:",
      "phuongAn": [
        "x² − 4",
        "x² + 3x − 4",
        "x² + 4x − 4",
        "x² − 3x − 4"
      ],
      "dapAn": 1,
      "giaiThich": "x² + 4x − x − 4 = x² + 3x − 4."
    },
    {
      "loai": "chon",
      "cauHoi": "(2x − 1)(3x + 2) bằng:",
      "phuongAn": [
        "6x² + x − 2",
        "6x² − x − 2",
        "6x² + 7x − 2",
        "5x² + x − 2"
      ],
      "dapAn": 0,
      "giaiThich": "6x² + 4x − 3x − 2 = 6x² + x − 2."
    },
    {
      "loai": "chon",
      "cauHoi": "Tích của 3x² và −2xy là:",
      "phuongAn": [
        "−6x²y",
        "−6x³y",
        "6x³y",
        "−5x³y"
      ],
      "dapAn": 1,
      "giaiThich": "3·(−2) = −6; x²·x = x³; giữ y."
    },
    {
      "loai": "chon",
      "cauHoi": "(−x)(x² − 2x + 1) bằng:",
      "phuongAn": [
        "−x³ + 2x² − x",
        "−x³ − 2x² − x",
        "x³ − 2x² + x",
        "−x³ + 2x² + x"
      ],
      "dapAn": 0,
      "giaiThich": "Nhân −x với từng hạng tử: −x³ + 2x² − x."
    },
    {
      "loai": "dungsai",
      "cauDan": "Xét các phép nhân đa thức:",
      "y": [
        {
          "noiDung": "x(x + 1) = x² + x.",
          "dung": true
        },
        {
          "noiDung": "(x − 2)(x + 2) = x² − 4.",
          "dung": true
        },
        {
          "noiDung": "(x + 1)(x − 1) = x² + 1.",
          "dung": false
        },
        {
          "noiDung": "2x(3x − 1) = 6x² − 2x.",
          "dung": true
        }
      ],
      "giaiThich": "(x + 1)(x − 1) = x² − 1, không phải x² + 1."
    },
    {
      "loai": "dungsai",
      "cauDan": "Cho biểu thức (x + 3)(x − 2). Xét các phát biểu:",
      "y": [
        {
          "noiDung": "Khai triển được x² + x − 6.",
          "dung": true
        },
        {
          "noiDung": "Tại x = 0 giá trị là −6.",
          "dung": true
        },
        {
          "noiDung": "Tại x = 2 giá trị là 5.",
          "dung": false
        },
        {
          "noiDung": "Tại x = −3 giá trị bằng 0.",
          "dung": true
        }
      ],
      "giaiThich": "Tại x = 2 giá trị là (5)(0) = 0."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Khai triển (x + 4)(x − 4) rồi cho biết số hạng không chứa x. (nhập số)",
      "dapAnChapNhan": [
        "-16",
        "−16"
      ],
      "giaiThich": "(x + 4)(x − 4) = x² − 16."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Giá trị của (x + 1)(x + 2) tại x = 3 là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "20"
      ],
      "giaiThich": "4·5 = 20."
    }
  ],
  "tuLuan": [
    {
      "de": "Rút gọn A = (x − 2)(x² + 2x + 4) − x³.",
      "loiGiai": "(x − 2)(x² + 2x + 4) = x³ + 2x² + 4x − 2x² − 4x − 8 = x³ − 8.\nA = x³ − 8 − x³ = −8."
    },
    {
      "de": "Chứng minh A = (x − 5)(2x + 3) − 2x(x − 3) + x + 7 có giá trị không phụ thuộc x.",
      "loiGiai": "(x − 5)(2x + 3) = 2x² − 7x − 15; −2x(x − 3) = −2x² + 6x.\nA = 2x² − 7x − 15 − 2x² + 6x + x + 7 = −8.\nA luôn bằng −8 nên không phụ thuộc x."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b04",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương I. Đa thức",
  "tenBai": "Bài 5. Phép chia đa thức cho đơn thức",
  "youtube": "https://www.youtube.com/watch?v=fIRJTTGyCfQ",
  "lyThuyet": [
    {
      "truoc": "Khi nào đơn thức A chia hết cho đơn thức B?",
      "sau": "Khi mỗi biến của B đều có trong A với số mũ không lớn hơn số mũ của nó trong A.\nVí dụ: 6x³y chia hết cho 2xy; nhưng 6x²y không chia hết cho 3xy²."
    },
    {
      "truoc": "Chia đơn thức cho đơn thức?",
      "sau": "Chia hệ số cho hệ số, chia từng lũy thừa của cùng một biến (trừ số mũ).\nVí dụ: 12x⁴y³ : (−3x²y) = −4x²y²."
    },
    {
      "truoc": "Chia đa thức cho đơn thức?",
      "sau": "Nếu mỗi hạng tử của A chia hết cho B thì chia từng hạng tử của A cho B rồi cộng các thương.\n(A₁ + A₂) : B = A₁ : B + A₂ : B."
    },
    {
      "truoc": "Ví dụ?",
      "sau": "(4x²y − 6xy²) : 2xy = 2x − 3y.\n(x³ − 2x²) : x = x² − 2x."
    },
    {
      "truoc": "Lưu ý?",
      "sau": "Khi chia hai lũy thừa cùng cơ số: xᵐ : xⁿ = xᵐ⁻ⁿ (m ≥ n).\nVí dụ: x⁵ : x² = x³."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "6x³ : 2x bằng:",
      "phuongAn": [
        "3x³",
        "3x²",
        "4x²",
        "12x⁴"
      ],
      "dapAn": 1,
      "giaiThich": "6 : 2 = 3; x³ : x = x²."
    },
    {
      "loai": "chon",
      "cauHoi": "(4x²y − 6xy²) : 2xy bằng:",
      "phuongAn": [
        "2x + 3y",
        "2x − 3y",
        "2xy − 3xy",
        "4x − 6y"
      ],
      "dapAn": 1,
      "giaiThich": "4x²y : 2xy = 2x; 6xy² : 2xy = 3y."
    },
    {
      "loai": "chon",
      "cauHoi": "12x⁴y³ : (−3x²y) bằng:",
      "phuongAn": [
        "4x²y²",
        "−4x⁶y⁴",
        "−4x²y²",
        "−9x²y²"
      ],
      "dapAn": 2,
      "giaiThich": "12 : (−3) = −4; x⁴ : x² = x²; y³ : y = y²."
    },
    {
      "loai": "chon",
      "cauHoi": "Đơn thức 4x²y chia hết cho đơn thức nào sau đây?",
      "phuongAn": [
        "3x³",
        "5y²",
        "x²y²",
        "2xy"
      ],
      "dapAn": 3,
      "giaiThich": "Chỉ 2xy có các biến với số mũ không lớn hơn trong 4x²y."
    },
    {
      "loai": "chon",
      "cauHoi": "(x³ − 2x²) : x bằng:",
      "phuongAn": [
        "x² − 2x",
        "x² − 2",
        "x⁴ − 2x³",
        "x² + 2x"
      ],
      "dapAn": 0,
      "giaiThich": "x³ : x = x²; 2x² : x = 2x."
    },
    {
      "loai": "chon",
      "cauHoi": "(9x³ − 6x²) : 3x² bằng:",
      "phuongAn": [
        "3x − 2",
        "3x + 2",
        "6x − 3",
        "3x² − 2"
      ],
      "dapAn": 0,
      "giaiThich": "9x³ : 3x² = 3x; 6x² : 3x² = 2."
    },
    {
      "loai": "dungsai",
      "cauDan": "Xét các phép chia:",
      "y": [
        {
          "noiDung": "x⁵ : x² = x³.",
          "dung": true
        },
        {
          "noiDung": "(2x² + 4x) : 2x = x + 2.",
          "dung": true
        },
        {
          "noiDung": "6x²y chia hết cho 3xy².",
          "dung": false
        },
        {
          "noiDung": "(9x³ − 6x²) : 3x² = 3x − 2.",
          "dung": true
        }
      ],
      "giaiThich": "y² có số mũ lớn hơn trong 6x²y (y¹) nên không chia hết."
    },
    {
      "loai": "dungsai",
      "cauDan": "Cho A = 8x³y² − 4x²y và B = 4x²y. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "A : B = 2xy − 1.",
          "dung": true
        },
        {
          "noiDung": "A chia hết cho B.",
          "dung": true
        },
        {
          "noiDung": "Thương A : B có bậc 2.",
          "dung": true
        },
        {
          "noiDung": "A : B = 2xy + 1.",
          "dung": false
        }
      ],
      "giaiThich": "8x³y² : 4x²y = 2xy; −4x²y : 4x²y = −1."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tính 15x⁴ : 5x². Nhập kết quả dạng ax^n hoặc ax² (ví dụ 2x³).",
      "dapAnChapNhan": [
        "3x²",
        "3x^2"
      ],
      "giaiThich": "15 : 5 = 3; x⁴ : x² = x²."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Thương của (10x²y − 15xy²) : 5xy là 2x − 3y. Hệ số của y trong thương là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "-3",
        "−3"
      ],
      "giaiThich": "Hệ số của y là −3."
    }
  ],
  "tuLuan": [
    {
      "de": "Thực hiện phép chia (12x³y² − 18x²y³ + 6x²y²) : 6x²y².",
      "loiGiai": "12x³y² : 6x²y² = 2x; −18x²y³ : 6x²y² = −3y; 6x²y² : 6x²y² = 1.\nThương: 2x − 3y + 1."
    },
    {
      "de": "Tìm các số tự nhiên n để A = 5x⁴ − 3x³ + x² chia hết cho đơn thức xⁿ.",
      "loiGiai": "Mỗi hạng tử phải chia hết cho xⁿ nên n ≤ số mũ nhỏ nhất, là 2.\nVậy n ∈ {0; 1; 2}."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b05",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương II. Hằng đẳng thức đáng nhớ và ứng dụng",
  "tenBai": "Bài 6. Hiệu hai bình phương. Bình phương của một tổng hay một hiệu",
  "youtube": "https://www.youtube.com/watch?v=54RUmXZ1Whg",
  "lyThuyet": [
    {
      "truoc": "Bình phương của một tổng?",
      "sau": "(A + B)² = A² + 2AB + B².\nVí dụ: (x + 3)² = x² + 6x + 9."
    },
    {
      "truoc": "Bình phương của một hiệu?",
      "sau": "(A − B)² = A² − 2AB + B².\nVí dụ: (2x − 1)² = 4x² − 4x + 1."
    },
    {
      "truoc": "Hiệu hai bình phương?",
      "sau": "A² − B² = (A − B)(A + B).\nVí dụ: x² − 16 = (x − 4)(x + 4)."
    },
    {
      "truoc": "Mẹo nhớ?",
      "sau": "Bình phương của tổng/hiệu có 3 hạng tử, số hạng ở giữa là 2AB (hai lần tích).\nĐừng quên số hạng giữa: (a + b)² KHÔNG bằng a² + b²."
    },
    {
      "truoc": "Ứng dụng tính nhanh?",
      "sau": "99² = (100 − 1)² = 10000 − 200 + 1 = 9801.\n51·49 = (50 + 1)(50 − 1) = 50² − 1 = 2499."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "(x + 3)² bằng:",
      "phuongAn": [
        "x² + 9",
        "x² + 3x + 9",
        "x² + 6x + 9",
        "x² + 6x + 6"
      ],
      "dapAn": 2,
      "giaiThich": "x² + 2·x·3 + 3² = x² + 6x + 9."
    },
    {
      "loai": "chon",
      "cauHoi": "(2x − 1)² bằng:",
      "phuongAn": [
        "4x² − 4x + 1",
        "4x² − 1",
        "2x² − 4x + 1",
        "4x² + 4x + 1"
      ],
      "dapAn": 0,
      "giaiThich": "(2x)² − 2·2x·1 + 1² = 4x² − 4x + 1."
    },
    {
      "loai": "chon",
      "cauHoi": "x² − 16 phân tích được thành:",
      "phuongAn": [
        "(x − 4)²",
        "(x − 8)(x + 2)",
        "(x − 4)(x + 4)",
        "(x + 4)²"
      ],
      "dapAn": 2,
      "giaiThich": "x² − 4² = (x − 4)(x + 4)."
    },
    {
      "loai": "chon",
      "cauHoi": "Giá trị của 99² là:",
      "phuongAn": [
        "9801",
        "9901",
        "9999",
        "9601"
      ],
      "dapAn": 0,
      "giaiThich": "99² = (100 − 1)² = 10000 − 200 + 1 = 9801."
    },
    {
      "loai": "chon",
      "cauHoi": "Biểu thức x² + 10x + 25 bằng:",
      "phuongAn": [
        "(x − 5)²",
        "(x + 5)²",
        "(x + 25)²",
        "x² + 5²"
      ],
      "dapAn": 1,
      "giaiThich": "x² + 2·x·5 + 5² = (x + 5)²."
    },
    {
      "loai": "chon",
      "cauHoi": "(a + b)² − (a − b)² bằng:",
      "phuongAn": [
        "2a²+2b²",
        "0",
        "4ab",
        "2ab"
      ],
      "dapAn": 2,
      "giaiThich": "(a² + 2ab + b²) − (a² − 2ab + b²) = 4ab."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về các hằng đẳng thức:",
      "y": [
        {
          "noiDung": "(a + b)² = a² + b².",
          "dung": false
        },
        {
          "noiDung": "(a − b)² = a² − 2ab + b².",
          "dung": true
        },
        {
          "noiDung": "a² − b² = (a − b)(a + b).",
          "dung": true
        },
        {
          "noiDung": "(a − b)² = (b − a)².",
          "dung": true
        }
      ],
      "giaiThich": "(a + b)² = a² + 2ab + b²."
    },
    {
      "loai": "dungsai",
      "cauDan": "Tính nhanh:",
      "y": [
        {
          "noiDung": "101² = 10201.",
          "dung": true
        },
        {
          "noiDung": "49² = 2401.",
          "dung": true
        },
        {
          "noiDung": "98² = 9604.",
          "dung": true
        },
        {
          "noiDung": "51·49 = 2501.",
          "dung": false
        }
      ],
      "giaiThich": "51·49 = 50² − 1 = 2499."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tính nhanh 101². (nhập số)",
      "dapAnChapNhan": [
        "10201"
      ],
      "giaiThich": "(100 + 1)² = 10000 + 200 + 1 = 10201."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tìm số a để x² + 6x + a là bình phương của một tổng. (nhập số)",
      "dapAnChapNhan": [
        "9"
      ],
      "giaiThich": "x² + 2·x·3 + 3² nên a = 9."
    }
  ],
  "tuLuan": [
    {
      "de": "Khai triển: a) (2x + 3y)²; b) (x − 1/2)².",
      "loiGiai": "a) 4x² + 12xy + 9y².\nb) x² − x + 1/4."
    },
    {
      "de": "Chứng minh (n + 3)² − (n − 3)² chia hết cho 12 với mọi số nguyên n.",
      "loiGiai": "(n + 3)² − (n − 3)² = (n² + 6n + 9) − (n² − 6n + 9) = 12n.\n12n chia hết cho 12 với mọi số nguyên n."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b06",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương II. Hằng đẳng thức đáng nhớ và ứng dụng",
  "tenBai": "Bài 7. Lập phương của một tổng, lập phương của một hiệu",
  "youtube": "https://www.youtube.com/watch?v=tltN0TRgiB8",
  "lyThuyet": [
    {
      "truoc": "Lập phương của một tổng?",
      "sau": "(A + B)³ = A³ + 3A²B + 3AB² + B³.\nVí dụ: (x + 1)³ = x³ + 3x² + 3x + 1."
    },
    {
      "truoc": "Lập phương của một hiệu?",
      "sau": "(A − B)³ = A³ − 3A²B + 3AB² − B³.\nVí dụ: (x − 2)³ = x³ − 6x² + 12x − 8."
    },
    {
      "truoc": "Mẹo nhớ dấu?",
      "sau": "Lập phương của tổng: tất cả dấu +.\nLập phương của hiệu: dấu xen kẽ −, +, −."
    },
    {
      "truoc": "Ví dụ có hệ số?",
      "sau": "(2x + 1)³ = 8x³ + 12x² + 6x + 1.\n(3x − 1)³ = 27x³ − 27x² + 9x − 1."
    },
    {
      "truoc": "Ứng dụng tính nhanh?",
      "sau": "11³ = (10 + 1)³ = 1000 + 300 + 30 + 1 = 1331.\n9³ = (10 − 1)³ = 1000 − 300 + 30 − 1 = 729."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "(x + 1)³ bằng:",
      "phuongAn": [
        "x³ + 1",
        "x³ + 3x² + 3x + 1",
        "x³ + 3x + 1",
        "x³ + x² + x + 1"
      ],
      "dapAn": 1,
      "giaiThich": "x³ + 3x²·1 + 3x·1² + 1³."
    },
    {
      "loai": "chon",
      "cauHoi": "(x − 2)³ bằng:",
      "phuongAn": [
        "x³ − 6x² + 12x − 8",
        "x³ − 8",
        "x³ − 6x² + 6x − 8",
        "x³ + 6x² + 12x + 8"
      ],
      "dapAn": 0,
      "giaiThich": "x³ − 3x²·2 + 3x·4 − 8 = x³ − 6x² + 12x − 8."
    },
    {
      "loai": "chon",
      "cauHoi": "(2x + 1)³ bằng:",
      "phuongAn": [
        "8x³ + 1",
        "2x³ + 6x² + 6x + 1",
        "8x³ + 12x² + 6x + 1",
        "8x³ + 6x² + 12x + 1"
      ],
      "dapAn": 2,
      "giaiThich": "(2x)³ + 3(2x)²·1 + 3(2x)·1 + 1 = 8x³ + 12x² + 6x + 1."
    },
    {
      "loai": "chon",
      "cauHoi": "8x³ − 12x² + 6x − 1 bằng:",
      "phuongAn": [
        "(2x + 1)³",
        "(2x − 1)³",
        "(x − 2)³",
        "(8x − 1)³"
      ],
      "dapAn": 1,
      "giaiThich": "Đây là khai triển của (2x − 1)³."
    },
    {
      "loai": "chon",
      "cauHoi": "Khai triển (a − b)³ cho:",
      "phuongAn": [
        "a³ − 3a²b + 3ab² − b³",
        "a³ − b³",
        "a³ + 3a²b + 3ab² − b³",
        "a³ − 3ab + b³"
      ],
      "dapAn": 0,
      "giaiThich": "Công thức lập phương của một hiệu."
    },
    {
      "loai": "chon",
      "cauHoi": "Giá trị của 11³ là:",
      "phuongAn": [
        "1131",
        "1311",
        "1331",
        "1111"
      ],
      "dapAn": 2,
      "giaiThich": "(10 + 1)³ = 1000 + 300 + 30 + 1 = 1331."
    },
    {
      "loai": "dungsai",
      "cauDan": "Xét các phát biểu:",
      "y": [
        {
          "noiDung": "(a + b)³ = a³ + b³.",
          "dung": false
        },
        {
          "noiDung": "(a − b)³ = a³ − 3a²b + 3ab² − b³.",
          "dung": true
        },
        {
          "noiDung": "(x + 2)³ = x³ + 6x² + 12x + 8.",
          "dung": true
        },
        {
          "noiDung": "(x − 1)³ = x³ − 3x² + 3x − 1.",
          "dung": true
        }
      ],
      "giaiThich": "(a + b)³ còn có hai số hạng 3a²b và 3ab²."
    },
    {
      "loai": "dungsai",
      "cauDan": "Tính giá trị:",
      "y": [
        {
          "noiDung": "Với x = 1: (x + 1)³ = 8.",
          "dung": true
        },
        {
          "noiDung": "Với x = 3: (x − 1)³ = 8.",
          "dung": true
        },
        {
          "noiDung": "9³ = (10 − 1)³ = 729.",
          "dung": true
        },
        {
          "noiDung": "(a − b)³ = (b − a)³.",
          "dung": false
        }
      ],
      "giaiThich": "(a − b)³ = −(b − a)³."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tính 11³. (nhập số)",
      "dapAnChapNhan": [
        "1331"
      ],
      "giaiThich": "(10 + 1)³ = 1331."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hệ số của x² trong khai triển (x + 3)³ là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "9"
      ],
      "giaiThich": "3·x²·3 = 9x²."
    }
  ],
  "tuLuan": [
    {
      "de": "Khai triển: a) (x + 4)³; b) (3x − 1)³.",
      "loiGiai": "a) x³ + 12x² + 48x + 64.\nb) 27x³ − 27x² + 9x − 1."
    },
    {
      "de": "Rút gọn A = (x + 1)³ − (x − 1)³ − 6x².",
      "loiGiai": "(x + 1)³ − (x − 1)³ = (x³ + 3x² + 3x + 1) − (x³ − 3x² + 3x − 1) = 6x² + 2.\nA = 6x² + 2 − 6x² = 2."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b07",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương II. Hằng đẳng thức đáng nhớ và ứng dụng",
  "tenBai": "Bài 8. Tổng và hiệu hai lập phương",
  "youtube": "https://www.youtube.com/watch?v=kBu2CoHYz4Q",
  "lyThuyet": [
    {
      "truoc": "Tổng hai lập phương?",
      "sau": "A³ + B³ = (A + B)(A² − AB + B²).\nVí dụ: x³ + 8 = (x + 2)(x² − 2x + 4)."
    },
    {
      "truoc": "Hiệu hai lập phương?",
      "sau": "A³ − B³ = (A − B)(A² + AB + B²).\nVí dụ: x³ − 27 = (x − 3)(x² + 3x + 9)."
    },
    {
      "truoc": "Mẹo nhớ dấu?",
      "sau": "Cái trong ngoặc thứ hai: với TỔNG thì −AB; với HIỆU thì +AB.\nTổng: (A + B)(A² − AB + B²). Hiệu: (A − B)(A² + AB + B²)."
    },
    {
      "truoc": "Ví dụ có hệ số?",
      "sau": "(2x − 1)(4x² + 2x + 1) = 8x³ − 1.\n125 − y³ = (5 − y)(25 + 5y + y²)."
    },
    {
      "truoc": "Lưu ý?",
      "sau": "Đừng nhầm với (A + B)³ hay (A − B)³: đó là hằng đẳng thức khác.\n(x + 1)(x² − x + 1) = x³ + 1."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "x³ + 8 phân tích được thành:",
      "phuongAn": [
        "(x + 2)(x² − 2x + 4)",
        "(x + 2)³",
        "(x + 2)(x² + 2x + 4)",
        "(x − 2)(x² + 2x + 4)"
      ],
      "dapAn": 0,
      "giaiThich": "Dùng A³ + B³ với A = x, B = 2."
    },
    {
      "loai": "chon",
      "cauHoi": "x³ − 27 phân tích được thành:",
      "phuongAn": [
        "(x − 3)³",
        "(x + 3)(x² − 3x + 9)",
        "(x − 3)(x² − 3x + 9)",
        "(x − 3)(x² + 3x + 9)"
      ],
      "dapAn": 3,
      "giaiThich": "Dùng A³ − B³ với A = x, B = 3."
    },
    {
      "loai": "chon",
      "cauHoi": "(x + 1)(x² − x + 1) bằng:",
      "phuongAn": [
        "x³ + 1",
        "x³ − 1",
        "(x + 1)³",
        "x³ + 3x² + 1"
      ],
      "dapAn": 0,
      "giaiThich": "Đây là vế phải của hằng đẳng thức tổng hai lập phương."
    },
    {
      "loai": "chon",
      "cauHoi": "(2x − 1)(4x² + 2x + 1) bằng:",
      "phuongAn": [
        "8x³ + 1",
        "(2x − 1)³",
        "8x³ − 1",
        "6x³ − 1"
      ],
      "dapAn": 2,
      "giaiThich": "A³ − B³ với A = 2x, B = 1."
    },
    {
      "loai": "chon",
      "cauHoi": "Rút gọn (x − 1)(x² + x + 1) ta được:",
      "phuongAn": [
        "x³ − 1",
        "x³ + 1",
        "x³ − x² + 1",
        "(x − 1)³"
      ],
      "dapAn": 0,
      "giaiThich": "Vế phải của hiệu hai lập phương."
    },
    {
      "loai": "chon",
      "cauHoi": "125 − y³ phân tích được thành:",
      "phuongAn": [
        "(5 + y)(25 − 5y + y²)",
        "(5 − y)³",
        "(5 − y)(25 − 5y + y²)",
        "(5 − y)(25 + 5y + y²)"
      ],
      "dapAn": 3,
      "giaiThich": "125 = 5³; dùng A³ − B³."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về hai hằng đẳng thức:",
      "y": [
        {
          "noiDung": "a³ + b³ = (a + b)(a² − ab + b²).",
          "dung": true
        },
        {
          "noiDung": "a³ − b³ = (a − b)(a² − ab + b²).",
          "dung": false
        },
        {
          "noiDung": "x³ + 1 = (x + 1)(x² − x + 1).",
          "dung": true
        },
        {
          "noiDung": "x³ − 8 = (x − 2)(x² + 2x + 4).",
          "dung": true
        }
      ],
      "giaiThich": "Đúng là a³ − b³ = (a − b)(a² + ab + b²)."
    },
    {
      "loai": "dungsai",
      "cauDan": "Xét các đẳng thức:",
      "y": [
        {
          "noiDung": "(x + y)(x² − xy + y²) = x³ + y³.",
          "dung": true
        },
        {
          "noiDung": "(x − y)(x² + xy + y²) = x³ − y³.",
          "dung": true
        },
        {
          "noiDung": "(x + 1)(x² + x + 1) = x³ + 1.",
          "dung": false
        },
        {
          "noiDung": "8x³ + 1 = (2x + 1)(4x² − 2x + 1).",
          "dung": true
        }
      ],
      "giaiThich": "(x + 1)(x² + x + 1) không phải hằng đẳng thức; đúng là (x − 1)(x² + x + 1) = x³ − 1."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tính giá trị của (x + 2)(x² − 2x + 4) tại x = 1. (nhập số)",
      "dapAnChapNhan": [
        "9"
      ],
      "giaiThich": "Biểu thức bằng x³ + 8, tại x = 1 là 9."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Điền số: x³ + 27 = (x + 3)(x² − 3x + ...). (nhập số)",
      "dapAnChapNhan": [
        "9"
      ],
      "giaiThich": "Số hạng cuối là 3² = 9."
    }
  ],
  "tuLuan": [
    {
      "de": "Phân tích thành nhân tử: a) x³ + 64; b) 27x³ − 1.",
      "loiGiai": "a) x³ + 4³ = (x + 4)(x² − 4x + 16).\nb) (3x)³ − 1³ = (3x − 1)(9x² + 3x + 1)."
    },
    {
      "de": "Rút gọn (x + 2)(x² − 2x + 4) − (x − 2)(x² + 2x + 4).",
      "loiGiai": "Biểu thức = (x³ + 8) − (x³ − 8) = 16."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b08",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương II. Hằng đẳng thức đáng nhớ và ứng dụng",
  "tenBai": "Bài 9. Phân tích đa thức thành nhân tử",
  "youtube": "https://www.youtube.com/watch?v=UuA9GzhWmo4",
  "lyThuyet": [
    {
      "truoc": "Phân tích đa thức thành nhân tử là gì?",
      "sau": "Là biến đổi đa thức thành tích của những đa thức."
    },
    {
      "truoc": "Phương pháp đặt nhân tử chung?",
      "sau": "Tìm nhân tử chung của các hạng tử rồi đặt ra ngoài ngoặc.\nVí dụ: 3x² − 6x = 3x(x − 2)."
    },
    {
      "truoc": "Phương pháp dùng hằng đẳng thức?",
      "sau": "Nhận ra dạng A² − B², (A ± B)², A³ ± B³ rồi áp dụng.\nVí dụ: x² + 4x + 4 = (x + 2)²."
    },
    {
      "truoc": "Phương pháp nhóm hạng tử?",
      "sau": "Nhóm các hạng tử có nhân tử chung rồi đặt nhân tử chung.\nVí dụ: xy + x + y + 1 = x(y + 1) + (y + 1) = (x + 1)(y + 1)."
    },
    {
      "truoc": "Mẹo khi phân tích?",
      "sau": "Luôn thử đặt nhân tử chung trước, rồi mới nghĩ tới hằng đẳng thức hoặc nhóm.\nVí dụ: x³ − x = x(x² − 1) = x(x − 1)(x + 1)."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "3x² − 6x phân tích thành:",
      "phuongAn": [
        "3x(x − 2)",
        "3(x² − 2x²)",
        "x(3x − 6)x",
        "3x(x + 2)"
      ],
      "dapAn": 0,
      "giaiThich": "Nhân tử chung là 3x."
    },
    {
      "loai": "chon",
      "cauHoi": "x² − 9 phân tích thành:",
      "phuongAn": [
        "(x − 3)²",
        "(x − 3)(x + 3)",
        "(x + 3)²",
        "(x − 9)(x + 1)"
      ],
      "dapAn": 1,
      "giaiThich": "Hiệu hai bình phương."
    },
    {
      "loai": "chon",
      "cauHoi": "x² + 4x + 4 phân tích thành:",
      "phuongAn": [
        "(x + 4)²",
        "(x + 2)²",
        "(x − 2)²",
        "x(x + 4) + 4"
      ],
      "dapAn": 1,
      "giaiThich": "x² + 2·x·2 + 2² = (x + 2)²."
    },
    {
      "loai": "chon",
      "cauHoi": "xy + x + y + 1 phân tích thành:",
      "phuongAn": [
        "(x + y)(x + 1)",
        "(x + 1)(y + 1)",
        "(x − 1)(y − 1)",
        "xy(1 + 1)"
      ],
      "dapAn": 1,
      "giaiThich": "Nhóm: x(y + 1) + (y + 1) = (x + 1)(y + 1)."
    },
    {
      "loai": "chon",
      "cauHoi": "2x(x − 1) + 3(x − 1) bằng:",
      "phuongAn": [
        "(x − 1)(2x + 3)",
        "(x − 1)(2x − 3)",
        "5x(x − 1)",
        "(2x + 3)x"
      ],
      "dapAn": 0,
      "giaiThich": "Đặt nhân tử chung (x − 1)."
    },
    {
      "loai": "chon",
      "cauHoi": "x³ − x phân tích thành:",
      "phuongAn": [
        "x(x − 1)²",
        "x(x − 1)(x + 1)",
        "(x − 1)(x² + x + 1)",
        "x²(x − 1)"
      ],
      "dapAn": 1,
      "giaiThich": "x(x² − 1) = x(x − 1)(x + 1)."
    },
    {
      "loai": "dungsai",
      "cauDan": "Xét các phân tích:",
      "y": [
        {
          "noiDung": "x² − 4x + 4 = (x − 2)².",
          "dung": true
        },
        {
          "noiDung": "x² + 9 = (x + 3)(x − 3).",
          "dung": false
        },
        {
          "noiDung": "x³ − 1 = (x − 1)(x² + x + 1).",
          "dung": true
        },
        {
          "noiDung": "2x² − 2 = 2(x − 1)(x + 1).",
          "dung": true
        }
      ],
      "giaiThich": "(x + 3)(x − 3) = x² − 9, không phải x² + 9."
    },
    {
      "loai": "dungsai",
      "cauDan": "Xét thêm các phân tích sau:",
      "y": [
        {
          "noiDung": "xy − 2x + y − 2 = (x + 1)(y − 2).",
          "dung": true
        },
        {
          "noiDung": "x² − 2x = x(x − 2).",
          "dung": true
        },
        {
          "noiDung": "x² − y² − 2x + 2y = (x − y)(x + y − 2).",
          "dung": true
        },
        {
          "noiDung": "x² + 2x + 1 = (x + 2)².",
          "dung": false
        }
      ],
      "giaiThich": "x² + 2x + 1 = (x + 1)²."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tìm x biết x² − 5x = 0. Nhập hai giá trị cách nhau dấu phẩy, nhỏ trước (ví dụ 1,2).",
      "dapAnChapNhan": [
        "0,5",
        "0, 5",
        "0;5",
        "0 và 5",
        "0 hoặc 5"
      ],
      "giaiThich": "x(x − 5) = 0 nên x = 0 hoặc x = 5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Giá trị của x² − 6x + 9 tại x = 5 là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "x² − 6x + 9 = (x − 3)²; tại x = 5 là 2² = 4."
    }
  ],
  "tuLuan": [
    {
      "de": "Phân tích thành nhân tử: a) 5x²y − 10xy²; b) x² − 6x + 9 − y².",
      "loiGiai": "a) 5xy(x − 2y).\nb) (x − 3)² − y² = (x − 3 − y)(x − 3 + y)."
    },
    {
      "de": "Tìm x biết (x − 2)(x + 3) − (x − 2) = 0.",
      "loiGiai": "Đặt (x − 2): (x − 2)(x + 3 − 1) = (x − 2)(x + 2) = 0.\nVậy x = 2 hoặc x = −2."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b09",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương III. Tứ giác",
  "tenBai": "Bài 10. Tứ giác",
  "youtube": "https://www.youtube.com/watch?v=ouGQUeExsb0",
  "lyThuyet": [
    {
      "truoc": "Tứ giác ABCD là gì?",
      "sau": "Hình gồm bốn đoạn thẳng AB, BC, CD, DA khép kín, trong đó bất kì hai đoạn nào cũng không cùng nằm trên một đường thẳng và không cắt nhau (trừ ở đầu mút)."
    },
    {
      "truoc": "Các yếu tố của tứ giác?",
      "sau": "• Bốn đỉnh A, B, C, D; bốn cạnh AB, BC, CD, DA.\n• Hai đường chéo AC và BD.\n• Hai đỉnh kề nhau: cùng thuộc một cạnh. Hai đỉnh đối nhau: A và C, B và D."
    },
    {
      "truoc": "Tứ giác lồi là gì?",
      "sau": "Là tứ giác luôn nằm về một phía của đường thẳng chứa bất kì cạnh nào của nó."
    },
    {
      "truoc": "Tổng các góc của tứ giác?",
      "sau": "Tổng bốn góc của một tứ giác bằng 360°.\nVì có thể chia tứ giác thành hai tam giác bởi một đường chéo: 2·180° = 360°."
    },
    {
      "truoc": "Ví dụ tính góc?",
      "sau": "Tứ giác có ba góc 80°, 100°, 90° thì góc thứ tư là 360° − (80° + 100° + 90°) = 90°."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Tổng bốn góc của một tứ giác bằng:",
      "phuongAn": [
        "180°",
        "270°",
        "360°",
        "720°"
      ],
      "dapAn": 2,
      "giaiThich": "Tổng các góc của tứ giác là 360°."
    },
    {
      "loai": "chon",
      "cauHoi": "Tứ giác có ba góc 80°, 100°, 90°. Góc còn lại là:",
      "phuongAn": [
        "80°",
        "90°",
        "100°",
        "110°"
      ],
      "dapAn": 1,
      "giaiThich": "360° − 270° = 90°."
    },
    {
      "loai": "chon",
      "cauHoi": "Tứ giác ABCD có mấy đường chéo?",
      "phuongAn": [
        "1",
        "2",
        "3",
        "4"
      ],
      "dapAn": 1,
      "giaiThich": "AC và BD."
    },
    {
      "loai": "chon",
      "cauHoi": "Hai đỉnh đối nhau của tứ giác ABCD là:",
      "phuongAn": [
        "A và B",
        "B và C",
        "A và C",
        "C và D"
      ],
      "dapAn": 2,
      "giaiThich": "A và C (và cả B và D)."
    },
    {
      "loai": "chon",
      "cauHoi": "Tứ giác ABCD có ∠A = ∠B = 70°, ∠C = 100°. Góc ∠D bằng:",
      "phuongAn": [
        "100°",
        "110°",
        "120°",
        "130°"
      ],
      "dapAn": 2,
      "giaiThich": "360° − (70° + 70° + 100°) = 120°."
    },
    {
      "loai": "chon",
      "cauHoi": "Tứ giác lồi là tứ giác:",
      "phuongAn": [
        "luôn nằm một phía của đường thẳng chứa mỗi cạnh",
        "có hai đường chéo bằng nhau",
        "có bốn góc nhọn",
        "có bốn cạnh bằng nhau"
      ],
      "dapAn": 0,
      "giaiThich": "Đó là định nghĩa tứ giác lồi."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về tứ giác:",
      "y": [
        {
          "noiDung": "Tổng bốn góc của tứ giác bằng 360°.",
          "dung": true
        },
        {
          "noiDung": "Tứ giác có thể có ba đỉnh thẳng hàng.",
          "dung": false
        },
        {
          "noiDung": "Mỗi tứ giác có hai đường chéo.",
          "dung": true
        },
        {
          "noiDung": "Tứ giác có ∠A = ∠B = 90° thì ∠C + ∠D = 180°.",
          "dung": true
        }
      ],
      "giaiThich": "Theo định nghĩa, tứ giác không có ba đỉnh thẳng hàng."
    },
    {
      "loai": "dungsai",
      "cauDan": "Cho tứ giác ABCD có ∠A = 60°, ∠B = 90°, ∠C = 110°. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "∠D = 100°.",
          "dung": true
        },
        {
          "noiDung": "Tứ giác này có hai góc tù.",
          "dung": true
        },
        {
          "noiDung": "Tứ giác này có một góc vuông.",
          "dung": true
        },
        {
          "noiDung": "∠A + ∠C = 180°.",
          "dung": false
        }
      ],
      "giaiThich": "∠D = 360° − 260° = 100°; ∠A + ∠C = 170°."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tứ giác ABCD có ∠A = 75°, ∠B = 105°, ∠C = 90°. Số đo ∠D là bao nhiêu độ? (nhập số)",
      "dapAnChapNhan": [
        "90"
      ],
      "giaiThich": "360° − 270° = 90°."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Một tứ giác có số đo các góc tỉ lệ 1 : 2 : 3 : 4. Góc lớn nhất bằng bao nhiêu độ? (nhập số)",
      "dapAnChapNhan": [
        "144"
      ],
      "giaiThich": "Tổng 10 phần = 360° nên 1 phần = 36°; góc lớn nhất 4·36° = 144°."
    }
  ],
  "tuLuan": [
    {
      "de": "Tứ giác ABCD có ∠A = 80°, ∠B = 100°, ∠C : ∠D = 2 : 3. Tính ∠C, ∠D.",
      "loiGiai": "∠C + ∠D = 360° − 180° = 180°.\n∠C = 180°·2/5 = 72°; ∠D = 180°·3/5 = 108°."
    },
    {
      "de": "Chứng minh trong một tứ giác lồi luôn có ít nhất một góc không nhọn.",
      "loiGiai": "Giả sử cả bốn góc đều nhọn thì tổng < 4·90° = 360°, mâu thuẫn với tổng bốn góc bằng 360°. Vậy có ít nhất một góc không nhọn."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b10",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương III. Tứ giác",
  "tenBai": "Bài 11. Hình thang cân",
  "youtube": "https://www.youtube.com/watch?v=zN-xw_-Ihi0",
  "lyThuyet": [
    {
      "truoc": "Hình thang và hình thang cân?",
      "sau": "Hình thang: tứ giác có hai cạnh đối song song (hai đáy).\nHình thang cân: hình thang có hai góc kề một đáy bằng nhau."
    },
    {
      "truoc": "Tính chất của hình thang cân?",
      "sau": "• Hai cạnh bên bằng nhau.\n• Hai đường chéo bằng nhau."
    },
    {
      "truoc": "Dấu hiệu nhận biết?",
      "sau": "• Hình thang có hai góc kề một đáy bằng nhau.\n• Hình thang có hai đường chéo bằng nhau."
    },
    {
      "truoc": "Về các góc?",
      "sau": "Trong hình thang cân ABCD (AB // CD): ∠A = ∠B, ∠C = ∠D và ∠A + ∠D = 180°."
    },
    {
      "truoc": "Ví dụ?",
      "sau": "Hình thang cân có một góc ở đáy nhỏ 110° thì góc ở đáy lớn kề cạnh bên đó là 180° − 110° = 70°."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Hình thang cân là hình thang có:",
      "phuongAn": [
        "hai góc kề một đáy bằng nhau",
        "hai cạnh đáy bằng nhau",
        "bốn cạnh bằng nhau",
        "bốn góc vuông"
      ],
      "dapAn": 0,
      "giaiThich": "Đó là định nghĩa."
    },
    {
      "loai": "chon",
      "cauHoi": "Trong hình thang cân, hai đường chéo:",
      "phuongAn": [
        "vuông góc",
        "bằng nhau",
        "song song",
        "bằng nửa đáy"
      ],
      "dapAn": 1,
      "giaiThich": "Hai đường chéo của hình thang cân bằng nhau."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình thang cân ABCD (AB // CD) có ∠C = 70°. Góc ∠A bằng:",
      "phuongAn": [
        "70°",
        "90°",
        "110°",
        "120°"
      ],
      "dapAn": 2,
      "giaiThich": "∠D = ∠C = 70°; ∠A + ∠D = 180° nên ∠A = 110°."
    },
    {
      "loai": "chon",
      "cauHoi": "Dấu hiệu nhận biết hình thang cân là:",
      "phuongAn": [
        "hình thang có hai đường chéo bằng nhau",
        "hình thang có một góc vuông",
        "hình thang có hai cạnh bên song song",
        "tứ giác có hai cạnh bằng nhau"
      ],
      "dapAn": 0,
      "giaiThich": "Hình thang có hai đường chéo bằng nhau là hình thang cân."
    },
    {
      "loai": "chon",
      "cauHoi": "Hai cạnh bên của hình thang cân thì:",
      "phuongAn": [
        "song song",
        "vuông góc",
        "bằng nhau",
        "bằng hai đáy"
      ],
      "dapAn": 2,
      "giaiThich": "Tính chất của hình thang cân."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình thang ABCD (AB // CD) có ∠A = ∠B. Khi đó ABCD là:",
      "phuongAn": [
        "hình bình hành",
        "hình thang cân",
        "hình chữ nhật",
        "hình thoi"
      ],
      "dapAn": 1,
      "giaiThich": "Hình thang có hai góc kề một đáy bằng nhau."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về hình thang cân:",
      "y": [
        {
          "noiDung": "Hai cạnh bên bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Hai đường chéo bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Hai góc kề một đáy bù nhau.",
          "dung": false
        },
        {
          "noiDung": "Hình thang có hai góc kề một đáy bằng nhau là hình thang cân.",
          "dung": true
        }
      ],
      "giaiThich": "Hai góc kề một đáy BẰNG nhau; hai góc kề một cạnh bên mới bù nhau."
    },
    {
      "loai": "dungsai",
      "cauDan": "Hình thang cân ABCD (AB // CD) có ∠A = 100°. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "∠B = 100°.",
          "dung": true
        },
        {
          "noiDung": "∠D = 80°.",
          "dung": true
        },
        {
          "noiDung": "∠C = 100°.",
          "dung": false
        },
        {
          "noiDung": "∠A + ∠D = 180°.",
          "dung": true
        }
      ],
      "giaiThich": "∠C = ∠D = 80°."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình thang cân MNPQ (MN // PQ) có ∠M = 120°. Số đo ∠P là bao nhiêu độ? (nhập số)",
      "dapAnChapNhan": [
        "60"
      ],
      "giaiThich": "∠Q = 180° − 120° = 60°; ∠P = ∠Q = 60°."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình thang cân có một đường chéo dài 8 cm. Đường chéo còn lại dài bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "8"
      ],
      "giaiThich": "Hai đường chéo của hình thang cân bằng nhau."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho hình thang cân ABCD (AB // CD). Chứng minh AC = BD.",
      "loiGiai": "Xét ΔADC và ΔBCD: AD = BC (hai cạnh bên), ∠ADC = ∠BCD (hai góc kề đáy CD), DC chung.\nSuy ra ΔADC = ΔBCD (c.g.c) nên AC = BD."
    },
    {
      "de": "Hình thang cân ABCD (AB // CD) có ∠A = 3∠D. Tính các góc.",
      "loiGiai": "∠A + ∠D = 180° và ∠A = 3∠D nên 4∠D = 180°, ∠D = 45°.\n∠A = 135°, ∠B = ∠A = 135°, ∠C = ∠D = 45°."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b11",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương III. Tứ giác",
  "tenBai": "Bài 12. Hình bình hành",
  "youtube": "https://www.youtube.com/watch?v=T4xgjV2io7g",
  "lyThuyet": [
    {
      "truoc": "Hình bình hành là gì?",
      "sau": "Là tứ giác có các cạnh đối song song."
    },
    {
      "truoc": "Tính chất?",
      "sau": "• Các cạnh đối bằng nhau.\n• Các góc đối bằng nhau.\n• Hai đường chéo cắt nhau tại trung điểm của mỗi đường."
    },
    {
      "truoc": "Dấu hiệu nhận biết (1)?",
      "sau": "• Tứ giác có các cạnh đối song song.\n• Tứ giác có các cạnh đối bằng nhau.\n• Tứ giác có hai cạnh đối song song và bằng nhau."
    },
    {
      "truoc": "Dấu hiệu nhận biết (2)?",
      "sau": "• Tứ giác có các góc đối bằng nhau.\n• Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường."
    },
    {
      "truoc": "Lưu ý?",
      "sau": "Hình thang có hai cạnh bên song song là hình bình hành.\nHai cạnh đối song song mà hai cạnh kia chỉ bằng nhau thì CHƯA chắc là hình bình hành (có thể là hình thang cân)."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Trong hình bình hành, hai đường chéo:",
      "phuongAn": [
        "bằng nhau",
        "vuông góc",
        "cắt nhau tại trung điểm mỗi đường",
        "song song"
      ],
      "dapAn": 2,
      "giaiThich": "Tính chất của hình bình hành."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình bình hành ABCD có ∠A = 70°. Khi đó ∠B bằng:",
      "phuongAn": [
        "70°",
        "110°",
        "90°",
        "120°"
      ],
      "dapAn": 1,
      "giaiThich": "∠A + ∠B = 180° nên ∠B = 110°."
    },
    {
      "loai": "chon",
      "cauHoi": "Dấu hiệu nhận biết hình bình hành là:",
      "phuongAn": [
        "tứ giác có hai cạnh đối song song và bằng nhau",
        "tứ giác có hai đường chéo bằng nhau",
        "tứ giác có một góc vuông",
        "tứ giác có hai cạnh bằng nhau"
      ],
      "dapAn": 0,
      "giaiThich": "Hai cạnh đối song song và bằng nhau."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình bình hành ABCD có AB = 6 cm, BC = 4 cm. Chu vi là:",
      "phuongAn": [
        "10 cm",
        "20 cm",
        "24 cm",
        "48 cm"
      ],
      "dapAn": 1,
      "giaiThich": "2·(6 + 4) = 20 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Trong hình bình hành, các góc đối:",
      "phuongAn": [
        "bù nhau",
        "phụ nhau",
        "bằng nhau",
        "bằng 90°"
      ],
      "dapAn": 2,
      "giaiThich": "Các góc đối bằng nhau."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình thang có hai cạnh bên song song là:",
      "phuongAn": [
        "hình bình hành",
        "hình thang cân",
        "hình thoi",
        "hình chữ nhật"
      ],
      "dapAn": 0,
      "giaiThich": "Khi đó cả hai cặp cạnh đối đều song song."
    },
    {
      "loai": "dungsai",
      "cauDan": "Trong hình bình hành:",
      "y": [
        {
          "noiDung": "Các cạnh đối bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Các góc đối bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Hai đường chéo bằng nhau.",
          "dung": false
        },
        {
          "noiDung": "Hai đường chéo cắt nhau tại trung điểm mỗi đường.",
          "dung": true
        }
      ],
      "giaiThich": "Hai đường chéo của hình bình hành nói chung không bằng nhau."
    },
    {
      "loai": "dungsai",
      "cauDan": "Tứ giác ABCD là hình bình hành nếu:",
      "y": [
        {
          "noiDung": "AB // CD và AB = CD.",
          "dung": true
        },
        {
          "noiDung": "AB = CD và AD = BC.",
          "dung": true
        },
        {
          "noiDung": "AB // CD và AD = BC.",
          "dung": false
        },
        {
          "noiDung": "∠A = ∠C và ∠B = ∠D.",
          "dung": true
        }
      ],
      "giaiThich": "AB // CD và AD = BC có thể là hình thang cân."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình bình hành có hai cạnh kề dài 7 cm và 5 cm. Chu vi là bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "24"
      ],
      "giaiThich": "2·(7 + 5) = 24."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình bình hành ABCD có ∠B = 125°. Số đo ∠A là bao nhiêu độ? (nhập số)",
      "dapAnChapNhan": [
        "55"
      ],
      "giaiThich": "∠A = 180° − 125° = 55°."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho hình bình hành ABCD, O là giao điểm hai đường chéo, M và N là trung điểm của OA và OC. Chứng minh BMDN là hình bình hành.",
      "loiGiai": "Hai đường chéo cắt nhau tại trung điểm: OA = OC, OB = OD.\nM, N là trung điểm OA, OC nên OM = OA/2 = OC/2 = ON.\nTứ giác BMDN có hai đường chéo BD và MN cắt nhau tại O là trung điểm mỗi đường nên là hình bình hành."
    },
    {
      "de": "Tứ giác ABCD có AB // CD, AB = CD, ∠A = 70°. Tính ∠B, ∠C, ∠D.",
      "loiGiai": "ABCD là hình bình hành (hai cạnh đối song song và bằng nhau).\n∠C = ∠A = 70°; ∠B = ∠D = 180° − 70° = 110°."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b12",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương III. Tứ giác",
  "tenBai": "Bài 13. Hình chữ nhật",
  "youtube": "https://www.youtube.com/watch?v=T5XTbRBtHfc",
  "lyThuyet": [
    {
      "truoc": "Hình chữ nhật là gì?",
      "sau": "Là tứ giác có bốn góc vuông.\nHình chữ nhật cũng là hình bình hành và là hình thang cân."
    },
    {
      "truoc": "Tính chất?",
      "sau": "Hai đường chéo của hình chữ nhật bằng nhau và cắt nhau tại trung điểm của mỗi đường."
    },
    {
      "truoc": "Dấu hiệu nhận biết?",
      "sau": "• Tứ giác có ba góc vuông.\n• Hình thang cân có một góc vuông.\n• Hình bình hành có một góc vuông.\n• Hình bình hành có hai đường chéo bằng nhau."
    },
    {
      "truoc": "Áp dụng vào tam giác vuông?",
      "sau": "Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền."
    },
    {
      "truoc": "Chiều ngược lại?",
      "sau": "Nếu một tam giác có đường trung tuyến ứng với một cạnh bằng nửa cạnh ấy thì tam giác đó vuông."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Hình chữ nhật là tứ giác có:",
      "phuongAn": [
        "bốn cạnh bằng nhau",
        "bốn góc vuông",
        "hai đường chéo vuông góc",
        "hai cạnh bằng nhau"
      ],
      "dapAn": 1,
      "giaiThich": "Đó là định nghĩa."
    },
    {
      "loai": "chon",
      "cauHoi": "Hai đường chéo của hình chữ nhật:",
      "phuongAn": [
        "vuông góc",
        "bằng nhau và cắt nhau tại trung điểm mỗi đường",
        "song song",
        "không cắt nhau"
      ],
      "dapAn": 1,
      "giaiThich": "Tính chất của hình chữ nhật."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chữ nhật có chiều dài 8 cm, chiều rộng 5 cm. Chu vi là:",
      "phuongAn": [
        "13 cm",
        "26 cm",
        "40 cm",
        "52 cm"
      ],
      "dapAn": 1,
      "giaiThich": "2·(8 + 5) = 26 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình bình hành có một góc vuông là:",
      "phuongAn": [
        "hình thoi",
        "hình chữ nhật",
        "hình thang",
        "tứ giác bất kì"
      ],
      "dapAn": 1,
      "giaiThich": "Dấu hiệu nhận biết hình chữ nhật."
    },
    {
      "loai": "chon",
      "cauHoi": "Tam giác ABC vuông tại A, trung tuyến AM, BC = 10 cm. AM bằng:",
      "phuongAn": [
        "5 cm",
        "10 cm",
        "20 cm",
        "2,5 cm"
      ],
      "dapAn": 0,
      "giaiThich": "Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền."
    },
    {
      "loai": "chon",
      "cauHoi": "Tứ giác có ba góc vuông là:",
      "phuongAn": [
        "hình thang",
        "hình chữ nhật",
        "hình thoi",
        "hình bình hành bất kì"
      ],
      "dapAn": 1,
      "giaiThich": "Góc thứ tư cũng vuông nên là hình chữ nhật."
    },
    {
      "loai": "dungsai",
      "cauDan": "Hình chữ nhật:",
      "y": [
        {
          "noiDung": "Là hình bình hành.",
          "dung": true
        },
        {
          "noiDung": "Hai đường chéo bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Hai đường chéo luôn vuông góc với nhau.",
          "dung": false
        },
        {
          "noiDung": "Có bốn góc vuông.",
          "dung": true
        }
      ],
      "giaiThich": "Hai đường chéo của hình chữ nhật chỉ vuông góc khi nó là hình vuông."
    },
    {
      "loai": "dungsai",
      "cauDan": "Dấu hiệu nhận biết hình chữ nhật:",
      "y": [
        {
          "noiDung": "Tứ giác có ba góc vuông.",
          "dung": true
        },
        {
          "noiDung": "Hình bình hành có hai đường chéo bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Hình thang có một góc vuông.",
          "dung": false
        },
        {
          "noiDung": "Hình bình hành có một góc vuông.",
          "dung": true
        }
      ],
      "giaiThich": "Hình thang có một góc vuông chưa chắc là hình chữ nhật."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tam giác ABC vuông tại A, trung tuyến AM, BC = 12 cm. AM bằng bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "6"
      ],
      "giaiThich": "AM = BC/2 = 6."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình chữ nhật có chiều dài 9 cm, chiều rộng 4 cm. Chu vi bằng bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "26"
      ],
      "giaiThich": "2·(9 + 4) = 26."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho hình bình hành ABCD có ∠A = 90°. Chứng minh ABCD là hình chữ nhật.",
      "loiGiai": "Hình bình hành có các góc đối bằng nhau nên ∠C = ∠A = 90°.\n∠A + ∠B = 180° nên ∠B = 90°; ∠D = ∠B = 90°.\nTứ giác có bốn góc vuông là hình chữ nhật."
    },
    {
      "de": "Tam giác ABC có trung tuyến AM = BC/2. Chứng minh ∠BAC = 90°.",
      "loiGiai": "M là trung điểm BC nên MB = MC = BC/2 = AM.\nΔMAB cân tại M nên ∠B = ∠MAB; ΔMAC cân tại M nên ∠C = ∠MAC.\nSuy ra ∠BAC = ∠B + ∠C. Mà ∠A + ∠B + ∠C = 180° nên 2∠A = 180°, ∠A = 90°."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b13",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương III. Tứ giác",
  "tenBai": "Bài 14. Hình thoi và hình vuông",
  "youtube": "https://www.youtube.com/watch?v=dEB750kK-7A",
  "lyThuyet": [
    {
      "truoc": "Hình thoi là gì? Tính chất?",
      "sau": "Hình thoi là tứ giác có bốn cạnh bằng nhau; nó là hình bình hành.\nHai đường chéo vuông góc với nhau và là các đường phân giác của các góc của hình thoi."
    },
    {
      "truoc": "Dấu hiệu nhận biết hình thoi?",
      "sau": "• Tứ giác có bốn cạnh bằng nhau.\n• Hình bình hành có hai cạnh kề bằng nhau.\n• Hình bình hành có hai đường chéo vuông góc.\n• Hình bình hành có một đường chéo là phân giác của một góc."
    },
    {
      "truoc": "Hình vuông là gì?",
      "sau": "Là tứ giác có bốn góc vuông và bốn cạnh bằng nhau.\nHình vuông vừa là hình chữ nhật, vừa là hình thoi."
    },
    {
      "truoc": "Tính chất hình vuông?",
      "sau": "Hai đường chéo bằng nhau, vuông góc với nhau, cắt nhau tại trung điểm mỗi đường và là phân giác của các góc."
    },
    {
      "truoc": "Dấu hiệu nhận biết hình vuông?",
      "sau": "• Hình chữ nhật có hai cạnh kề bằng nhau.\n• Hình chữ nhật có hai đường chéo vuông góc.\n• Hình thoi có một góc vuông.\n• Hình thoi có hai đường chéo bằng nhau."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Hình thoi là tứ giác có:",
      "phuongAn": [
        "bốn cạnh bằng nhau",
        "bốn góc vuông",
        "hai cạnh song song",
        "hai đường chéo bằng nhau"
      ],
      "dapAn": 0,
      "giaiThich": "Đó là định nghĩa."
    },
    {
      "loai": "chon",
      "cauHoi": "Hai đường chéo của hình thoi:",
      "phuongAn": [
        "bằng nhau",
        "vuông góc với nhau",
        "song song",
        "trùng nhau"
      ],
      "dapAn": 1,
      "giaiThich": "Tính chất của hình thoi."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình thoi có cạnh 5 cm. Chu vi là:",
      "phuongAn": [
        "10 cm",
        "20 cm",
        "25 cm",
        "15 cm"
      ],
      "dapAn": 1,
      "giaiThich": "4·5 = 20 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình vuông là tứ giác có:",
      "phuongAn": [
        "bốn cạnh bằng nhau",
        "bốn góc vuông",
        "bốn góc vuông và bốn cạnh bằng nhau",
        "hai đường chéo bằng nhau"
      ],
      "dapAn": 2,
      "giaiThich": "Phải có đủ cả hai điều kiện."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chữ nhật có hai đường chéo vuông góc là:",
      "phuongAn": [
        "hình thoi",
        "hình vuông",
        "hình thang cân",
        "hình bình hành bất kì"
      ],
      "dapAn": 1,
      "giaiThich": "Dấu hiệu nhận biết hình vuông."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình bình hành có hai cạnh kề bằng nhau là:",
      "phuongAn": [
        "hình chữ nhật",
        "hình thoi",
        "hình vuông",
        "hình thang"
      ],
      "dapAn": 1,
      "giaiThich": "Dấu hiệu nhận biết hình thoi."
    },
    {
      "loai": "dungsai",
      "cauDan": "Hình thoi:",
      "y": [
        {
          "noiDung": "Là hình bình hành.",
          "dung": true
        },
        {
          "noiDung": "Hai đường chéo bằng nhau.",
          "dung": false
        },
        {
          "noiDung": "Hai đường chéo vuông góc.",
          "dung": true
        },
        {
          "noiDung": "Mỗi đường chéo là phân giác của các góc ở đỉnh nó đi qua.",
          "dung": true
        }
      ],
      "giaiThich": "Hai đường chéo của hình thoi nói chung không bằng nhau."
    },
    {
      "loai": "dungsai",
      "cauDan": "Hình vuông:",
      "y": [
        {
          "noiDung": "Là hình chữ nhật.",
          "dung": true
        },
        {
          "noiDung": "Là hình thoi.",
          "dung": true
        },
        {
          "noiDung": "Hai đường chéo không bằng nhau.",
          "dung": false
        },
        {
          "noiDung": "Hai đường chéo vuông góc và bằng nhau.",
          "dung": true
        }
      ],
      "giaiThich": "Hai đường chéo của hình vuông bằng nhau."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình thoi có chu vi 36 cm. Cạnh dài bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "9"
      ],
      "giaiThich": "36 : 4 = 9."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình vuông có cạnh 6 cm. Diện tích là bao nhiêu cm²? (nhập số)",
      "dapAnChapNhan": [
        "36"
      ],
      "giaiThich": "6·6 = 36."
    }
  ],
  "tuLuan": [
    {
      "de": "Chứng minh hình bình hành có hai đường chéo vuông góc là hình thoi.",
      "loiGiai": "Gọi O là giao điểm hai đường chéo AC, BD của hình bình hành ABCD: OA = OC và AC ⊥ BD.\nBD là đường trung trực của AC nên BA = BC.\nHình bình hành có hai cạnh kề bằng nhau là hình thoi."
    },
    {
      "de": "Cho hình chữ nhật ABCD có AB = AD. Chứng minh ABCD là hình vuông.",
      "loiGiai": "Hình chữ nhật có AB = CD, AD = BC (cạnh đối bằng nhau). Với AB = AD suy ra bốn cạnh bằng nhau.\nHình chữ nhật có hai cạnh kề bằng nhau (và bốn góc vuông) nên là hình vuông."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b19",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Hình học: Định lí Pythagore và hình chóp đều (theo đề cương trường)",
  "tenBai": "Định lí Pythagore",
  "youtube": "https://www.youtube.com/watch?v=FzEG52BEK8c",
  "lyThuyet": [
    {
      "truoc": "Định lí Pythagore là gì?",
      "sau": "Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.\nTam giác ABC vuông tại A thì BC² = AB² + AC²."
    },
    {
      "truoc": "Cạnh huyền là cạnh nào?",
      "sau": "Là cạnh đối diện góc vuông, và là cạnh dài nhất của tam giác vuông.\nHai cạnh còn lại gọi là hai cạnh góc vuông."
    },
    {
      "truoc": "Định lí Pythagore đảo?",
      "sau": "Nếu một tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh kia thì tam giác đó vuông, góc vuông đối diện cạnh lớn nhất.\nVí dụ: 6, 8, 10 có 6² + 8² = 36 + 64 = 100 = 10² nên là tam giác vuông."
    },
    {
      "truoc": "Các bộ ba số hay gặp?",
      "sau": "(3; 4; 5), (5; 12; 13), (8; 15; 17), (7; 24; 25) và các bộ gấp lên như (6; 8; 10).\nNhớ chúng giúp tính nhanh."
    },
    {
      "truoc": "Cách dùng để tính cạnh?",
      "sau": "• Biết hai cạnh góc vuông a, b: cạnh huyền c = √(a² + b²).\n• Biết cạnh huyền c và một cạnh góc vuông a: cạnh còn lại b = √(c² − a²).\nVí dụ: cạnh huyền 13, một cạnh góc vuông 5 thì cạnh kia = √(169 − 25) = 12."
    },
    {
      "truoc": "Ứng dụng thực tế?",
      "sau": "• Đường chéo hình chữ nhật a × b: d = √(a² + b²).\n• Chiếc thang dựa tường: thang là cạnh huyền, chân thang cách tường và độ cao chạm tường là hai cạnh góc vuông."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Tam giác ABC vuông tại A có AB = 3, AC = 4. Độ dài BC là:",
      "phuongAn": [
        "5",
        "6",
        "7",
        "√7"
      ],
      "dapAn": 0,
      "giaiThich": "BC² = 9 + 16 = 25 nên BC = 5."
    },
    {
      "loai": "chon",
      "cauHoi": "Tam giác vuông có cạnh huyền 13, một cạnh góc vuông 5. Cạnh góc vuông còn lại là:",
      "phuongAn": [
        "8",
        "10",
        "12",
        "14"
      ],
      "dapAn": 2,
      "giaiThich": "b² = 169 − 25 = 144 nên b = 12."
    },
    {
      "loai": "chon",
      "cauHoi": "Bộ ba số nào là độ dài ba cạnh của một tam giác vuông?",
      "phuongAn": [
        "4; 5; 6",
        "6; 7; 8",
        "5; 12; 13",
        "7; 8; 9"
      ],
      "dapAn": 2,
      "giaiThich": "5² + 12² = 25 + 144 = 169 = 13²."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chữ nhật có hai cạnh 6 và 8. Đường chéo dài:",
      "phuongAn": [
        "10",
        "12",
        "14",
        "√14"
      ],
      "dapAn": 0,
      "giaiThich": "d² = 36 + 64 = 100 nên d = 10."
    },
    {
      "loai": "chon",
      "cauHoi": "Tam giác ABC vuông tại B. Hệ thức đúng là:",
      "phuongAn": [
        "AB² = AC² + BC²",
        "AC² = AB² + BC²",
        "BC² = AB² + AC²",
        "AB² + BC² + AC² = 0"
      ],
      "dapAn": 1,
      "giaiThich": "Cạnh huyền AC (đối diện góc vuông B)."
    },
    {
      "loai": "chon",
      "cauHoi": "Tam giác có ba cạnh 9, 12, 15 là tam giác:",
      "phuongAn": [
        "nhọn",
        "tù",
        "vuông",
        "đều"
      ],
      "dapAn": 2,
      "giaiThich": "9² + 12² = 81 + 144 = 225 = 15²."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình vuông cạnh 5. Bình phương đường chéo bằng:",
      "phuongAn": [
        "25",
        "50",
        "75",
        "100"
      ],
      "dapAn": 1,
      "giaiThich": "d² = 5² + 5² = 50."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về định lí Pythagore:",
      "y": [
        {
          "noiDung": "Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.",
          "dung": true
        },
        {
          "noiDung": "Cạnh huyền là cạnh ngắn nhất của tam giác vuông.",
          "dung": false
        },
        {
          "noiDung": "Tam giác có ba cạnh 7; 24; 25 là tam giác vuông.",
          "dung": true
        },
        {
          "noiDung": "Tam giác có ba cạnh 4; 5; 6 là tam giác vuông.",
          "dung": false
        }
      ],
      "giaiThich": "7² + 24² = 625 = 25². Còn 4² + 5² = 41 ≠ 36."
    },
    {
      "loai": "dungsai",
      "cauDan": "Tam giác ABC có AB = 9, AC = 12, BC = 15. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "AB² + AC² = BC².",
          "dung": true
        },
        {
          "noiDung": "Tam giác ABC vuông tại A.",
          "dung": true
        },
        {
          "noiDung": "Tam giác ABC vuông tại B.",
          "dung": false
        },
        {
          "noiDung": "Diện tích tam giác ABC là 54.",
          "dung": true
        }
      ],
      "giaiThich": "81 + 144 = 225 nên vuông tại A (đối diện cạnh lớn nhất BC). S = ½·9·12 = 54."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tam giác vuông có hai cạnh góc vuông 9 và 12. Cạnh huyền dài bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "15"
      ],
      "giaiThich": "c² = 81 + 144 = 225 nên c = 15."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Thang dài 5 m dựa vào tường, chân thang cách tường 3 m. Thang chạm tường ở độ cao bao nhiêu mét? (nhập số)",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "h² = 25 − 9 = 16 nên h = 4 m."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho tam giác ABC vuông tại A, AB = 6 cm, BC = 10 cm. Tính AC và diện tích tam giác.",
      "loiGiai": "AC² = BC² − AB² = 100 − 36 = 64 nên AC = 8 cm.\nDiện tích = ½·AB·AC = ½·6·8 = 24 cm²."
    },
    {
      "de": "Chứng minh tam giác có ba cạnh 15 cm, 20 cm, 25 cm là tam giác vuông.",
      "loiGiai": "15² + 20² = 225 + 400 = 625 = 25².\nTheo định lí Pythagore đảo, tam giác này vuông, góc vuông đối diện cạnh 25 cm."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b20",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Hình học: Định lí Pythagore và hình chóp đều (theo đề cương trường)",
  "tenBai": "Hình chóp tam giác đều",
  "youtube": "https://www.youtube.com/watch?v=SEExAkZfIls",
  "lyThuyet": [
    {
      "truoc": "Hình chóp tam giác đều là gì?",
      "sau": "Hình chóp có đáy là tam giác đều; các mặt bên là những tam giác cân bằng nhau, chung một đỉnh gọi là đỉnh của hình chóp.\nTên gọi: S.ABC (S là đỉnh, ABC là đáy)."
    },
    {
      "truoc": "Đếm các yếu tố?",
      "sau": "• 4 đỉnh (S, A, B, C).\n• 4 mặt: 1 mặt đáy và 3 mặt bên.\n• 6 cạnh: 3 cạnh đáy và 3 cạnh bên."
    },
    {
      "truoc": "Trung đoạn là gì?",
      "sau": "Là đường cao của mỗi mặt bên, kẻ từ đỉnh của hình chóp.\nKí hiệu thường dùng: d.\nĐường cao của hình chóp là đoạn thẳng từ đỉnh vuông góc với mặt đáy, kí hiệu h."
    },
    {
      "truoc": "Diện tích xung quanh?",
      "sau": "S_xq = ½ · (chu vi đáy) · (trung đoạn) = p · d, với p là nửa chu vi đáy.\nChính là tổng diện tích ba mặt bên."
    },
    {
      "truoc": "Diện tích toàn phần và thể tích?",
      "sau": "• S_tp = S_xq + S_đáy.\n• V = ⅓ · S_đáy · h (h là chiều cao hình chóp)."
    },
    {
      "truoc": "Ví dụ tính?",
      "sau": "Cạnh đáy 5 cm, trung đoạn 6 cm: chu vi đáy 15 cm.\nS_xq = ½ · 15 · 6 = 45 cm²."
    },
    {
      "truoc": "Mẹo nhớ công thức?",
      "sau": "Diện tích xung quanh: nửa chu vi nhân trung đoạn (giống diện tích tam giác ½·đáy·cao, cộng ba lần).\nThể tích: một phần ba diện tích đáy nhân chiều cao."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Hình chóp tam giác đều có bao nhiêu mặt?",
      "phuongAn": [
        "3",
        "4",
        "5",
        "6"
      ],
      "dapAn": 1,
      "giaiThich": "1 mặt đáy và 3 mặt bên."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chóp tam giác đều có bao nhiêu cạnh?",
      "phuongAn": [
        "4",
        "5",
        "6",
        "9"
      ],
      "dapAn": 2,
      "giaiThich": "3 cạnh đáy và 3 cạnh bên."
    },
    {
      "loai": "chon",
      "cauHoi": "Các mặt bên của hình chóp tam giác đều là:",
      "phuongAn": [
        "tam giác đều bất kì",
        "tam giác cân bằng nhau",
        "hình chữ nhật",
        "hình vuông"
      ],
      "dapAn": 1,
      "giaiThich": "Mặt bên là các tam giác cân bằng nhau."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chóp tam giác đều có cạnh đáy 5 cm, trung đoạn 6 cm. Diện tích xung quanh là:",
      "phuongAn": [
        "30 cm²",
        "45 cm²",
        "60 cm²",
        "90 cm²"
      ],
      "dapAn": 1,
      "giaiThich": "S_xq = ½·15·6 = 45."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chóp có diện tích đáy 12 cm², chiều cao 5 cm. Thể tích là:",
      "phuongAn": [
        "20 cm³",
        "30 cm³",
        "60 cm³",
        "17 cm³"
      ],
      "dapAn": 0,
      "giaiThich": "V = ⅓·12·5 = 20."
    },
    {
      "loai": "chon",
      "cauHoi": "Công thức diện tích xung quanh của hình chóp đều là:",
      "phuongAn": [
        "S_xq = chu vi đáy · chiều cao",
        "S_xq = nửa chu vi đáy · trung đoạn",
        "S_xq = diện tích đáy · trung đoạn",
        "S_xq = ⅓ diện tích đáy · chiều cao"
      ],
      "dapAn": 1,
      "giaiThich": "S_xq = p · d."
    },
    {
      "loai": "chon",
      "cauHoi": "Đáy của hình chóp tam giác đều là:",
      "phuongAn": [
        "tam giác đều",
        "tam giác vuông",
        "hình vuông",
        "tam giác tù"
      ],
      "dapAn": 0,
      "giaiThich": "Đáy là tam giác đều."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về hình chóp tam giác đều:",
      "y": [
        {
          "noiDung": "Có 4 đỉnh.",
          "dung": true
        },
        {
          "noiDung": "Đáy là tam giác cân bất kì.",
          "dung": false
        },
        {
          "noiDung": "Các mặt bên là những tam giác cân bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Có 3 mặt bên.",
          "dung": true
        }
      ],
      "giaiThich": "Đáy phải là tam giác đều."
    },
    {
      "loai": "dungsai",
      "cauDan": "Chóp tam giác đều S.ABC có cạnh đáy 6 cm, trung đoạn 4 cm:",
      "y": [
        {
          "noiDung": "Chu vi đáy là 18 cm.",
          "dung": true
        },
        {
          "noiDung": "S_xq = 36 cm².",
          "dung": true
        },
        {
          "noiDung": "S_xq = 72 cm².",
          "dung": false
        },
        {
          "noiDung": "Có 3 cạnh bên.",
          "dung": true
        }
      ],
      "giaiThich": "S_xq = ½·18·4 = 36."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình chóp tam giác đều cạnh đáy 4 cm, trung đoạn 5 cm. Diện tích xung quanh bằng bao nhiêu cm²? (nhập số)",
      "dapAnChapNhan": [
        "30"
      ],
      "giaiThich": "S_xq = ½·12·5 = 30."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình chóp có diện tích đáy 9 cm², chiều cao 6 cm. Thể tích bằng bao nhiêu cm³? (nhập số)",
      "dapAnChapNhan": [
        "18"
      ],
      "giaiThich": "V = ⅓·9·6 = 18."
    }
  ],
  "tuLuan": [
    {
      "de": "Hình chóp tam giác đều có cạnh đáy 6 cm, trung đoạn 5 cm, diện tích đáy 15 cm² (cho sẵn). Tính diện tích xung quanh và diện tích toàn phần.",
      "loiGiai": "Chu vi đáy: 3·6 = 18 cm.\nS_xq = ½·18·5 = 45 cm².\nS_tp = S_xq + S_đáy = 45 + 15 = 60 cm²."
    },
    {
      "de": "Tính thể tích hình chóp có diện tích đáy 12 cm² và chiều cao 9 cm.",
      "loiGiai": "V = ⅓·12·9 = 36 cm³."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b21",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Hình học: Định lí Pythagore và hình chóp đều (theo đề cương trường)",
  "tenBai": "Hình chóp tứ giác đều",
  "youtube": "https://www.youtube.com/watch?v=Ri-ZfShio5I",
  "lyThuyet": [
    {
      "truoc": "Hình chóp tứ giác đều là gì?",
      "sau": "Hình chóp có đáy là hình vuông; các mặt bên là bốn tam giác cân bằng nhau, chung đỉnh.\nTên gọi: S.ABCD."
    },
    {
      "truoc": "Đếm các yếu tố?",
      "sau": "• 5 đỉnh.\n• 5 mặt: 1 mặt đáy và 4 mặt bên.\n• 8 cạnh: 4 cạnh đáy và 4 cạnh bên."
    },
    {
      "truoc": "Diện tích xung quanh?",
      "sau": "S_xq = ½ · (chu vi đáy) · (trung đoạn).\nVới cạnh đáy a, chu vi đáy là 4a nên S_xq = 2a·d."
    },
    {
      "truoc": "Diện tích toàn phần?",
      "sau": "S_tp = S_xq + S_đáy = 2a·d + a²."
    },
    {
      "truoc": "Thể tích?",
      "sau": "V = ⅓ · S_đáy · h = ⅓ · a² · h.\nVí dụ: a = 8, h = 10 thì V = ⅓·64·10 = 640/3 (khoảng 213,3 đơn vị thể tích)."
    },
    {
      "truoc": "Bài toán thực tế mái che?",
      "sau": "Mái che hình chóp tứ giác đều cạnh đáy 2,2 m, trung đoạn 2,8 m.\nS_xq = ½·(4·2,2)·2,8 = 12,32 m².\nNếu vật liệu giá 1 800 000 đồng/m² thì tiền = 12,32 · 1 800 000 = 22 176 000 đồng."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Hình chóp tứ giác đều có bao nhiêu mặt?",
      "phuongAn": [
        "4",
        "5",
        "6",
        "8"
      ],
      "dapAn": 1,
      "giaiThich": "1 đáy và 4 mặt bên."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chóp tứ giác đều có bao nhiêu cạnh?",
      "phuongAn": [
        "5",
        "6",
        "8",
        "10"
      ],
      "dapAn": 2,
      "giaiThich": "4 cạnh đáy và 4 cạnh bên."
    },
    {
      "loai": "chon",
      "cauHoi": "Đáy của hình chóp tứ giác đều là:",
      "phuongAn": [
        "hình vuông",
        "hình chữ nhật bất kì",
        "hình thoi bất kì",
        "hình bình hành"
      ],
      "dapAn": 0,
      "giaiThich": "Đáy là hình vuông."
    },
    {
      "loai": "chon",
      "cauHoi": "Cạnh đáy 6 cm, trung đoạn 5 cm. Diện tích xung quanh là:",
      "phuongAn": [
        "30 cm²",
        "60 cm²",
        "90 cm²",
        "120 cm²"
      ],
      "dapAn": 1,
      "giaiThich": "S_xq = ½·24·5 = 60."
    },
    {
      "loai": "chon",
      "cauHoi": "Cạnh đáy 3 cm, chiều cao 4 cm. Thể tích là:",
      "phuongAn": [
        "12 cm³",
        "36 cm³",
        "9 cm³",
        "18 cm³"
      ],
      "dapAn": 0,
      "giaiThich": "V = ⅓·9·4 = 12."
    },
    {
      "loai": "chon",
      "cauHoi": "Cạnh đáy 4 cm, trung đoạn 3 cm. Diện tích toàn phần là:",
      "phuongAn": [
        "24 cm²",
        "40 cm²",
        "48 cm²",
        "64 cm²"
      ],
      "dapAn": 1,
      "giaiThich": "S_xq = ½·16·3 = 24; S_đáy = 16; S_tp = 40."
    },
    {
      "loai": "chon",
      "cauHoi": "Công thức thể tích hình chóp là:",
      "phuongAn": [
        "V = S_đáy · h",
        "V = ½ S_đáy · h",
        "V = ⅓ S_đáy · h",
        "V = 3 S_đáy · h"
      ],
      "dapAn": 2,
      "giaiThich": "V = ⅓ · S_đáy · h."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về hình chóp tứ giác đều:",
      "y": [
        {
          "noiDung": "Có 5 đỉnh.",
          "dung": true
        },
        {
          "noiDung": "Có 4 mặt bên là các tam giác cân bằng nhau.",
          "dung": true
        },
        {
          "noiDung": "Có 6 cạnh.",
          "dung": false
        },
        {
          "noiDung": "Đáy là hình vuông.",
          "dung": true
        }
      ],
      "giaiThich": "Hình chóp tứ giác đều có 8 cạnh."
    },
    {
      "loai": "dungsai",
      "cauDan": "Hình chóp tứ giác đều có cạnh đáy 6 cm, trung đoạn 5 cm:",
      "y": [
        {
          "noiDung": "Chu vi đáy là 24 cm.",
          "dung": true
        },
        {
          "noiDung": "S_xq = 60 cm².",
          "dung": true
        },
        {
          "noiDung": "S_đáy = 36 cm².",
          "dung": true
        },
        {
          "noiDung": "S_tp = 60 cm².",
          "dung": false
        }
      ],
      "giaiThich": "S_tp = 60 + 36 = 96 cm²."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình chóp tứ giác đều cạnh đáy 6 cm, trung đoạn 5 cm. Diện tích xung quanh bằng bao nhiêu cm²? (nhập số)",
      "dapAnChapNhan": [
        "60"
      ],
      "giaiThich": "S_xq = ½·24·5 = 60."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình chóp tứ giác đều cạnh đáy 3 cm, chiều cao 4 cm. Thể tích bằng bao nhiêu cm³? (nhập số)",
      "dapAnChapNhan": [
        "12"
      ],
      "giaiThich": "V = ⅓·9·4 = 12."
    }
  ],
  "tuLuan": [
    {
      "de": "Mái che hình chóp tứ giác đều có cạnh đáy 2,2 m, trung đoạn 2,8 m. Tính diện tích xung quanh và tiền vật liệu nếu giá 1 800 000 đồng/m².",
      "loiGiai": "S_xq = ½·(4·2,2)·2,8 = 12,32 m².\nTiền = 12,32 · 1 800 000 = 22 176 000 đồng."
    },
    {
      "de": "Hình chóp tứ giác đều có cạnh đáy 8 cm, chiều cao 10 cm. Tính thể tích.",
      "loiGiai": "S_đáy = 8² = 64 cm².\nV = ⅓·64·10 = 640/3 ≈ 213,3 cm³."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b14",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương IV. Định lí Thalès (mở rộng – đề cương trường chưa nêu)",
  "tenBai": "Bài 15. Định lí Thalès trong tam giác",
  "youtube": "https://www.youtube.com/watch?v=yf8Sy2Uacr8",
  "lyThuyet": [
    {
      "truoc": "Định lí Thalès?",
      "sau": "Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.\nTam giác ABC có MN // BC (M ∈ AB, N ∈ AC) thì AM/AB = AN/AC."
    },
    {
      "truoc": "Các tỉ lệ thức thường dùng?",
      "sau": "AM/MB = AN/NC; AM/AB = AN/AC; MB/AB = NC/AC."
    },
    {
      "truoc": "Định lí Thalès đảo?",
      "sau": "Nếu một đường thẳng cắt hai cạnh của tam giác và định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ thì nó song song với cạnh còn lại.\nNếu AM/MB = AN/NC thì MN // BC."
    },
    {
      "truoc": "Hệ quả?",
      "sau": "Nếu MN // BC thì AM/AB = AN/AC = MN/BC."
    },
    {
      "truoc": "Ví dụ?",
      "sau": "MN // BC, AM = 2, MB = 3, AN = 4 thì 2/3 = 4/NC nên NC = 6."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Tam giác ABC có MN // BC (M ∈ AB, N ∈ AC). Khi đó:",
      "phuongAn": [
        "AM/AB = AN/AC",
        "AM/MB = AN/AC",
        "AM/AB = NC/AC",
        "MN/AB = BC/AC"
      ],
      "dapAn": 0,
      "giaiThich": "Định lí Thalès."
    },
    {
      "loai": "chon",
      "cauHoi": "MN // BC, AM = 2, MB = 3, AN = 4. Độ dài NC là:",
      "phuongAn": [
        "3",
        "4",
        "5",
        "6"
      ],
      "dapAn": 3,
      "giaiThich": "2/3 = 4/NC nên NC = 6."
    },
    {
      "loai": "chon",
      "cauHoi": "DE // BC (D ∈ AB, E ∈ AC), AD = 3, AB = 9, AE = 2. Độ dài AC là:",
      "phuongAn": [
        "4",
        "5",
        "6",
        "18"
      ],
      "dapAn": 2,
      "giaiThich": "3/9 = 2/AC nên AC = 6."
    },
    {
      "loai": "chon",
      "cauHoi": "Định lí Thalès đảo: nếu AM/MB = AN/NC thì:",
      "phuongAn": [
        "MN // BC",
        "MN ⊥ BC",
        "MN = BC",
        "AM = AN"
      ],
      "dapAn": 0,
      "giaiThich": "Hai đoạn thẳng tỉ lệ nên MN song song với BC."
    },
    {
      "loai": "chon",
      "cauHoi": "MN // BC, MN = 4 cm, AM/AB = 1/3. Độ dài BC là:",
      "phuongAn": [
        "8 cm",
        "10 cm",
        "12 cm",
        "16 cm"
      ],
      "dapAn": 2,
      "giaiThich": "MN/BC = 1/3 nên BC = 12 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Với MN // BC thì tỉ số AM/MB bằng:",
      "phuongAn": [
        "AN/NC",
        "AN/AC",
        "NC/AN",
        "BC/MN"
      ],
      "dapAn": 0,
      "giaiThich": "AM/MB = AN/NC."
    },
    {
      "loai": "dungsai",
      "cauDan": "Trong ΔABC có MN // BC (M ∈ AB, N ∈ AC):",
      "y": [
        {
          "noiDung": "AM/AB = AN/AC.",
          "dung": true
        },
        {
          "noiDung": "AM/MB = AN/NC.",
          "dung": true
        },
        {
          "noiDung": "AM/MB = AN/AC.",
          "dung": false
        },
        {
          "noiDung": "AM/AB = MN/BC.",
          "dung": true
        }
      ],
      "giaiThich": "AM/MB = AN/NC (không phải AN/AC)."
    },
    {
      "loai": "dungsai",
      "cauDan": "ΔABC có AB = 10, AC = 15, M ∈ AB với AM = 4, N ∈ AC với AN = 6. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "AM/AB = 2/5.",
          "dung": true
        },
        {
          "noiDung": "AN/AC = 2/5.",
          "dung": true
        },
        {
          "noiDung": "MN // BC.",
          "dung": true
        },
        {
          "noiDung": "MN = BC.",
          "dung": false
        }
      ],
      "giaiThich": "AM/AB = AN/AC = 2/5 nên MN // BC và MN = (2/5)·BC, nên MN ≠ BC."
    },
    {
      "loai": "traloingan",
      "cauHoi": "ΔABC có MN // BC (M ∈ AB, N ∈ AC), AM = 3 cm, MB = 6 cm, AN = 2 cm. NC bằng bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "3/6 = 2/NC nên NC = 4."
    },
    {
      "loai": "traloingan",
      "cauHoi": "DE // BC, AD/AB = 2/5, BC = 15 cm. DE bằng bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "6"
      ],
      "giaiThich": "DE/BC = 2/5 nên DE = 6."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho ΔABC, D ∈ AB, E ∈ AC với AD = 2 cm, DB = 3 cm, AE = 4 cm, EC = 6 cm. Chứng minh DE // BC. Nếu BC = 10 cm, tính DE.",
      "loiGiai": "AD/DB = 2/3 và AE/EC = 4/6 = 2/3 nên AD/DB = AE/EC, suy ra DE // BC (Thalès đảo).\nAD/AB = 2/5 nên DE/BC = 2/5, DE = 2/5·10 = 4 cm."
    },
    {
      "de": "ΔABC có MN // BC (M ∈ AB, N ∈ AC). Biết AB = 12 cm, AM = 4 cm, AC = 15 cm. Tính AN, NC.",
      "loiGiai": "AN/AC = AM/AB = 4/12 = 1/3 nên AN = 5 cm.\nNC = AC − AN = 15 − 5 = 10 cm."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b15",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương IV. Định lí Thalès (mở rộng – đề cương trường chưa nêu)",
  "tenBai": "Bài 16. Đường trung bình của tam giác",
  "youtube": "https://www.youtube.com/watch?v=gS54fCk9X0c",
  "lyThuyet": [
    {
      "truoc": "Đường trung bình là gì?",
      "sau": "Là đoạn thẳng nối trung điểm hai cạnh của tam giác.\nMỗi tam giác có ba đường trung bình."
    },
    {
      "truoc": "Tính chất đường trung bình?",
      "sau": "Đường trung bình của tam giác song song với cạnh thứ ba và bằng nửa cạnh ấy.\nM, N là trung điểm AB, AC thì MN // BC và MN = BC/2."
    },
    {
      "truoc": "Định lí liên quan?",
      "sau": "Đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba."
    },
    {
      "truoc": "Chu vi tam giác tạo bởi ba trung điểm?",
      "sau": "Tam giác tạo bởi ba đường trung bình có chu vi bằng nửa chu vi tam giác ban đầu."
    },
    {
      "truoc": "Ví dụ?",
      "sau": "BC = 10 cm thì đường trung bình MN = 5 cm.\nMN = 6 cm thì cạnh BC = 12 cm."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "ΔABC có M, N là trung điểm AB, AC. Khi đó MN:",
      "phuongAn": [
        "song song BC và bằng BC",
        "song song BC và bằng BC/2",
        "vuông góc BC",
        "bằng AB/2"
      ],
      "dapAn": 1,
      "giaiThich": "Tính chất đường trung bình."
    },
    {
      "loai": "chon",
      "cauHoi": "ΔABC có đường trung bình MN và BC = 10 cm. MN bằng:",
      "phuongAn": [
        "5 cm",
        "10 cm",
        "20 cm",
        "2,5 cm"
      ],
      "dapAn": 0,
      "giaiThich": "MN = BC/2 = 5 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Đường trung bình MN = 6 cm thì cạnh BC bằng:",
      "phuongAn": [
        "3 cm",
        "6 cm",
        "12 cm",
        "18 cm"
      ],
      "dapAn": 2,
      "giaiThich": "BC = 2·MN = 12 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Mỗi tam giác có bao nhiêu đường trung bình?",
      "phuongAn": [
        "1",
        "2",
        "3",
        "4"
      ],
      "dapAn": 2,
      "giaiThich": "Ba đường, ứng với ba cặp cạnh."
    },
    {
      "loai": "chon",
      "cauHoi": "ΔABC có chu vi 30 cm. Chu vi tam giác tạo bởi ba trung điểm các cạnh là:",
      "phuongAn": [
        "10 cm",
        "15 cm",
        "20 cm",
        "60 cm"
      ],
      "dapAn": 1,
      "giaiThich": "Bằng nửa chu vi: 15 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Đường thẳng qua trung điểm cạnh AB và song song với BC thì:",
      "phuongAn": [
        "đi qua trung điểm AC",
        "đi qua A",
        "vuông góc AC",
        "trùng với BC"
      ],
      "dapAn": 0,
      "giaiThich": "Định lí về đường thẳng song song đi qua trung điểm."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về đường trung bình của tam giác:",
      "y": [
        {
          "noiDung": "Nối trung điểm hai cạnh của tam giác.",
          "dung": true
        },
        {
          "noiDung": "Song song với cạnh thứ ba.",
          "dung": true
        },
        {
          "noiDung": "Bằng cạnh thứ ba.",
          "dung": false
        },
        {
          "noiDung": "Bằng nửa cạnh thứ ba.",
          "dung": true
        }
      ],
      "giaiThich": "Đường trung bình bằng NỬA cạnh thứ ba."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về tam giác và các đường trung bình:",
      "y": [
        {
          "noiDung": "Mỗi tam giác có ba đường trung bình.",
          "dung": true
        },
        {
          "noiDung": "Mỗi tam giác chỉ có một đường trung bình.",
          "dung": false
        },
        {
          "noiDung": "Đường trung bình luôn song song với một cạnh.",
          "dung": true
        },
        {
          "noiDung": "Chu vi tam giác tạo bởi ba đường trung bình bằng nửa chu vi tam giác ban đầu.",
          "dung": true
        }
      ],
      "giaiThich": "Mỗi tam giác có ba đường trung bình."
    },
    {
      "loai": "traloingan",
      "cauHoi": "ΔABC có M, N lần lượt là trung điểm AB, AC, BC = 14 cm. MN bằng bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "7"
      ],
      "giaiThich": "MN = BC/2 = 7."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tam giác có các cạnh 6 cm, 8 cm, 10 cm. Chu vi tam giác tạo bởi các trung điểm ba cạnh là bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "12"
      ],
      "giaiThich": "Chu vi ban đầu 24 cm, nửa là 12 cm."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho ΔABC, M, N, P lần lượt là trung điểm AB, AC, BC. Chứng minh AMPN là hình bình hành.",
      "loiGiai": "MP là đường trung bình của ΔABC nên MP // AC; NP là đường trung bình nên NP // AB.\nTứ giác AMPN có AM // NP và AN // MP nên là hình bình hành."
    },
    {
      "de": "ΔABC có đường trung bình MN (M ∈ AB, N ∈ AC), MN = 7 cm, chu vi ΔABC = 40 cm. Tính chu vi tứ giác MNCB.",
      "loiGiai": "BC = 2MN = 14 cm. AB + AC = 40 − 14 = 26 cm.\nMB + NC = (AB + AC)/2 = 13 cm.\nChu vi MNCB = MB + BC + CN + NM = 13 + 14 + 7 = 34 cm."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b16",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương IV. Định lí Thalès (mở rộng – đề cương trường chưa nêu)",
  "tenBai": "Bài 17. Tính chất đường phân giác của tam giác",
  "youtube": "https://www.youtube.com/watch?v=RomXaRX1QY8",
  "lyThuyet": [
    {
      "truoc": "Tính chất đường phân giác?",
      "sau": "Trong tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề của hai đoạn ấy.\nAD là phân giác góc A (D ∈ BC) thì DB/DC = AB/AC."
    },
    {
      "truoc": "Cách ghi nhớ?",
      "sau": "Tỉ số hai đoạn bị chia bằng tỉ số hai cạnh kề tương ứng: đoạn gần B ứng với AB, đoạn gần C ứng với AC."
    },
    {
      "truoc": "Ví dụ tính độ dài?",
      "sau": "AB = 6, AC = 9, BC = 10. AD là phân giác nên DB/DC = 6/9 = 2/3.\nDB + DC = 10 nên DB = 4, DC = 6."
    },
    {
      "truoc": "Trường hợp tam giác cân?",
      "sau": "Tam giác ABC cân tại A thì AB = AC nên DB/DC = 1, tức DB = DC.\nPhân giác từ đỉnh cân cũng là trung tuyến."
    },
    {
      "truoc": "Mẹo giải bài?",
      "sau": "Viết tỉ lệ thức rồi dùng tính chất dãy tỉ số bằng nhau hoặc nhân chéo.\nVí dụ: DB/DC = 2/3 và DB + DC = 10."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "AD là phân giác góc A của ΔABC (D ∈ BC). Khi đó:",
      "phuongAn": [
        "DB/DC = AB/AC",
        "DB/DC = AC/AB",
        "DB = DC",
        "AD = BC"
      ],
      "dapAn": 0,
      "giaiThich": "Tính chất đường phân giác."
    },
    {
      "loai": "chon",
      "cauHoi": "AB = 6, AC = 9, BC = 10, AD là phân giác. Độ dài DB là:",
      "phuongAn": [
        "3",
        "4",
        "5",
        "6"
      ],
      "dapAn": 1,
      "giaiThich": "DB/DC = 2/3, DB + DC = 10 nên DB = 4."
    },
    {
      "loai": "chon",
      "cauHoi": "AD là phân giác, AB = 4, AC = 8, DB = 3. Độ dài DC là:",
      "phuongAn": [
        "4",
        "5",
        "6",
        "8"
      ],
      "dapAn": 2,
      "giaiThich": "3/DC = 4/8 nên DC = 6."
    },
    {
      "loai": "chon",
      "cauHoi": "DB/DC = 3/5 và AB = 9. Độ dài AC là:",
      "phuongAn": [
        "10",
        "12",
        "15",
        "18"
      ],
      "dapAn": 2,
      "giaiThich": "AB/AC = 3/5 nên AC = 15."
    },
    {
      "loai": "chon",
      "cauHoi": "ΔABC cân tại A, AD là phân giác (D ∈ BC). Khi đó:",
      "phuongAn": [
        "D là trung điểm BC",
        "DB = 2DC",
        "AD = BC",
        "D trùng B"
      ],
      "dapAn": 0,
      "giaiThich": "AB = AC nên DB = DC."
    },
    {
      "loai": "chon",
      "cauHoi": "Phân giác của một góc trong tam giác chia cạnh đối diện thành hai đoạn tỉ lệ với:",
      "phuongAn": [
        "hai góc kề",
        "hai cạnh kề",
        "hai cạnh còn lại của góc đối",
        "chiều cao"
      ],
      "dapAn": 1,
      "giaiThich": "Tỉ lệ với hai cạnh kề."
    },
    {
      "loai": "dungsai",
      "cauDan": "ΔABC có AD là phân giác (D ∈ BC):",
      "y": [
        {
          "noiDung": "DB/DC = AB/AC.",
          "dung": true
        },
        {
          "noiDung": "DB/DC = AC/AB.",
          "dung": false
        },
        {
          "noiDung": "Nếu AB = AC thì DB = DC.",
          "dung": true
        },
        {
          "noiDung": "Nếu AB > AC thì DB > DC.",
          "dung": true
        }
      ],
      "giaiThich": "Đúng là DB/DC = AB/AC."
    },
    {
      "loai": "dungsai",
      "cauDan": "AB = 5, AC = 10, BC = 9, AD là phân giác. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "DB = 3.",
          "dung": true
        },
        {
          "noiDung": "DC = 6.",
          "dung": true
        },
        {
          "noiDung": "DB = DC.",
          "dung": false
        },
        {
          "noiDung": "DB/DC = 1/2.",
          "dung": true
        }
      ],
      "giaiThich": "DB/DC = 1/2 và DB + DC = 9 nên DB = 3, DC = 6."
    },
    {
      "loai": "traloingan",
      "cauHoi": "AB = 12 cm, AC = 18 cm, BC = 20 cm, AD là phân giác. DB bằng bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "8"
      ],
      "giaiThich": "DB/DC = 12/18 = 2/3 nên DB = 20·2/5 = 8."
    },
    {
      "loai": "traloingan",
      "cauHoi": "AD là phân giác, DB = 5, DC = 10, AB = 7. AC bằng bao nhiêu cm? (nhập số)",
      "dapAnChapNhan": [
        "14"
      ],
      "giaiThich": "DB/DC = AB/AC nên AC = 14."
    }
  ],
  "tuLuan": [
    {
      "de": "ΔABC có AB = 15 cm, AC = 20 cm, BC = 28 cm, AD là phân giác (D ∈ BC). Tính DB, DC.",
      "loiGiai": "DB/DC = 15/20 = 3/4 và DB + DC = 28.\nDB = 28·3/7 = 12 cm; DC = 28·4/7 = 16 cm."
    },
    {
      "de": "ΔABC cân tại A, AD là phân giác. Chứng minh D là trung điểm BC.",
      "loiGiai": "AD là phân giác nên DB/DC = AB/AC. Vì AB = AC nên DB/DC = 1, tức DB = DC.\nVậy D là trung điểm của BC."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b17",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương V. Dữ liệu và biểu đồ",
  "tenBai": "Bài 18–19. Thu thập, phân loại và biểu diễn dữ liệu",
  "youtube": "https://www.youtube.com/watch?v=ruE5rUdCPWU",
  "lyThuyet": [
    {
      "truoc": "Dữ liệu định tính và định lượng?",
      "sau": "Dữ liệu định tính không phải là số (màu sắc, tên, xếp loại).\nDữ liệu định lượng là số (chiều cao, điểm, số lượng)."
    },
    {
      "truoc": "Cách thu thập dữ liệu?",
      "sau": "Thu thập trực tiếp: quan sát, phỏng vấn, lập phiếu hỏi.\nThu thập gián tiếp: lấy từ sách, báo, Internet, nguồn có sẵn."
    },
    {
      "truoc": "Dữ liệu tốt cần gì?",
      "sau": "Dữ liệu phải chính xác và đại diện cho toàn thể (không thiên lệch)."
    },
    {
      "truoc": "Các loại biểu đồ?",
      "sau": "• Biểu đồ cột (và cột kép): so sánh số liệu giữa các nhóm.\n• Biểu đồ đoạn thẳng: biểu diễn sự thay đổi theo thời gian.\n• Biểu đồ hình quạt tròn: tỉ lệ phần trăm các phần so với tổng thể."
    },
    {
      "truoc": "Tính phần trăm?",
      "sau": "Tỉ lệ % = (số lượng của phần / tổng) × 100%.\nVí dụ: 10 em thích bóng đá trong 40 em là 10/40 = 25%."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Dữ liệu nào sau đây là dữ liệu định tính?",
      "phuongAn": [
        "Chiều cao của học sinh",
        "Màu sắc yêu thích",
        "Số điểm thi",
        "Số học sinh của lớp"
      ],
      "dapAn": 1,
      "giaiThich": "Màu sắc không phải là số."
    },
    {
      "loai": "chon",
      "cauHoi": "Dữ liệu nào sau đây là dữ liệu định lượng?",
      "phuongAn": [
        "Tên món ăn yêu thích",
        "Màu áo",
        "Cân nặng của học sinh",
        "Môn học yêu thích"
      ],
      "dapAn": 2,
      "giaiThich": "Cân nặng là số."
    },
    {
      "loai": "chon",
      "cauHoi": "Muốn biểu diễn sự thay đổi nhiệt độ qua các tháng, nên dùng:",
      "phuongAn": [
        "biểu đồ cột",
        "biểu đồ hình quạt tròn",
        "biểu đồ đoạn thẳng",
        "bảng tên"
      ],
      "dapAn": 2,
      "giaiThich": "Biểu đồ đoạn thẳng thể hiện xu hướng theo thời gian."
    },
    {
      "loai": "chon",
      "cauHoi": "Muốn biểu diễn tỉ lệ phần trăm các phần trong một tổng thể, nên dùng:",
      "phuongAn": [
        "biểu đồ đoạn thẳng",
        "biểu đồ hình quạt tròn",
        "biểu đồ cột kép",
        "bảng số lẻ"
      ],
      "dapAn": 1,
      "giaiThich": "Biểu đồ hình quạt tròn."
    },
    {
      "loai": "chon",
      "cauHoi": "Tổng các tỉ lệ phần trăm trong biểu đồ hình quạt tròn bằng:",
      "phuongAn": [
        "50%",
        "90%",
        "100%",
        "360%"
      ],
      "dapAn": 2,
      "giaiThich": "Toàn bộ hình tròn là 100%."
    },
    {
      "loai": "chon",
      "cauHoi": "Lấy số liệu từ sách, báo, Internet gọi là thu thập dữ liệu:",
      "phuongAn": [
        "trực tiếp",
        "gián tiếp",
        "ngẫu nhiên",
        "định tính"
      ],
      "dapAn": 1,
      "giaiThich": "Đó là nguồn có sẵn, thu thập gián tiếp."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về dữ liệu:",
      "y": [
        {
          "noiDung": "Số học sinh trong lớp là dữ liệu định lượng.",
          "dung": true
        },
        {
          "noiDung": "Tên món ăn yêu thích là dữ liệu định lượng.",
          "dung": false
        },
        {
          "noiDung": "Tên các môn học yêu thích là dữ liệu định tính.",
          "dung": true
        },
        {
          "noiDung": "Dữ liệu cần chính xác và đại diện cho tổng thể.",
          "dung": true
        }
      ],
      "giaiThich": "Tên món ăn là dữ liệu định tính."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về chọn biểu đồ:",
      "y": [
        {
          "noiDung": "Biểu đồ cột dùng để so sánh số liệu giữa các nhóm.",
          "dung": true
        },
        {
          "noiDung": "Biểu đồ đoạn thẳng dùng để biểu diễn sự thay đổi theo thời gian.",
          "dung": true
        },
        {
          "noiDung": "Biểu đồ hình quạt tròn biểu diễn tỉ lệ phần trăm các phần so với toàn thể.",
          "dung": true
        },
        {
          "noiDung": "Biểu đồ hình quạt tròn thích hợp để biểu diễn nhiệt độ qua từng tháng.",
          "dung": false
        }
      ],
      "giaiThich": "Nhiệt độ theo tháng nên dùng biểu đồ đoạn thẳng."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Lớp có 40 học sinh, 10 học sinh thích bóng đá. Tỉ lệ phần trăm là bao nhiêu? (nhập số, bỏ dấu %)",
      "dapAnChapNhan": [
        "25"
      ],
      "giaiThich": "10/40 = 25%."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Trong biểu đồ hình quạt tròn, hình quạt ứng với 25% có góc ở tâm bao nhiêu độ? (nhập số)",
      "dapAnChapNhan": [
        "90"
      ],
      "giaiThich": "25% của 360° là 90°."
    }
  ],
  "tuLuan": [
    {
      "de": "Phân loại dữ liệu thành định tính hay định lượng: a) màu áo; b) cân nặng; c) tên trường; d) số anh chị em.",
      "loiGiai": "a) Định tính. b) Định lượng. c) Định tính. d) Định lượng."
    },
    {
      "de": "Chọn loại biểu đồ cho mỗi yêu cầu: a) so sánh số học sinh các lớp 8A, 8B, 8C, 8D; b) nhiệt độ trung bình các tháng trong năm; c) tỉ lệ % học sinh thích mỗi môn thể thao.",
      "loiGiai": "a) Biểu đồ cột.\nb) Biểu đồ đoạn thẳng.\nc) Biểu đồ hình quạt tròn."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b18",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương V. Dữ liệu và biểu đồ",
  "tenBai": "Bài 20. Phân tích dữ liệu thống kê dựa vào biểu đồ",
  "youtube": "https://www.youtube.com/watch?v=MXZp4DahD58",
  "lyThuyet": [
    {
      "truoc": "Cách đọc biểu đồ?",
      "sau": "Xem tên biểu đồ, các trục (đơn vị), chú giải, rồi đọc giá trị ở từng cột, đoạn hoặc hình quạt."
    },
    {
      "truoc": "Phân tích dữ liệu gồm gì?",
      "sau": "So sánh các giá trị, tìm giá trị lớn nhất, nhỏ nhất, tính tỉ lệ phần trăm và nhận xét xu hướng (tăng, giảm, không đổi)."
    },
    {
      "truoc": "Trung bình cộng?",
      "sau": "Trung bình cộng = tổng các giá trị chia cho số giá trị.\nVí dụ: 6, 8, 7, 9, 10 có trung bình 40 : 5 = 8."
    },
    {
      "truoc": "Ra quyết định từ số liệu?",
      "sau": "Dựa vào số liệu để rút ra kết luận hợp lí (ví dụ môn nào nhiều bạn thích nhất) và đưa ra dự đoán cẩn thận."
    },
    {
      "truoc": "Lưu ý khi nhận xét?",
      "sau": "Chỉ kết luận điều mà số liệu thật sự cho thấy; dự đoán chỉ mang tính tham khảo."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Lớp 8A có 40 HS: giỏi 12, khá 20, trung bình 8. Số học sinh khá chiếm:",
      "phuongAn": [
        "30%",
        "40%",
        "50%",
        "60%"
      ],
      "dapAn": 2,
      "giaiThich": "20/40 = 50%."
    },
    {
      "loai": "chon",
      "cauHoi": "Doanh thu tháng 1, 2, 3 lần lượt là 20, 25, 30 (triệu đồng). Xu hướng là:",
      "phuongAn": [
        "giảm",
        "tăng",
        "không đổi",
        "tăng rồi giảm"
      ],
      "dapAn": 1,
      "giaiThich": "Mỗi tháng đều cao hơn tháng trước."
    },
    {
      "loai": "chon",
      "cauHoi": "Trung bình cộng của 5, 7, 9, 7 là:",
      "phuongAn": [
        "6",
        "7",
        "8",
        "28"
      ],
      "dapAn": 1,
      "giaiThich": "28 : 4 = 7."
    },
    {
      "loai": "chon",
      "cauHoi": "Giá trị lớn nhất trong 3, 8, 5, 12 là:",
      "phuongAn": [
        "3",
        "8",
        "12",
        "28"
      ],
      "dapAn": 2,
      "giaiThich": "Số lớn nhất là 12."
    },
    {
      "loai": "chon",
      "cauHoi": "Tổng doanh thu quý 1 gồm 12, 15, 18 (triệu) là:",
      "phuongAn": [
        "35",
        "40",
        "45",
        "50"
      ],
      "dapAn": 2,
      "giaiThich": "12 + 15 + 18 = 45."
    },
    {
      "loai": "chon",
      "cauHoi": "Có 6 học sinh đi bộ trong 24 học sinh. Tỉ lệ phần trăm là:",
      "phuongAn": [
        "20%",
        "25%",
        "30%",
        "6%"
      ],
      "dapAn": 1,
      "giaiThich": "6/24 = 25%."
    },
    {
      "loai": "dungsai",
      "cauDan": "Bảng điểm một nhóm: 6; 7; 7; 8; 9. Xét các phát biểu:",
      "y": [
        {
          "noiDung": "Điểm cao nhất là 9.",
          "dung": true
        },
        {
          "noiDung": "Điểm trung bình là 7,4.",
          "dung": true
        },
        {
          "noiDung": "Điểm 7 xuất hiện nhiều nhất.",
          "dung": true
        },
        {
          "noiDung": "Có 3 bạn được trên 7 điểm.",
          "dung": false
        }
      ],
      "giaiThich": "Chỉ có 8 và 9 là trên 7 điểm (2 bạn); trung bình 37 : 5 = 7,4."
    },
    {
      "loai": "dungsai",
      "cauDan": "Số học sinh đi học bằng xe đạp, xe buýt, đi bộ lần lượt là 15, 10, 5 (tổng 30). Xét các phát biểu:",
      "y": [
        {
          "noiDung": "Xe đạp chiếm 50%.",
          "dung": true
        },
        {
          "noiDung": "Xe buýt chiếm 40%.",
          "dung": false
        },
        {
          "noiDung": "Đi bộ chiếm khoảng 16,7%.",
          "dung": true
        },
        {
          "noiDung": "Xe đạp nhiều gấp ba lần đi bộ.",
          "dung": true
        }
      ],
      "giaiThich": "Xe buýt: 10/30 ≈ 33,3%."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Điểm của 5 bạn là 6; 8; 7; 9; 10. Điểm trung bình là bao nhiêu? (nhập số)",
      "dapAnChapNhan": [
        "8"
      ],
      "giaiThich": "40 : 5 = 8."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Doanh thu tháng 1, 2, 3 là 12, 15, 18 (triệu). Tổng doanh thu quý 1 là bao nhiêu triệu? (nhập số)",
      "dapAnChapNhan": [
        "45"
      ],
      "giaiThich": "12 + 15 + 18 = 45."
    }
  ],
  "tuLuan": [
    {
      "de": "Lớp 8A có 40 học sinh. Số học sinh yêu thích các môn: Toán 14, Văn 10, Anh 8, môn khác 8. a) Tính tỉ lệ % mỗi môn. b) Môn nào được yêu thích nhất?",
      "loiGiai": "a) Toán 14/40 = 35%; Văn 10/40 = 25%; Anh 8/40 = 20%; khác 8/40 = 20%.\nb) Môn Toán được yêu thích nhất."
    },
    {
      "de": "Số học sinh đạt điểm giỏi của lớp trong 4 tháng liên tiếp là 8, 10, 12, 15. Nhận xét xu hướng và nêu dự đoán cho tháng sau.",
      "loiGiai": "Số học sinh giỏi tăng dần qua các tháng. Dự đoán tháng sau có thể tiếp tục tăng (khoảng 16–18 học sinh), nhưng đây chỉ là dự đoán tham khảo."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b22",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Chương V. Dữ liệu và biểu đồ",
  "tenBai": "Phân loại dữ liệu và chọn biểu đồ thích hợp",
  "youtube": "https://www.youtube.com/watch?v=YvqPCZdrs4Q",
  "lyThuyet": [
    {
      "truoc": "Dữ liệu là số liệu và không là số liệu?",
      "sau": "• Dữ liệu là số (số liệu): cân nặng, chiều cao, số bút…\n• Dữ liệu không là số: màu yêu thích, môn học yêu thích, tên thành phố…"
    },
    {
      "truoc": "Số liệu rời rạc và liên tục?",
      "sau": "• Rời rạc: đếm được từng giá trị riêng, ví dụ số bút, số học sinh.\n• Liên tục: có thể nhận mọi giá trị trong một khoảng, ví dụ cân nặng, chiều cao, nhiệt độ."
    },
    {
      "truoc": "Hai cách thu thập dữ liệu?",
      "sau": "• Trực tiếp: tự quan sát, phỏng vấn, lập phiếu hỏi.\n• Gián tiếp: lấy từ sách, báo, internet, tài liệu có sẵn."
    },
    {
      "truoc": "Tính hợp lí của dữ liệu?",
      "sau": "Dữ liệu hợp lí khi đúng kiểu, đúng phạm vi, không mâu thuẫn.\nVí dụ: tỉ lệ phần trăm các phần cộng lại phải bằng 100%; số học sinh không thể là số âm hay số thập phân."
    },
    {
      "truoc": "Chọn biểu đồ nào?",
      "sau": "• Biểu đồ cột: so sánh các đại lượng.\n• Biểu đồ cột kép: so sánh hai nhóm cùng lúc.\n• Biểu đồ đoạn thẳng: xem sự thay đổi theo thời gian.\n• Biểu đồ quạt tròn: biểu diễn tỉ lệ các phần trong tổng.\n• Biểu đồ tranh: biểu diễn số liệu nhỏ bằng hình ảnh."
    },
    {
      "truoc": "Mẹo nhớ?",
      "sau": "Muốn xem “thay đổi theo thời gian” thì chọn đoạn thẳng.\nMuốn xem “chiếm bao nhiêu phần trăm” thì chọn quạt tròn.\nMuốn “so sánh hai nhóm” thì chọn cột kép."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Cân nặng của học sinh là dữ liệu:",
      "phuongAn": [
        "không là số",
        "số liệu rời rạc",
        "số liệu liên tục",
        "thứ tự"
      ],
      "dapAn": 2,
      "giaiThich": "Cân nặng nhận mọi giá trị trong một khoảng."
    },
    {
      "loai": "chon",
      "cauHoi": "Số bút trong hộp của mỗi bạn là dữ liệu:",
      "phuongAn": [
        "số liệu rời rạc",
        "số liệu liên tục",
        "không là số",
        "không hợp lí"
      ],
      "dapAn": 0,
      "giaiThich": "Đếm được từng giá trị."
    },
    {
      "loai": "chon",
      "cauHoi": "Màu sắc yêu thích của học sinh là dữ liệu:",
      "phuongAn": [
        "số liệu liên tục",
        "số liệu rời rạc",
        "không là số",
        "không thu thập được"
      ],
      "dapAn": 2,
      "giaiThich": "Không phải số."
    },
    {
      "loai": "chon",
      "cauHoi": "Để biểu diễn tỉ lệ phần trăm các loại trái cây yêu thích, nên dùng biểu đồ:",
      "phuongAn": [
        "đoạn thẳng",
        "quạt tròn",
        "tranh",
        "cột kép bất kì"
      ],
      "dapAn": 1,
      "giaiThich": "Tỉ lệ các phần trong tổng: quạt tròn."
    },
    {
      "loai": "chon",
      "cauHoi": "Để theo dõi nhiệt độ trung bình từng tháng trong năm, nên dùng biểu đồ:",
      "phuongAn": [
        "quạt tròn",
        "đoạn thẳng",
        "tranh",
        "cột kép bất kì"
      ],
      "dapAn": 1,
      "giaiThich": "Sự thay đổi theo thời gian: đoạn thẳng."
    },
    {
      "loai": "chon",
      "cauHoi": "Lấy số liệu dân số từ sách niên giám là cách thu thập:",
      "phuongAn": [
        "trực tiếp",
        "gián tiếp",
        "ngẫu nhiên",
        "không hợp lệ"
      ],
      "dapAn": 1,
      "giaiThich": "Lấy từ tài liệu có sẵn là gián tiếp."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về dữ liệu:",
      "y": [
        {
          "noiDung": "Chiều cao là số liệu liên tục.",
          "dung": true
        },
        {
          "noiDung": "Số học sinh trong lớp là số liệu rời rạc.",
          "dung": true
        },
        {
          "noiDung": "Tên môn học yêu thích là dữ liệu là số.",
          "dung": false
        },
        {
          "noiDung": "Phỏng vấn trực tiếp là thu thập trực tiếp.",
          "dung": true
        }
      ],
      "giaiThich": "Tên môn học là dữ liệu không là số."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về chọn biểu đồ:",
      "y": [
        {
          "noiDung": "So sánh hai nhóm thường dùng biểu đồ cột kép.",
          "dung": true
        },
        {
          "noiDung": "Xem sự thay đổi theo thời gian thường dùng biểu đồ đoạn thẳng.",
          "dung": true
        },
        {
          "noiDung": "Biểu diễn tỉ lệ phần trăm thường dùng biểu đồ quạt tròn.",
          "dung": true
        },
        {
          "noiDung": "Biểu đồ quạt tròn dùng để xem sự thay đổi theo năm.",
          "dung": false
        }
      ],
      "giaiThich": "Xem thay đổi theo thời gian dùng đoạn thẳng."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Muốn biểu diễn tỉ lệ phần trăm các loại sách trong thư viện, ta dùng biểu đồ gì? (nhập tên)",
      "dapAnChapNhan": [
        "quạt tròn",
        "biểu đồ quạt tròn",
        "biểu đồ hình quạt tròn"
      ],
      "giaiThich": "Tỉ lệ các phần trong tổng: quạt tròn."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Một biểu đồ quạt tròn có các phần 40%, 25%, 20%, 10%. Phần còn lại là bao nhiêu phần trăm? (nhập số)",
      "dapAnChapNhan": [
        "5"
      ],
      "giaiThich": "100 − 95 = 5."
    }
  ],
  "tuLuan": [
    {
      "de": "Phân loại dữ liệu và chọn biểu đồ: a) số học sinh của một lớp đi học đúng giờ mỗi ngày trong một tuần; b) tỉ lệ các môn thể thao yêu thích của cả lớp.",
      "loiGiai": "a) Số liệu rời rạc theo thời gian: biểu đồ đoạn thẳng (hoặc cột).\nb) Dữ liệu không là số, cần tỉ lệ: biểu đồ quạt tròn."
    },
    {
      "de": "Dữ liệu sau có hợp lí không: Tỉ lệ các loại trái cây yêu thích: cam 45%, xoài 30%, chuối 35%. Giải thích.",
      "loiGiai": "Không hợp lí vì tổng 45% + 30% + 35% = 110% > 100%."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b23",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Xác suất (theo đề cương trường)",
  "tenBai": "Xác suất thực nghiệm",
  "youtube": "https://www.youtube.com/watch?v=Yz8ZTJb_oXY",
  "lyThuyet": [
    {
      "truoc": "Thí nghiệm ngẫu nhiên và kết quả?",
      "sau": "Thí nghiệm ngẫu nhiên là việc làm mà ta không biết trước kết quả, nhưng biết các kết quả có thể xảy ra.\nVí dụ: tung đồng xu có hai kết quả: sấp hoặc ngửa."
    },
    {
      "truoc": "Biến cố là gì?",
      "sau": "Là một kết quả hay một nhóm kết quả của thí nghiệm.\nVí dụ: “Gieo xúc xắc được mặt chẵn” là biến cố."
    },
    {
      "truoc": "Xác suất thực nghiệm?",
      "sau": "Làm thí nghiệm n lần, biến cố E xảy ra k lần thì xác suất thực nghiệm của E là k/n.\nVí dụ: gieo xúc xắc 60 lần, được mặt 6 là 12 lần: 12/60 = 1/5."
    },
    {
      "truoc": "Ví dụ khác?",
      "sau": "Tung đồng xu 50 lần, được mặt sấp 28 lần: 28/50 = 14/25 = 0,56.\nXác suất thực nghiệm thay đổi tùy kết quả của từng lần làm thí nghiệm."
    },
    {
      "truoc": "Mối quan hệ với số lần thử?",
      "sau": "Số lần thử càng lớn thì xác suất thực nghiệm càng gần với khả năng thật sự xảy ra của biến cố."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Tung một đồng xu 40 lần, mặt sấp xuất hiện 18 lần. Xác suất thực nghiệm của mặt sấp là:",
      "phuongAn": [
        "18/40",
        "22/40",
        "18/22",
        "40/18"
      ],
      "dapAn": 0,
      "giaiThich": "k/n = 18/40 = 9/20."
    },
    {
      "loai": "chon",
      "cauHoi": "Gieo xúc xắc 30 lần, mặt 5 xuất hiện 6 lần. Xác suất thực nghiệm của mặt 5 là:",
      "phuongAn": [
        "1/6",
        "1/5",
        "6/24",
        "5/30"
      ],
      "dapAn": 1,
      "giaiThich": "6/30 = 1/5."
    },
    {
      "loai": "chon",
      "cauHoi": "Xác suất thực nghiệm của biến cố E bằng:",
      "phuongAn": [
        "số lần thí nghiệm trên số lần E xảy ra",
        "số lần E xảy ra trên tổng số lần thí nghiệm",
        "số kết quả có thể",
        "số lần E không xảy ra"
      ],
      "dapAn": 1,
      "giaiThich": "k/n."
    },
    {
      "loai": "chon",
      "cauHoi": "Một thí nghiệm ngẫu nhiên là thí nghiệm mà:",
      "phuongAn": [
        "biết chắc kết quả",
        "không biết trước kết quả nhưng biết các kết quả có thể xảy ra",
        "không có kết quả",
        "chỉ có một kết quả"
      ],
      "dapAn": 1,
      "giaiThich": "Đó là định nghĩa."
    },
    {
      "loai": "chon",
      "cauHoi": "Trong 50 lần thử, biến cố E xảy ra 20 lần. Xác suất thực nghiệm của E là:",
      "phuongAn": [
        "2/5",
        "3/5",
        "20/30",
        "1/2"
      ],
      "dapAn": 0,
      "giaiThich": "20/50 = 2/5."
    },
    {
      "loai": "chon",
      "cauHoi": "Gieo xúc xắc 60 lần, thấy mặt hợp số (4 hoặc 6) xuất hiện 20 lần. Xác suất thực nghiệm là:",
      "phuongAn": [
        "1/3",
        "1/2",
        "1/6",
        "2/3"
      ],
      "dapAn": 0,
      "giaiThich": "20/60 = 1/3."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về xác suất thực nghiệm:",
      "y": [
        {
          "noiDung": "Được tính bằng số lần biến cố xảy ra chia cho tổng số lần thử.",
          "dung": true
        },
        {
          "noiDung": "Luôn bằng nhau ở mọi lần làm thí nghiệm.",
          "dung": false
        },
        {
          "noiDung": "Luôn nằm từ 0 đến 1.",
          "dung": true
        },
        {
          "noiDung": "Số lần thử càng lớn thì càng phản ánh đúng khả năng xảy ra.",
          "dung": true
        }
      ],
      "giaiThich": "Kết quả mỗi lần làm thí nghiệm có thể khác nhau."
    },
    {
      "loai": "dungsai",
      "cauDan": "Tung đồng xu 10 lần được 7 lần sấp:",
      "y": [
        {
          "noiDung": "Xác suất thực nghiệm mặt sấp là 7/10.",
          "dung": true
        },
        {
          "noiDung": "Xác suất thực nghiệm mặt ngửa là 3/10.",
          "dung": true
        },
        {
          "noiDung": "Tổng hai xác suất thực nghiệm bằng 1.",
          "dung": true
        },
        {
          "noiDung": "Xác suất thực nghiệm mặt ngửa là 7/10.",
          "dung": false
        }
      ],
      "giaiThich": "Mặt ngửa xuất hiện 3 lần: 3/10."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Gieo xúc xắc 60 lần, mặt 6 xuất hiện 12 lần. Xác suất thực nghiệm của mặt 6 là phân số tối giản nào? (nhập dạng a/b)",
      "dapAnChapNhan": [
        "1/5"
      ],
      "giaiThich": "12/60 = 1/5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tung đồng xu 50 lần, mặt sấp 28 lần. Xác suất thực nghiệm của mặt sấp bằng bao nhiêu? (nhập số thập phân)",
      "dapAnChapNhan": [
        "0,56",
        "0.56"
      ],
      "giaiThich": "28/50 = 0,56."
    }
  ],
  "tuLuan": [
    {
      "de": "Một hộp có bi xanh và bi đỏ. Lấy ngẫu nhiên một bi, ghi màu rồi trả lại, làm 40 lần thì được 25 lần bi xanh. Tính xác suất thực nghiệm lấy được bi xanh, bi đỏ.",
      "loiGiai": "Bi xanh: 25/40 = 5/8.\nBi đỏ: (40 − 25)/40 = 15/40 = 3/8."
    },
    {
      "de": "Lan tung đồng xu 20 lần, được 12 lần sấp. Hoa tung 100 lần, được 53 lần sấp. Kết quả của bạn nào tin cậy hơn? Vì sao?",
      "loiGiai": "Lan: 12/20 = 0,6. Hoa: 53/100 = 0,53.\nKết quả của Hoa tin cậy hơn vì số lần thử lớn hơn nên gần với khả năng thật sự (0,5) hơn."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b24",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Xác suất (theo đề cương trường)",
  "tenBai": "Xác suất của biến cố",
  "youtube": "https://www.youtube.com/watch?v=W4m3UsAXmnU",
  "lyThuyet": [
    {
      "truoc": "Khi nào dùng công thức xác suất lí thuyết?",
      "sau": "Khi các kết quả của thí nghiệm có khả năng xảy ra như nhau (đồng khả năng).\nVí dụ: gieo con xúc xắc cân đối, tung đồng xu cân đối, lấy ngẫu nhiên một thẻ từ hộp."
    },
    {
      "truoc": "Công thức?",
      "sau": "P(E) = số kết quả thuận lợi cho E / tổng số kết quả có thể.\nKết quả thuận lợi là kết quả làm cho biến cố E xảy ra."
    },
    {
      "truoc": "Ví dụ gieo xúc xắc?",
      "sau": "Có 6 kết quả: 1, 2, 3, 4, 5, 6.\nP(mặt chẵn) = 3/6 = 1/2; P(mặt chia hết cho 3) = 2/6 = 1/3; P(mặt nguyên tố) = 3/6 = 1/2 (các số 2, 3, 5)."
    },
    {
      "truoc": "Biến cố chắc chắn và không thể?",
      "sau": "• Biến cố chắc chắn luôn xảy ra: xác suất bằng 1.\n• Biến cố không thể không bao giờ xảy ra: xác suất bằng 0.\nVới mọi biến cố: 0 ≤ P(E) ≤ 1."
    },
    {
      "truoc": "Ví dụ lấy bi?",
      "sau": "Hộp có 5 bi đỏ và 3 bi xanh, lấy ngẫu nhiên một bi.\nTổng số kết quả: 8.\nP(bi đỏ) = 5/8; P(bi xanh) = 3/8."
    },
    {
      "truoc": "Hai biến cố đối nhau?",
      "sau": "Nếu E và F đối nhau (xảy ra thì kia không, và luôn có một trong hai xảy ra) thì P(E) + P(F) = 1.\nVí dụ: P(đỏ) + P(xanh) = 5/8 + 3/8 = 1."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Gieo một con xúc xắc cân đối. Xác suất được mặt chẵn là:",
      "phuongAn": [
        "1/6",
        "1/3",
        "1/2",
        "2/3"
      ],
      "dapAn": 2,
      "giaiThich": "Có 3 mặt chẵn (2, 4, 6) trên 6: 1/2."
    },
    {
      "loai": "chon",
      "cauHoi": "Gieo một con xúc xắc cân đối. Xác suất được mặt có số chấm chia hết cho 3 là:",
      "phuongAn": [
        "1/6",
        "1/3",
        "1/2",
        "2/3"
      ],
      "dapAn": 1,
      "giaiThich": "Mặt 3 và mặt 6: 2/6 = 1/3."
    },
    {
      "loai": "chon",
      "cauHoi": "Hộp có 5 bi đỏ và 3 bi xanh. Xác suất lấy được bi đỏ là:",
      "phuongAn": [
        "3/8",
        "5/3",
        "5/8",
        "1/2"
      ],
      "dapAn": 2,
      "giaiThich": "5 bi đỏ trong tổng 8 bi."
    },
    {
      "loai": "chon",
      "cauHoi": "Biến cố không thể có xác suất bằng:",
      "phuongAn": [
        "0",
        "1",
        "1/2",
        "−1"
      ],
      "dapAn": 0,
      "giaiThich": "Biến cố không thể: xác suất 0."
    },
    {
      "loai": "chon",
      "cauHoi": "Biến cố chắc chắn có xác suất bằng:",
      "phuongAn": [
        "0",
        "1/2",
        "1",
        "2"
      ],
      "dapAn": 2,
      "giaiThich": "Biến cố chắc chắn: xác suất 1."
    },
    {
      "loai": "chon",
      "cauHoi": "Gieo xúc xắc cân đối. Xác suất được mặt có số chấm lớn hơn 4 là:",
      "phuongAn": [
        "1/6",
        "1/3",
        "1/2",
        "2/3"
      ],
      "dapAn": 1,
      "giaiThich": "Mặt 5 và 6: 2/6 = 1/3."
    },
    {
      "loai": "chon",
      "cauHoi": "Rút ngẫu nhiên một thẻ từ 10 thẻ ghi các số 1 đến 10. Xác suất rút được thẻ ghi số lẻ là:",
      "phuongAn": [
        "1/10",
        "1/5",
        "1/2",
        "3/5"
      ],
      "dapAn": 2,
      "giaiThich": "Có 5 số lẻ trên 10: 1/2."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về xác suất:",
      "y": [
        {
          "noiDung": "P(E) luôn nằm từ 0 đến 1.",
          "dung": true
        },
        {
          "noiDung": "Biến cố chắc chắn có xác suất 1.",
          "dung": true
        },
        {
          "noiDung": "Gieo xúc xắc cân đối, P(mặt 7) = 1/6.",
          "dung": false
        },
        {
          "noiDung": "Hai biến cố đối nhau có tổng xác suất bằng 1.",
          "dung": true
        }
      ],
      "giaiThich": "Con xúc xắc không có mặt 7, đó là biến cố không thể: P = 0."
    },
    {
      "loai": "dungsai",
      "cauDan": "Hộp có 4 thẻ ghi các số 1, 2, 3, 4. Rút ngẫu nhiên một thẻ:",
      "y": [
        {
          "noiDung": "P(số chẵn) = 1/2.",
          "dung": true
        },
        {
          "noiDung": "P(số lớn hơn 4) = 0.",
          "dung": true
        },
        {
          "noiDung": "P(số nhỏ hơn 5) = 1.",
          "dung": true
        },
        {
          "noiDung": "P(số 3) = 1/2.",
          "dung": false
        }
      ],
      "giaiThich": "P(số 3) = 1/4."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Gieo một con xúc xắc cân đối. Xác suất của biến cố “mặt xuất hiện là hợp số” là phân số tối giản nào? (nhập dạng a/b)",
      "dapAnChapNhan": [
        "1/3"
      ],
      "giaiThich": "Hợp số là 4 và 6: 2/6 = 1/3."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hộp có 7 bi đỏ và 3 bi vàng. Xác suất lấy được bi vàng bằng bao nhiêu? (nhập số thập phân)",
      "dapAnChapNhan": [
        "0,3",
        "0.3"
      ],
      "giaiThich": "3/10 = 0,3."
    }
  ],
  "tuLuan": [
    {
      "de": "Một hộp có 6 quả cầu ghi các số 1, 2, 3, 4, 5, 6. Lấy ngẫu nhiên một quả. Tính xác suất của các biến cố: a) số trên quả cầu là số nguyên tố; b) số trên quả cầu chia hết cho 2 và 3.",
      "loiGiai": "a) Số nguyên tố: 2, 3, 5 nên P = 3/6 = 1/2.\nb) Chia hết cho 2 và 3 (tức chia hết cho 6): chỉ có 6 nên P = 1/6."
    },
    {
      "de": "Lớp có 40 học sinh, trong đó 24 học sinh nữ. Chọn ngẫu nhiên một bạn. Tính xác suất chọn được bạn nam.",
      "loiGiai": "Số bạn nam: 40 − 24 = 16.\nP = 16/40 = 2/5."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l8-hk1-toan-b25",
  "lop": 8,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Luyện đề cuối kì I (bám dạng đề năm học trước)",
  "tenBai": "Luyện đề: hình bình hành – hình chữ nhật, hình chóp tứ giác đều, đọc bảng thống kê và xác suất",
  "youtube": "https://www.youtube.com/watch?v=sb9FeaB8zNM",
  "lyThuyet": [
    {
      "truoc": "Dấu hiệu nhận biết hình bình hành",
      "sau": "Tứ giác là hình bình hành nếu có một trong các dấu hiệu:\n• Các cặp cạnh đối song song.\n• Các cặp cạnh đối bằng nhau.\n• Một cặp cạnh đối vừa song song vừa bằng nhau.\n• Các góc đối bằng nhau.\n• Hai đường chéo cắt nhau tại trung điểm của mỗi đường.\nLưu ý: chỉ “một cặp cạnh đối song song” hoặc chỉ “một cặp cạnh đối bằng nhau” thì chưa đủ."
    },
    {
      "truoc": "Dấu hiệu nhận biết hình chữ nhật",
      "sau": "• Tứ giác có ba góc vuông.\n• Hình bình hành có một góc vuông.\n• Hình bình hành có hai đường chéo bằng nhau.\nMẹo: nhìn hình vẽ xem đã là hình bình hành chưa, rồi bổ sung điều kiện “một góc vuông” hoặc “hai đường chéo bằng nhau”."
    },
    {
      "truoc": "Hình chóp tứ giác đều",
      "sau": "Mặt đáy là hình vuông; các mặt bên là các tam giác cân bằng nhau, chung đỉnh; chân đường cao trùng tâm của đáy.\nHình chóp tam giác đều có mặt đáy là tam giác đều."
    },
    {
      "truoc": "Xác suất của biến cố (kết quả đồng khả năng)",
      "sau": "P(A) = số kết quả thuận lợi cho A / tổng số kết quả có thể.\nVí dụ: hộp có 20 quả bóng cùng kích thước: 8 đỏ, 7 xanh, 5 vàng. P(lấy được quả vàng) = 5/20 = 1/4."
    },
    {
      "truoc": "Xác suất thực nghiệm",
      "sau": "= số lần biến cố xảy ra / tổng số lần thử.\nKhi số lần thử càng lớn, xác suất thực nghiệm càng gần xác suất lí thuyết.\nVí dụ: gieo xúc xắc rất nhiều lần, xác suất thực nghiệm của biến cố “mặt xuất hiện có số chấm là hợp số” (4 hoặc 6) gần với 2/6 = 1/3."
    },
    {
      "truoc": "Đọc bảng thống kê",
      "sau": "Câu hỏi “năm nào lớn nhất”: so sánh các số trong hàng dữ liệu.\nTính xác suất từ bảng: lấy số trường hợp cần tìm chia cho tổng.\nVí dụ: bảng xe bán được gồm 25 xe trắng, 45 đen, 23 đỏ, 12 xanh, 5 xám (tổng 110): P(xe trắng) = 25/110 = 5/22 ≈ 0,23."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Điền vào dấu “…”: “Tứ giác có một cặp cạnh đối … là hình bình hành.”",
      "phuongAn": [
        "song song",
        "bằng nhau",
        "song song và bằng nhau",
        "song song hoặc bằng nhau"
      ],
      "dapAn": 2,
      "giaiThich": "Cần cả hai điều kiện."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình bình hành ABCD là hình chữ nhật khi:",
      "phuongAn": [
        "hai đường chéo bằng nhau",
        "hai cạnh kề bằng nhau",
        "hai đường chéo vuông góc",
        "hai cạnh đối bằng nhau"
      ],
      "dapAn": 0,
      "giaiThich": "Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình chóp tứ giác đều có mặt đáy là:",
      "phuongAn": [
        "tam giác cân",
        "hình vuông",
        "hình chữ nhật",
        "hình thoi"
      ],
      "dapAn": 1,
      "giaiThich": "Đáy là hình vuông."
    },
    {
      "loai": "chon",
      "cauHoi": "Hộp có 20 quả bóng cùng kích thước: 8 đỏ, 7 xanh, 5 vàng. Xác suất lấy được quả bóng vàng là:",
      "phuongAn": [
        "1/4",
        "1/5",
        "1/2",
        "5/8"
      ],
      "dapAn": 0,
      "giaiThich": "5/20 = 1/4."
    },
    {
      "loai": "chon",
      "cauHoi": "Một cửa hàng bán 25 xe trắng, 45 xe đen, 23 xe đỏ, 12 xe xanh, 5 xe xám. Chọn ngẫu nhiên một khách hàng. Xác suất khách mua xe trắng xấp xỉ:",
      "phuongAn": [
        "0,23",
        "0,45",
        "0,05",
        "0,5"
      ],
      "dapAn": 0,
      "giaiThich": "25/110 ≈ 0,23."
    },
    {
      "loai": "chon",
      "cauHoi": "Lớp có 40 học sinh, tỉ lệ học sinh nam là 3/5. Xác suất chọn ra học sinh nữ là:",
      "phuongAn": [
        "3/5",
        "1/5",
        "2/5",
        "1/2"
      ],
      "dapAn": 2,
      "giaiThich": "Tỉ lệ nữ là 1 − 3/5 = 2/5."
    },
    {
      "loai": "chon",
      "cauHoi": "Khi số lần gieo xúc xắc càng lớn, xác suất thực nghiệm của biến cố “mặt có số chấm là hợp số” càng gần số nào?",
      "phuongAn": [
        "1/6",
        "1/3",
        "1/2",
        "2/3"
      ],
      "dapAn": 1,
      "giaiThich": "Hợp số: 4 và 6, nên 2/6 = 1/3."
    },
    {
      "loai": "chon",
      "cauHoi": "Diện tích rừng trồng tập trung (nghìn ha) các năm 2019 đến 2023 lần lượt là 5; 7; 6; 9; 8. Năm có diện tích lớn nhất là:",
      "phuongAn": [
        "2019",
        "2021",
        "2022",
        "2023"
      ],
      "dapAn": 2,
      "giaiThich": "9 nghìn ha, năm 2022."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về tứ giác đặc biệt:",
      "y": [
        {
          "noiDung": "Tứ giác có hai cặp cạnh đối bằng nhau là hình bình hành.",
          "dung": true
        },
        {
          "noiDung": "Tứ giác chỉ có một cặp cạnh đối bằng nhau là hình bình hành.",
          "dung": false
        },
        {
          "noiDung": "Hình bình hành có một góc vuông là hình chữ nhật.",
          "dung": true
        },
        {
          "noiDung": "Hình bình hành có hai đường chéo vuông góc là hình chữ nhật.",
          "dung": false
        }
      ],
      "giaiThich": "Hai đường chéo vuông góc là dấu hiệu của hình thoi."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về xác suất:",
      "y": [
        {
          "noiDung": "Xác suất của biến cố luôn nằm từ 0 đến 1.",
          "dung": true
        },
        {
          "noiDung": "Xác suất thực nghiệm luôn đúng bằng xác suất lí thuyết sau 10 lần thử.",
          "dung": false
        },
        {
          "noiDung": "Số lần thử càng nhiều thì xác suất thực nghiệm càng gần xác suất lí thuyết.",
          "dung": true
        },
        {
          "noiDung": "Xác suất có thể bằng 2.",
          "dung": false
        }
      ],
      "giaiThich": "Xác suất không vượt quá 1."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Điền số: Hộp có 4 quả bóng đỏ và 6 quả bóng xanh. Xác suất lấy được quả bóng đỏ là ____ (số thập phân).",
      "dapAnChapNhan": [
        "0,4",
        "0.4"
      ],
      "giaiThich": "4/10 = 0,4."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Điền từ: Hình chóp tứ giác đều có mặt đáy là hình ____. (một từ)",
      "dapAnChapNhan": [
        "vuông"
      ],
      "giaiThich": "Hình vuông."
    }
  ],
  "tuLuan": [
    {
      "de": "Cho tứ giác ABCD có AB // CD và AB = CD. Chứng minh ABCD là hình bình hành. Cần thêm điều kiện nào để ABCD là hình chữ nhật?",
      "loiGiai": "Gợi ý: AB // CD và AB = CD nên ABCD là hình bình hành (một cặp cạnh đối vừa song song vừa bằng nhau). Để là hình chữ nhật cần thêm: có một góc vuông hoặc hai đường chéo AC = BD."
    },
    {
      "de": "Một hộp có 12 quả cầu cùng kích thước: 3 đỏ, 4 xanh, 5 vàng. Tính xác suất lấy được quả cầu không phải màu vàng.",
      "loiGiai": "Gợi ý: số quả không vàng = 3 + 4 = 7; P = 7/12."
    }
  ],
  "canKiemTra": true
});

