/* TOÁN 9 – HỌC KỲ 1 – Kết nối tri thức. Bài ôn theo SGK; đáp án do soạn tự động, giáo viên nên rà lại. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  "id": "l9-hk1-toan-b01",
  "lop": 9,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 9 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 1–2. Phương trình và hệ hai phương trình bậc nhất hai ẩn",
  "youtube": "https://www.youtube.com/watch?v=Il3OIbc8Pqg",
  "lyThuyet": [
    {
      "truoc": "Phương trình bậc nhất hai ẩn",
      "sau": "Dạng ax + by = c (a, b không đồng thời bằng 0). Mỗi cặp số (x₀; y₀) thỏa mãn là một nghiệm.\nPhương trình có vô số nghiệm; các nghiệm biểu diễn bởi một đường thẳng."
    },
    {
      "truoc": "Hệ hai phương trình bậc nhất hai ẩn",
      "sau": "Hệ gồm hai phương trình ax + by = c và a′x + b′y = c′. Nghiệm của hệ là cặp số thỏa mãn cả hai phương trình."
    },
    {
      "truoc": "Giải bằng phương pháp thế",
      "sau": "Rút một ẩn từ phương trình này, thế vào phương trình kia để được phương trình một ẩn, giải rồi suy ra ẩn còn lại."
    },
    {
      "truoc": "Giải bằng phương pháp cộng đại số",
      "sau": "Nhân hai vế mỗi phương trình với số thích hợp để hệ số của một ẩn bằng nhau hoặc đối nhau, rồi cộng (hoặc trừ) từng vế để khử ẩn đó.\nVí dụ: {x + y = 5; x − y = 1} cộng lại được 2x = 6, suy ra x = 3, y = 2."
    },
    {
      "truoc": "Số nghiệm của hệ",
      "sau": "Mỗi phương trình ứng với một đường thẳng:\n• Hai đường thẳng cắt nhau: hệ có đúng một nghiệm.\n• Hai đường thẳng song song: hệ vô nghiệm.\n• Hai đường thẳng trùng nhau: hệ có vô số nghiệm."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Cặp (2; 1) là nghiệm của phương trình nào?",
      "phuongAn": [
        "x + y = 4",
        "x + 2y = 4",
        "2x − y = 4",
        "x − 2y = 4"
      ],
      "dapAn": 1,
      "giaiThich": "Thay vào: 2 + 2·1 = 4, đúng. Các phương trình còn lại cho 3, 3, 0."
    },
    {
      "loai": "chon",
      "cauHoi": "Nghiệm của hệ {x + y = 5; x − y = 1} là:",
      "phuongAn": [
        "(2; 3)",
        "(3; 2)",
        "(4; 1)",
        "(1; 4)"
      ],
      "dapAn": 1,
      "giaiThich": "Cộng hai vế: 2x = 6 nên x = 3, y = 2."
    },
    {
      "loai": "chon",
      "cauHoi": "Nghiệm của hệ {2x + y = 7; x − y = 2} là:",
      "phuongAn": [
        "(3; 1)",
        "(2; 3)",
        "(1; 5)",
        "(4; −1)"
      ],
      "dapAn": 0,
      "giaiThich": "Cộng hai vế: 3x = 9 nên x = 3; thế vào x − y = 2 được y = 1."
    },
    {
      "loai": "chon",
      "cauHoi": "Hệ {x + y = 2; 2x + 2y = 5}:",
      "phuongAn": [
        "Có một nghiệm",
        "Vô nghiệm",
        "Vô số nghiệm",
        "Có hai nghiệm"
      ],
      "dapAn": 1,
      "giaiThich": "Nhân phương trình đầu với 2 được 2x + 2y = 4, mâu thuẫn với 2x + 2y = 5."
    },
    {
      "loai": "chon",
      "cauHoi": "Hệ {x − y = 1; 2x − 2y = 2}:",
      "phuongAn": [
        "Có một nghiệm",
        "Vô nghiệm",
        "Vô số nghiệm",
        "Có hai nghiệm"
      ],
      "dapAn": 2,
      "giaiThich": "Phương trình thứ hai là phương trình thứ nhất nhân 2 nên hai đường thẳng trùng nhau."
    },
    {
      "loai": "chon",
      "cauHoi": "Phương trình nào là phương trình bậc nhất hai ẩn?",
      "phuongAn": [
        "x² + y = 1",
        "3x − 2y = 5",
        "xy = 2",
        "1/x + y = 3"
      ],
      "dapAn": 1,
      "giaiThich": "Chỉ 3x − 2y = 5 có dạng ax + by = c."
    },
    {
      "loai": "dungsai",
      "cauDan": "Hệ {x + y = 3; x − y = 1}:",
      "y": [
        {
          "noiDung": "Có nghiệm (2; 1)",
          "dung": true
        },
        {
          "noiDung": "Có nghiệm (1; 2)",
          "dung": false
        },
        {
          "noiDung": "Có đúng một nghiệm",
          "dung": true
        },
        {
          "noiDung": "Vô nghiệm",
          "dung": false
        }
      ],
      "giaiThich": "Cộng hai vế được x = 2, y = 1; hệ có nghiệm duy nhất."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về số nghiệm của hệ:",
      "y": [
        {
          "noiDung": "Phương trình bậc nhất hai ẩn có vô số nghiệm",
          "dung": true
        },
        {
          "noiDung": "Hai đường thẳng song song thì hệ có vô số nghiệm",
          "dung": false
        },
        {
          "noiDung": "Hai đường thẳng cắt nhau thì hệ có một nghiệm duy nhất",
          "dung": true
        },
        {
          "noiDung": "Phương pháp cộng chỉ dùng khi hệ số bằng nhau",
          "dung": false
        }
      ],
      "giaiThich": "Hai đường thẳng song song thì hệ vô nghiệm. Phương pháp cộng dùng được sau khi nhân để hệ số bằng nhau hoặc đối nhau."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Giải hệ {x + y = 7; x − y = 3}. Tìm x.",
      "dapAnChapNhan": [
        "5"
      ],
      "giaiThich": "Cộng hai vế: 2x = 10 nên x = 5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hệ {3x + y = 10; x = 2}. Tìm y.",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "Thế x = 2: 6 + y = 10 nên y = 4."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hệ {2x + 3y = 12; x = 3}. Tìm y.",
      "dapAnChapNhan": [
        "2"
      ],
      "giaiThich": "Thế x = 3: 6 + 3y = 12 nên y = 2."
    }
  ],
  "tuLuan": [
    {
      "de": "Giải hệ {2x − y = 3; x + 2y = 4}.",
      "loiGiai": "Gợi ý: từ phương trình đầu y = 2x − 3. Thế vào phương trình sau: x + 2(2x − 3) = 4, suy ra 5x = 10, x = 2, y = 1. Nghiệm (2; 1)."
    },
    {
      "de": "Giải hệ {3x + 2y = 7; 2x − 3y = −4}.",
      "loiGiai": "Gợi ý: nhân phương trình đầu với 3 và phương trình sau với 2: 9x + 6y = 21 và 4x − 6y = −8. Cộng lại: 13x = 13, x = 1; thế vào được y = 2. Nghiệm (1; 2)."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l9-hk1-toan-b04",
  "lop": 9,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 9 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 4–6. Phương trình quy về bậc nhất một ẩn. Bất đẳng thức. Bất phương trình bậc nhất một ẩn",
  "youtube": "https://www.youtube.com/watch?v=NuS3EmRv4bY",
  "lyThuyet": [
    {
      "truoc": "Phương trình tích",
      "sau": "A(x)·B(x) = 0 khi A(x) = 0 hoặc B(x) = 0.\nVí dụ: (x − 2)(x + 3) = 0 có nghiệm x = 2 hoặc x = −3."
    },
    {
      "truoc": "Phương trình chứa ẩn ở mẫu",
      "sau": "Các bước: tìm điều kiện xác định (mẫu khác 0) → quy đồng, khử mẫu → giải phương trình → đối chiếu điều kiện để nhận hoặc loại nghiệm."
    },
    {
      "truoc": "Tính chất của bất đẳng thức",
      "sau": "Cho a < b:\n• Cộng cùng một số: a + c < b + c.\n• Nhân với số dương c: ac < bc.\n• Nhân với số âm c: ac > bc (đổi chiều)."
    },
    {
      "truoc": "Bất phương trình bậc nhất một ẩn",
      "sau": "Dạng ax + b < 0 (hoặc >, ≤, ≥) với a khác 0. Chuyển vế, rồi chia hai vế cho a; nếu a âm thì đổi chiều.\nVí dụ: 2x − 6 > 0 ⇔ x > 3; −3x ≥ 6 ⇔ x ≤ −2."
    },
    {
      "truoc": "Mẹo ghi nhớ",
      "sau": "Nhân hoặc chia hai vế bất đẳng thức cho số âm thì phải đổi chiều. Phương trình chứa ẩn ở mẫu luôn tìm điều kiện xác định trước và đối chiếu nghiệm sau."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Nghiệm của phương trình (x − 2)(x + 3) = 0 là:",
      "phuongAn": [
        "x = 2 hoặc x = −3",
        "x = −2 hoặc x = 3",
        "x = 2 và x = 3",
        "x = −2 hoặc x = −3"
      ],
      "dapAn": 0,
      "giaiThich": "x − 2 = 0 hoặc x + 3 = 0."
    },
    {
      "loai": "chon",
      "cauHoi": "Điều kiện xác định của 1/(x − 1) = 2 là:",
      "phuongAn": [
        "x ≠ 0",
        "x ≠ 1",
        "x ≠ 2",
        "x > 1"
      ],
      "dapAn": 1,
      "giaiThich": "Mẫu x − 1 phải khác 0."
    },
    {
      "loai": "chon",
      "cauHoi": "Cho a < b. Khẳng định đúng là:",
      "phuongAn": [
        "−2a < −2b",
        "−2a > −2b",
        "a + 1 > b + 1",
        "3a > 3b"
      ],
      "dapAn": 1,
      "giaiThich": "Nhân hai vế với số âm thì đổi chiều bất đẳng thức."
    },
    {
      "loai": "chon",
      "cauHoi": "Nghiệm của bất phương trình 2x − 6 > 0 là:",
      "phuongAn": [
        "x > 3",
        "x < 3",
        "x > −3",
        "x ≥ 3"
      ],
      "dapAn": 0,
      "giaiThich": "2x > 6 nên x > 3."
    },
    {
      "loai": "chon",
      "cauHoi": "Nghiệm của bất phương trình −3x ≥ 6 là:",
      "phuongAn": [
        "x ≥ −2",
        "x ≤ −2",
        "x ≥ 2",
        "x ≤ 2"
      ],
      "dapAn": 1,
      "giaiThich": "Chia hai vế cho −3 (âm) nên đổi chiều: x ≤ −2."
    },
    {
      "loai": "chon",
      "cauHoi": "Giá trị nào là nghiệm của bất phương trình 3x + 1 < 10?",
      "phuongAn": [
        "x = 4",
        "x = 3",
        "x = 2",
        "x = 5"
      ],
      "dapAn": 2,
      "giaiThich": "3x < 9 nên x < 3; chỉ x = 2 thỏa mãn."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về bất phương trình:",
      "y": [
        {
          "noiDung": "Nhân hai vế với số âm phải đổi chiều",
          "dung": true
        },
        {
          "noiDung": "x = 0 là nghiệm của x + 1 > 0",
          "dung": true
        },
        {
          "noiDung": "x = 0 là nghiệm của x − 1 > 0",
          "dung": false
        },
        {
          "noiDung": "Mọi bất phương trình bậc nhất đều vô nghiệm",
          "dung": false
        }
      ],
      "giaiThich": "Với x = 0: 0 + 1 > 0 đúng; 0 − 1 > 0 sai. Bất phương trình bậc nhất luôn có nghiệm."
    },
    {
      "loai": "dungsai",
      "cauDan": "Phương trình (2x − 4)(x + 1) = 0:",
      "y": [
        {
          "noiDung": "x = 2 là nghiệm",
          "dung": true
        },
        {
          "noiDung": "x = −1 là nghiệm",
          "dung": true
        },
        {
          "noiDung": "x = 1 là nghiệm",
          "dung": false
        },
        {
          "noiDung": "Có ba nghiệm",
          "dung": false
        }
      ],
      "giaiThich": "2x − 4 = 0 cho x = 2; x + 1 = 0 cho x = −1; phương trình có hai nghiệm."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Nghiệm nguyên dương lớn nhất của bất phương trình x − 2 < 3 là bao nhiêu?",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "x < 5 nên nghiệm nguyên dương lớn nhất là 4."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Giải (x − 5)(2x + 6) = 0. Tổng hai nghiệm là bao nhiêu?",
      "dapAnChapNhan": [
        "2"
      ],
      "giaiThich": "x = 5 hoặc x = −3; tổng bằng 2."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Bất phương trình 2x ≤ 7 có bao nhiêu nghiệm nguyên không âm?",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "x ≤ 3,5 nên x ∈ {0, 1, 2, 3}."
    }
  ],
  "tuLuan": [
    {
      "de": "Giải bất phương trình 5x − 8 ≤ 2x + 4.",
      "loiGiai": "Gợi ý: 5x − 2x ≤ 4 + 8, suy ra 3x ≤ 12, x ≤ 4."
    },
    {
      "de": "Giải phương trình (x + 1)/(x − 1) = 3.",
      "loiGiai": "Gợi ý: điều kiện x ≠ 1. Khử mẫu: x + 1 = 3(x − 1), suy ra x + 1 = 3x − 3, 2x = 4, x = 2. Thỏa điều kiện nên nghiệm là x = 2."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l9-hk1-toan-b09",
  "lop": 9,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 9 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 7–10. Căn thức: rút gọn biểu thức chứa căn và căn bậc ba",
  "youtube": "https://www.youtube.com/watch?v=0pJjIzMQU4k",
  "lyThuyet": [
    {
      "truoc": "Căn bậc hai và hằng đẳng thức",
      "sau": "• √A xác định khi A ≥ 0; √81 = 9 (căn bậc hai số học).\n• √(A²) = |A|. Ví dụ √((−5)²) = 5."
    },
    {
      "truoc": "Khai căn với phép nhân, phép chia",
      "sau": "• √(ab) = √a·√b (a, b ≥ 0).\n• √(a/b) = √a / √b (a ≥ 0, b > 0).\nVí dụ: √2·√8 = √16 = 4."
    },
    {
      "truoc": "Đưa thừa số ra ngoài dấu căn và trục căn thức ở mẫu",
      "sau": "• √(A²·B) = |A|·√B (B ≥ 0). Ví dụ √12 = √(4·3) = 2√3.\n• Trục căn thức: 1/√a = √a / a. Ví dụ 6/√3 = 6√3/3 = 2√3."
    },
    {
      "truoc": "Căn bậc ba",
      "sau": "∛a là số x sao cho x³ = a. Căn bậc ba xác định với mọi a.\nVí dụ: ∛8 = 2; ∛(−27) = −3; ∛125 = 5."
    },
    {
      "truoc": "Mẹo ghi nhớ",
      "sau": "√(A²) = |A|. Rút gọn căn: tách số chính phương ra ngoài (√12 = 2√3), sau đó cộng trừ các căn đồng dạng. Mẫu có căn thì trục căn thức."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "√81 bằng:",
      "phuongAn": [
        "9",
        "−9",
        "±9",
        "81"
      ],
      "dapAn": 0,
      "giaiThich": "Căn bậc hai số học của 81 là 9."
    },
    {
      "loai": "chon",
      "cauHoi": "√(x − 3) xác định khi:",
      "phuongAn": [
        "x ≥ 3",
        "x > 3",
        "x ≤ 3",
        "x ≥ 0"
      ],
      "dapAn": 0,
      "giaiThich": "Biểu thức trong căn phải không âm: x − 3 ≥ 0."
    },
    {
      "loai": "chon",
      "cauHoi": "√12 bằng:",
      "phuongAn": [
        "2√3",
        "3√2",
        "4√3",
        "6"
      ],
      "dapAn": 0,
      "giaiThich": "√12 = √(4·3) = 2√3."
    },
    {
      "loai": "chon",
      "cauHoi": "√2·√8 bằng:",
      "phuongAn": [
        "4",
        "2√2",
        "16",
        "10"
      ],
      "dapAn": 0,
      "giaiThich": "√2·√8 = √16 = 4."
    },
    {
      "loai": "chon",
      "cauHoi": "6/√3 bằng:",
      "phuongAn": [
        "2√3",
        "3√2",
        "√3",
        "6√3"
      ],
      "dapAn": 0,
      "giaiThich": "6/√3 = 6√3/3 = 2√3."
    },
    {
      "loai": "chon",
      "cauHoi": "∛(−27) bằng:",
      "phuongAn": [
        "3",
        "−3",
        "−9",
        "không xác định"
      ],
      "dapAn": 1,
      "giaiThich": "(−3)³ = −27."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về √(A²):",
      "y": [
        {
          "noiDung": "√((−5)²) = 5",
          "dung": true
        },
        {
          "noiDung": "√((−5)²) = −5",
          "dung": false
        },
        {
          "noiDung": "√(x²) = |x|",
          "dung": true
        },
        {
          "noiDung": "√(x²) = x với mọi x",
          "dung": false
        }
      ],
      "giaiThich": "√(x²) = |x|, chỉ bằng x khi x ≥ 0."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về căn bậc ba:",
      "y": [
        {
          "noiDung": "∛8 = 2",
          "dung": true
        },
        {
          "noiDung": "∛(−1) = −1",
          "dung": true
        },
        {
          "noiDung": "∛x chỉ xác định khi x ≥ 0",
          "dung": false
        },
        {
          "noiDung": "∛64 = 8",
          "dung": false
        }
      ],
      "giaiThich": "Căn bậc ba xác định với mọi số thực; ∛64 = 4 vì 4³ = 64."
    },
    {
      "loai": "traloingan",
      "cauHoi": "√45 = a√5. Tìm a.",
      "dapAnChapNhan": [
        "3"
      ],
      "giaiThich": "√45 = √(9·5) = 3√5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "√50 − √18 = k√2. Tìm k.",
      "dapAnChapNhan": [
        "2"
      ],
      "giaiThich": "5√2 − 3√2 = 2√2."
    },
    {
      "loai": "traloingan",
      "cauHoi": "∛125 bằng bao nhiêu?",
      "dapAnChapNhan": [
        "5"
      ],
      "giaiThich": "5³ = 125."
    }
  ],
  "tuLuan": [
    {
      "de": "Rút gọn A = √27 − 2√12 + √75.",
      "loiGiai": "Gợi ý: √27 = 3√3; 2√12 = 4√3; √75 = 5√3. A = 3√3 − 4√3 + 5√3 = 4√3."
    },
    {
      "de": "Tính B = (√5 + √3)(√5 − √3) và giải phương trình √(2x − 1) = 3.",
      "loiGiai": "Gợi ý: B = 5 − 3 = 2. Với phương trình: điều kiện 2x − 1 ≥ 0; bình phương hai vế được 2x − 1 = 9, nên x = 5 (thỏa điều kiện)."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l9-hk1-toan-b11",
  "lop": 9,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 9 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 11–12. Tỉ số lượng giác của góc nhọn và hệ thức trong tam giác vuông",
  "youtube": "https://www.youtube.com/watch?v=hFI8wkqMXCo",
  "lyThuyet": [
    {
      "truoc": "Tỉ số lượng giác của góc nhọn",
      "sau": "Tam giác ABC vuông tại A, góc nhọn B:\n• sin B = cạnh đối / cạnh huyền = AC / BC.\n• cos B = cạnh kề / cạnh huyền = AB / BC.\n• tan B = cạnh đối / cạnh kề = AC / AB.\n• cot B = cạnh kề / cạnh đối = AB / AC."
    },
    {
      "truoc": "Góc phụ nhau và giá trị đặc biệt",
      "sau": "• Nếu α + β = 90° thì sin α = cos β và tan α = cot β.\n• sin²α + cos²α = 1; tan α = sin α / cos α.\n• sin 30° = 1/2; cos 30° = √3/2; sin 45° = cos 45° = √2/2; tan 45° = 1; sin 60° = √3/2; cos 60° = 1/2."
    },
    {
      "truoc": "Hệ thức giữa cạnh và góc",
      "sau": "Tam giác ABC vuông tại A (a = BC, b = AC, c = AB):\n• b = a·sin B = a·cos C.\n• c = a·sin C = a·cos B.\n• b = c·tan B = c·cot C.\nDùng để tính cạnh và góc của tam giác vuông."
    },
    {
      "truoc": "Ví dụ mẫu",
      "sau": "Tam giác ABC vuông tại A, AB = 3, AC = 4, BC = 5:\nsin B = 4/5; cos B = 3/5; tan B = 4/3; cot B = 3/4."
    },
    {
      "truoc": "Mẹo ghi nhớ",
      "sau": "Nhớ “sin đi học, cos không hư, tan đoàn kết, cot kết đoàn”: sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Trong tam giác ABC vuông tại A, sin B bằng:",
      "phuongAn": [
        "AC/BC",
        "AB/BC",
        "AC/AB",
        "AB/AC"
      ],
      "dapAn": 0,
      "giaiThich": "Cạnh đối góc B là AC, cạnh huyền là BC."
    },
    {
      "loai": "chon",
      "cauHoi": "Trong tam giác ABC vuông tại A, tan B bằng:",
      "phuongAn": [
        "AC/AB",
        "AB/AC",
        "AC/BC",
        "AB/BC"
      ],
      "dapAn": 0,
      "giaiThich": "tan B = cạnh đối / cạnh kề = AC / AB."
    },
    {
      "loai": "chon",
      "cauHoi": "sin 30° bằng:",
      "phuongAn": [
        "√3/2",
        "1/2",
        "√2/2",
        "1"
      ],
      "dapAn": 1,
      "giaiThich": "Giá trị đặc biệt: sin 30° = 1/2."
    },
    {
      "loai": "chon",
      "cauHoi": "tan 45° bằng:",
      "phuongAn": [
        "0",
        "1",
        "√2",
        "√3/3"
      ],
      "dapAn": 1,
      "giaiThich": "Tam giác vuông cân có hai cạnh góc vuông bằng nhau nên tan 45° = 1."
    },
    {
      "loai": "chon",
      "cauHoi": "Nếu α + β = 90° thì:",
      "phuongAn": [
        "sin α = cos β",
        "sin α = sin β",
        "tan α = tan β",
        "cos α = tan β"
      ],
      "dapAn": 0,
      "giaiThich": "Hai góc phụ nhau thì sin góc này bằng cos góc kia."
    },
    {
      "loai": "chon",
      "cauHoi": "Tam giác ABC vuông tại A, BC = 10 cm, ∠B = 30°. Độ dài AC là:",
      "phuongAn": [
        "5 cm",
        "10 cm",
        "5√3 cm",
        "20 cm"
      ],
      "dapAn": 0,
      "giaiThich": "AC = BC·sin 30° = 10·1/2 = 5 cm."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về tỉ số lượng giác:",
      "y": [
        {
          "noiDung": "sin²α + cos²α = 1",
          "dung": true
        },
        {
          "noiDung": "sin 60° = 1/2",
          "dung": false
        },
        {
          "noiDung": "tan α = sin α / cos α",
          "dung": true
        },
        {
          "noiDung": "cot 45° = 0",
          "dung": false
        }
      ],
      "giaiThich": "sin 60° = √3/2 còn cos 60° = 1/2; cot 45° = 1."
    },
    {
      "loai": "dungsai",
      "cauDan": "Tam giác ABC vuông tại A, AB = 3, AC = 4, BC = 5:",
      "y": [
        {
          "noiDung": "sin B = 4/5",
          "dung": true
        },
        {
          "noiDung": "cos B = 3/5",
          "dung": true
        },
        {
          "noiDung": "tan B = 3/4",
          "dung": false
        },
        {
          "noiDung": "cot B = 4/3",
          "dung": false
        }
      ],
      "giaiThich": "tan B = AC/AB = 4/3 và cot B = AB/AC = 3/4."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tam giác ABC vuông tại A có AB = 6, AC = 8. Độ dài BC là bao nhiêu?",
      "dapAnChapNhan": [
        "10"
      ],
      "giaiThich": "BC² = 6² + 8² = 100 nên BC = 10."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Với tam giác trên, sin C bằng bao nhiêu? (viết số thập phân)",
      "dapAnChapNhan": [
        "0,6",
        "0.6",
        "3/5"
      ],
      "giaiThich": "sin C = AB/BC = 6/10 = 0,6."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Mỗi góc nhọn của tam giác vuông cân bằng bao nhiêu độ?",
      "dapAnChapNhan": [
        "45"
      ],
      "giaiThich": "Hai góc nhọn bằng nhau và tổng 90° nên mỗi góc 45°."
    }
  ],
  "tuLuan": [
    {
      "de": "Tam giác ABC vuông tại A có BC = 20 cm và ∠B = 60°. Tính AB và AC.",
      "loiGiai": "Gợi ý: AB = BC·cos 60° = 20·1/2 = 10 cm. AC = BC·sin 60° = 20·√3/2 = 10√3 cm ≈ 17,3 cm."
    },
    {
      "de": "Chiếc thang dài 4 m tựa vào tường, tạo với mặt đất góc 60°. Chân thang cách tường bao nhiêu mét?",
      "loiGiai": "Gợi ý: khoảng cách từ chân thang đến tường là cạnh kề góc 60°: 4·cos 60° = 4·1/2 = 2 m."
    }
  ],
  "canKiemTra": true
});

