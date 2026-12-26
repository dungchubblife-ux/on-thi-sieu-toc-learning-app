/* TOÁN 6 – HỌC KỲ 1 – Kết nối tri thức. Bài ôn theo SGK; đáp án do soạn tự động, giáo viên nên rà lại. */
window.APP_DATA = window.APP_DATA || [];

window.APP_DATA.push({
  "id": "l6-hk1-toan-b06",
  "lop": 6,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 6 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 6–7. Lũy thừa với số mũ tự nhiên. Thứ tự thực hiện các phép tính",
  "youtube": "https://www.youtube.com/watch?v=uugnkDVM7IU",
  "lyThuyet": [
    {
      "truoc": "Lũy thừa là gì?",
      "sau": "aⁿ = a · a · … · a (n thừa số a). a là cơ số, n là số mũ.\n• a¹ = a; a² đọc là “a bình phương”; a³ đọc là “a lập phương”.\n• Quy ước a⁰ = 1 (a khác 0).\nVí dụ: 2³ = 2·2·2 = 8."
    },
    {
      "truoc": "Nhân và chia hai lũy thừa cùng cơ số",
      "sau": "• aᵐ · aⁿ = aᵐ⁺ⁿ (cộng số mũ).\n• aᵐ : aⁿ = aᵐ⁻ⁿ (trừ số mũ), với a khác 0 và m ≥ n.\nVí dụ: 3²·3⁴ = 3⁶; 5⁷ : 5⁴ = 5³."
    },
    {
      "truoc": "Thứ tự thực hiện phép tính (không có ngoặc)",
      "sau": "Lũy thừa → nhân, chia → cộng, trừ.\nCác phép tính cùng cấp thì làm từ trái sang phải.\nVí dụ: 2 + 3·4² = 2 + 3·16 = 2 + 48 = 50."
    },
    {
      "truoc": "Thứ tự thực hiện phép tính (có ngoặc)",
      "sau": "Làm trong ngoặc trước: ngoặc tròn ( ) → ngoặc vuông [ ] → ngoặc nhọn { }.\nVí dụ: (12 − 4)·3 : 6 = 8·3 : 6 = 24 : 6 = 4."
    },
    {
      "truoc": "Mẹo ghi nhớ",
      "sau": "aⁿ có n thừa số a. Nhân cùng cơ số thì cộng mũ, chia thì trừ mũ.\nThứ tự: ngoặc → lũy thừa → nhân, chia → cộng, trừ."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "2⁵ bằng bao nhiêu?",
      "phuongAn": [
        "10",
        "16",
        "32",
        "25"
      ],
      "dapAn": 2,
      "giaiThich": "2⁵ = 2·2·2·2·2 = 32."
    },
    {
      "loai": "chon",
      "cauHoi": "3²·3⁴ bằng:",
      "phuongAn": [
        "3⁶",
        "3⁸",
        "9⁶",
        "9⁸"
      ],
      "dapAn": 0,
      "giaiThich": "Cùng cơ số thì cộng số mũ: 2 + 4 = 6."
    },
    {
      "loai": "chon",
      "cauHoi": "7⁶ : 7² bằng:",
      "phuongAn": [
        "7³",
        "7⁴",
        "7⁸",
        "1⁴"
      ],
      "dapAn": 1,
      "giaiThich": "Cùng cơ số thì trừ số mũ: 6 − 2 = 4."
    },
    {
      "loai": "chon",
      "cauHoi": "Giá trị của 10 + 5·2² là:",
      "phuongAn": [
        "60",
        "30",
        "40",
        "50"
      ],
      "dapAn": 1,
      "giaiThich": "2² = 4; 5·4 = 20; 10 + 20 = 30."
    },
    {
      "loai": "chon",
      "cauHoi": "Giá trị của (12 − 4)·3 : 6 là:",
      "phuongAn": [
        "2",
        "4",
        "8",
        "12"
      ],
      "dapAn": 1,
      "giaiThich": "Trong ngoặc trước: 8·3 = 24; 24 : 6 = 4."
    },
    {
      "loai": "chon",
      "cauHoi": "Với a khác 0, a⁰ bằng:",
      "phuongAn": [
        "0",
        "1",
        "a",
        "không xác định"
      ],
      "dapAn": 1,
      "giaiThich": "Quy ước a⁰ = 1."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về lũy thừa:",
      "y": [
        {
          "noiDung": "2⁴ = 16",
          "dung": true
        },
        {
          "noiDung": "2⁴ = 8",
          "dung": false
        },
        {
          "noiDung": "a¹ = a",
          "dung": true
        },
        {
          "noiDung": "5² = 10",
          "dung": false
        }
      ],
      "giaiThich": "2⁴ = 2·2·2·2 = 16; a¹ = a; 5² = 25 chứ không phải 10."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về thứ tự thực hiện phép tính:",
      "y": [
        {
          "noiDung": "Biểu thức không ngoặc có lũy thừa: tính lũy thừa trước",
          "dung": true
        },
        {
          "noiDung": "Cộng, trừ làm trước nhân, chia",
          "dung": false
        },
        {
          "noiDung": "Phép tính cùng cấp làm từ trái sang phải",
          "dung": true
        },
        {
          "noiDung": "Có ngoặc thì làm trong ngoặc sau cùng",
          "dung": false
        }
      ],
      "giaiThich": "Lũy thừa → nhân, chia → cộng, trừ; có ngoặc thì làm trong ngoặc trước."
    },
    {
      "loai": "traloingan",
      "cauHoi": "4³ bằng bao nhiêu?",
      "dapAnChapNhan": [
        "64"
      ],
      "giaiThich": "4³ = 4·4·4 = 64."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Tính 2 + 3·4².",
      "dapAnChapNhan": [
        "50"
      ],
      "giaiThich": "4² = 16; 3·16 = 48; 2 + 48 = 50."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Viết 5·5·5·5 = 5ⁿ. Tìm n.",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "Có 4 thừa số 5 nên n = 4."
    }
  ],
  "tuLuan": [
    {
      "de": "Tính: 3² + 2³ · 5 − 10.",
      "loiGiai": "Gợi ý: 3² = 9; 2³ = 8; 8·5 = 40. Vậy 9 + 40 − 10 = 39."
    },
    {
      "de": "Tính: 100 : {2·[(18 − 3)·2 − 25]}.",
      "loiGiai": "Gợi ý: (18 − 3) = 15; 15·2 = 30; 30 − 25 = 5; 2·5 = 10; 100 : 10 = 10."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l6-hk1-toan-b08",
  "lop": 6,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 6 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 8–10. Quan hệ chia hết, dấu hiệu chia hết, số nguyên tố",
  "youtube": "https://www.youtube.com/watch?v=Mrw1giZyqX8",
  "lyThuyet": [
    {
      "truoc": "Quan hệ chia hết",
      "sau": "a chia hết cho b (b khác 0) nếu có số tự nhiên q sao cho a = b·q. Kí hiệu a ⋮ b.\nKhi đó b là ước của a, a là bội của b.\nVí dụ: 24 ⋮ 6 vì 24 = 6·4."
    },
    {
      "truoc": "Tính chất chia hết của một tổng",
      "sau": "• Nếu a ⋮ m và b ⋮ m thì (a + b) ⋮ m và (a − b) ⋮ m (a ≥ b).\n• Nếu a ⋮ m còn b không chia hết cho m thì (a + b) không chia hết cho m."
    },
    {
      "truoc": "Dấu hiệu chia hết",
      "sau": "• Chia hết cho 2: chữ số tận cùng chẵn (0, 2, 4, 6, 8).\n• Chia hết cho 5: tận cùng 0 hoặc 5.\n• Chia hết cho 3: tổng các chữ số chia hết cho 3.\n• Chia hết cho 9: tổng các chữ số chia hết cho 9.\nSố chia hết cho 9 thì chia hết cho 3, nhưng ngược lại thì chưa chắc."
    },
    {
      "truoc": "Số nguyên tố và hợp số",
      "sau": "• Số nguyên tố: lớn hơn 1, chỉ có hai ước là 1 và chính nó (2, 3, 5, 7, 11, 13…).\n• Hợp số: lớn hơn 1, có nhiều hơn hai ước (4, 6, 9…).\n• 0 và 1 không phải số nguyên tố, cũng không phải hợp số.\n• 2 là số nguyên tố chẵn duy nhất."
    },
    {
      "truoc": "Phân tích ra thừa số nguyên tố",
      "sau": "Viết số dưới dạng tích các số nguyên tố.\nVí dụ: 60 = 2·30 = 2·2·15 = 2·2·3·5 = 2²·3·5."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Số nào chia hết cho 5?",
      "phuongAn": [
        "123",
        "250",
        "372",
        "1001"
      ],
      "dapAn": 1,
      "giaiThich": "Chỉ 250 có chữ số tận cùng là 0."
    },
    {
      "loai": "chon",
      "cauHoi": "Số nào chia hết cho 9?",
      "phuongAn": [
        "234",
        "125",
        "1002",
        "346"
      ],
      "dapAn": 0,
      "giaiThich": "2 + 3 + 4 = 9, chia hết cho 9. Các số còn lại có tổng chữ số 8, 3, 13."
    },
    {
      "loai": "chon",
      "cauHoi": "Số nào là số nguyên tố?",
      "phuongAn": [
        "1",
        "9",
        "13",
        "15"
      ],
      "dapAn": 2,
      "giaiThich": "13 chỉ có hai ước là 1 và 13. 9 = 3·3; 15 = 3·5; 1 không là số nguyên tố."
    },
    {
      "loai": "chon",
      "cauHoi": "Số nguyên tố chẵn duy nhất là:",
      "phuongAn": [
        "0",
        "2",
        "4",
        "6"
      ],
      "dapAn": 1,
      "giaiThich": "Mọi số chẵn lớn hơn 2 đều chia hết cho 2 nên là hợp số."
    },
    {
      "loai": "chon",
      "cauHoi": "Phân tích 60 ra thừa số nguyên tố:",
      "phuongAn": [
        "2²·3·5",
        "2·3·10",
        "2·5·6",
        "3·4·5"
      ],
      "dapAn": 0,
      "giaiThich": "60 = 2·2·3·5 = 2²·3·5. Các cách khác còn chứa hợp số (10, 6, 4)."
    },
    {
      "loai": "chon",
      "cauHoi": "Nếu a ⋮ 6 và b ⋮ 6 thì:",
      "phuongAn": [
        "a + b không chia hết cho 6",
        "a + b chia hết cho 6",
        "a·b không chia hết cho 6",
        "a − b luôn âm"
      ],
      "dapAn": 1,
      "giaiThich": "Tổng của hai số cùng chia hết cho 6 thì chia hết cho 6."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về dấu hiệu chia hết:",
      "y": [
        {
          "noiDung": "Số tận cùng 0 thì chia hết cho cả 2 và 5",
          "dung": true
        },
        {
          "noiDung": "Số có tổng các chữ số chia hết cho 3 thì chia hết cho 3",
          "dung": true
        },
        {
          "noiDung": "Số chia hết cho 3 thì chia hết cho 9",
          "dung": false
        },
        {
          "noiDung": "Số tận cùng 5 thì chia hết cho 2",
          "dung": false
        }
      ],
      "giaiThich": "Chia hết cho 3 thì chưa chắc chia hết cho 9 (ví dụ 12). Số tận cùng 5 là số lẻ nên không chia hết cho 2."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về số nguyên tố:",
      "y": [
        {
          "noiDung": "Số 1 không là số nguyên tố",
          "dung": true
        },
        {
          "noiDung": "Số 2 là số nguyên tố",
          "dung": true
        },
        {
          "noiDung": "Số 9 là số nguyên tố",
          "dung": false
        },
        {
          "noiDung": "Mọi số lẻ đều là số nguyên tố",
          "dung": false
        }
      ],
      "giaiThich": "9 = 3·3 là hợp số; 9 là số lẻ nhưng không nguyên tố."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Chữ số lớn nhất thay cho * để số 3*5 chia hết cho 3 là mấy?",
      "dapAnChapNhan": [
        "7"
      ],
      "giaiThich": "3 + * + 5 = 8 + * chia hết cho 3 nên * ∈ {1, 4, 7}; lớn nhất là 7 (375 = 3·125)."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Có bao nhiêu số nguyên tố nhỏ hơn 10?",
      "dapAnChapNhan": [
        "4"
      ],
      "giaiThich": "Đó là 2, 3, 5, 7."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Phân tích 12 = 2ᵃ·3. Tìm a.",
      "dapAnChapNhan": [
        "2"
      ],
      "giaiThich": "12 = 2·2·3 = 2²·3."
    }
  ],
  "tuLuan": [
    {
      "de": "Không tính tổng, cho biết 24 + 36 + 60 có chia hết cho 6 không? Vì sao?",
      "loiGiai": "Gợi ý: có. Vì 24, 36, 60 đều chia hết cho 6 nên tổng của chúng cũng chia hết cho 6."
    },
    {
      "de": "Tìm chữ số x để số 1x2 chia hết cho 9.",
      "loiGiai": "Gợi ý: tổng chữ số là 1 + x + 2 = 3 + x. Để chia hết cho 9 thì 3 + x = 9, suy ra x = 6. Kiểm tra: 162 = 9·18."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l6-hk1-toan-b13",
  "lop": 6,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 6 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 13–15. Số nguyên: so sánh, cộng, trừ và quy tắc dấu ngoặc",
  "youtube": "https://www.youtube.com/watch?v=5kRbQiDTd6A",
  "lyThuyet": [
    {
      "truoc": "Tập hợp số nguyên",
      "sau": "ℤ = {…, −3, −2, −1, 0, 1, 2, 3, …}.\n• Số đối của a là −a (số đối của −9 là 9).\n• Giá trị tuyệt đối |a| là khoảng cách từ a đến 0 trên trục số, nên |−12| = 12.\n• So sánh: số âm < 0 < số dương; trên trục số, số bên trái nhỏ hơn."
    },
    {
      "truoc": "Cộng hai số nguyên cùng dấu",
      "sau": "Cộng hai giá trị tuyệt đối rồi đặt dấu chung.\nVí dụ: (−3) + (−5) = −(3 + 5) = −8."
    },
    {
      "truoc": "Cộng hai số nguyên khác dấu",
      "sau": "Lấy giá trị tuyệt đối lớn trừ giá trị tuyệt đối nhỏ, rồi đặt dấu của số có giá trị tuyệt đối lớn hơn.\nVí dụ: (−7) + 4 = −(7 − 4) = −3."
    },
    {
      "truoc": "Phép trừ số nguyên",
      "sau": "a − b = a + (−b).\nVí dụ: 5 − 8 = 5 + (−8) = −3; −8 − (−3) = −8 + 3 = −5."
    },
    {
      "truoc": "Quy tắc dấu ngoặc",
      "sau": "• Trước ngoặc là dấu “+”: bỏ ngoặc, giữ nguyên dấu các số hạng.\n• Trước ngoặc là dấu “−”: bỏ ngoặc và đổi dấu tất cả số hạng trong ngoặc.\nVí dụ: 10 − (3 − 5) = 10 − 3 + 5 = 12."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "(−3) + (−5) bằng:",
      "phuongAn": [
        "−8",
        "−2",
        "8",
        "2"
      ],
      "dapAn": 0,
      "giaiThich": "Cùng dấu âm: −(3 + 5) = −8."
    },
    {
      "loai": "chon",
      "cauHoi": "(−7) + 4 bằng:",
      "phuongAn": [
        "3",
        "−3",
        "−11",
        "11"
      ],
      "dapAn": 1,
      "giaiThich": "Khác dấu: 7 − 4 = 3, lấy dấu của 7 (âm) nên −3."
    },
    {
      "loai": "chon",
      "cauHoi": "5 − 8 bằng:",
      "phuongAn": [
        "3",
        "−3",
        "13",
        "−13"
      ],
      "dapAn": 1,
      "giaiThich": "5 − 8 = 5 + (−8) = −3."
    },
    {
      "loai": "chon",
      "cauHoi": "Số đối của −9 là:",
      "phuongAn": [
        "−9",
        "9",
        "0",
        "1/9"
      ],
      "dapAn": 1,
      "giaiThich": "Số đối của −a là a nên số đối của −9 là 9."
    },
    {
      "loai": "chon",
      "cauHoi": "|−12| bằng:",
      "phuongAn": [
        "−12",
        "12",
        "0",
        "1"
      ],
      "dapAn": 1,
      "giaiThich": "Giá trị tuyệt đối là khoảng cách đến 0 nên bằng 12."
    },
    {
      "loai": "chon",
      "cauHoi": "10 − (3 − 5) bằng:",
      "phuongAn": [
        "2",
        "12",
        "8",
        "−12"
      ],
      "dapAn": 1,
      "giaiThich": "3 − 5 = −2; 10 − (−2) = 12."
    },
    {
      "loai": "dungsai",
      "cauDan": "So sánh số nguyên:",
      "y": [
        {
          "noiDung": "−5 < −2",
          "dung": true
        },
        {
          "noiDung": "−7 > 3",
          "dung": false
        },
        {
          "noiDung": "0 > −1",
          "dung": true
        },
        {
          "noiDung": "|−4| = −4",
          "dung": false
        }
      ],
      "giaiThich": "−5 nằm bên trái −2; 0 lớn hơn mọi số âm; |−4| = 4 chứ không âm."
    },
    {
      "loai": "dungsai",
      "cauDan": "Cộng, trừ số nguyên:",
      "y": [
        {
          "noiDung": "(−6) + 6 = 0",
          "dung": true
        },
        {
          "noiDung": "(−4) + (−4) = 8",
          "dung": false
        },
        {
          "noiDung": "9 − 12 = −3",
          "dung": true
        },
        {
          "noiDung": "−3 − 5 = −2",
          "dung": false
        }
      ],
      "giaiThich": "(−4) + (−4) = −8; −3 − 5 = −8."
    },
    {
      "loai": "traloingan",
      "cauHoi": "(−15) + 20 bằng bao nhiêu?",
      "dapAnChapNhan": [
        "5"
      ],
      "giaiThich": "Khác dấu: 20 − 15 = 5, lấy dấu dương."
    },
    {
      "loai": "traloingan",
      "cauHoi": "−8 − (−3) bằng bao nhiêu?",
      "dapAnChapNhan": [
        "-5",
        "−5"
      ],
      "giaiThich": "−8 + 3 = −5."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Số nguyên âm lớn nhất là số nào?",
      "dapAnChapNhan": [
        "-1",
        "−1"
      ],
      "giaiThich": "Trên trục số, −1 là số âm nằm gần 0 nhất."
    }
  ],
  "tuLuan": [
    {
      "de": "Tính: 25 − (17 + 25) + 17.",
      "loiGiai": "Gợi ý: bỏ ngoặc có dấu “−” trước nên đổi dấu: 25 − 17 − 25 + 17 = (25 − 25) + (17 − 17) = 0."
    },
    {
      "de": "Tính: (−12) + 5 + (−8) + 15.",
      "loiGiai": "Gợi ý: nhóm số cùng dấu: (−12 − 8) + (5 + 15) = −20 + 20 = 0."
    }
  ],
  "canKiemTra": true
});

window.APP_DATA.push({
  "id": "l6-hk1-toan-b18",
  "lop": 6,
  "hocKy": 1,
  "mon": "toan",
  "chuong": "Toán 6 – Học kỳ 1 (Kết nối tri thức)",
  "tenBai": "Bài 18–20. Các hình phẳng trong thực tiễn: chu vi và diện tích",
  "youtube": "https://www.youtube.com/watch?v=Cb16XRY2hvI",
  "lyThuyet": [
    {
      "truoc": "Tam giác đều, hình vuông, lục giác đều",
      "sau": "• Tam giác đều: 3 cạnh bằng nhau, 3 góc bằng nhau, mỗi góc 60°.\n• Hình vuông: 4 cạnh bằng nhau, 4 góc vuông.\n• Lục giác đều: 6 cạnh bằng nhau, 6 góc bằng nhau; ba đường chéo chính cắt nhau tại tâm."
    },
    {
      "truoc": "Hình chữ nhật, hình thoi, hình bình hành, hình thang cân",
      "sau": "• Hình chữ nhật: 4 góc vuông, hai đường chéo bằng nhau.\n• Hình thoi: 4 cạnh bằng nhau, hai đường chéo vuông góc.\n• Hình bình hành: các cạnh đối song song và bằng nhau.\n• Hình thang cân: hai cạnh bên bằng nhau, hai đường chéo bằng nhau."
    },
    {
      "truoc": "Công thức chu vi và diện tích",
      "sau": "• Hình chữ nhật (dài a, rộng b): P = 2(a + b); S = a·b.\n• Hình vuông (cạnh a): P = 4a; S = a².\n• Hình thoi (hai đường chéo d₁, d₂): S = d₁·d₂ / 2.\n• Hình bình hành (đáy a, cao h): S = a·h.\n• Hình thang cân (hai đáy a, b, cao h): S = (a + b)·h / 2."
    },
    {
      "truoc": "Ví dụ mẫu",
      "sau": "Hình chữ nhật dài 9 cm, rộng 4 cm: chu vi = 2·(9 + 4) = 26 cm; diện tích = 9·4 = 36 cm².\nHình thoi có hai đường chéo 6 cm và 8 cm: diện tích = 6·8 / 2 = 24 cm²."
    },
    {
      "truoc": "Mẹo ghi nhớ",
      "sau": "Chu vi là độ dài đường bao quanh (đơn vị cm, m). Diện tích là phần mặt phẳng bên trong (đơn vị cm², m²)."
    }
  ],
  "tracNghiem": [
    {
      "loai": "chon",
      "cauHoi": "Hình chữ nhật 8 cm × 5 cm có chu vi là:",
      "phuongAn": [
        "13 cm",
        "26 cm",
        "40 cm",
        "20 cm"
      ],
      "dapAn": 1,
      "giaiThich": "P = 2·(8 + 5) = 26 cm."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình vuông cạnh 6 m có diện tích là:",
      "phuongAn": [
        "24 m²",
        "36 m²",
        "12 m²",
        "18 m²"
      ],
      "dapAn": 1,
      "giaiThich": "S = 6² = 36 m²."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình thoi có hai đường chéo 10 cm và 6 cm. Diện tích là:",
      "phuongAn": [
        "60 cm²",
        "30 cm²",
        "16 cm²",
        "32 cm²"
      ],
      "dapAn": 1,
      "giaiThich": "S = 10·6 / 2 = 30 cm²."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình bình hành đáy 12 cm, chiều cao 5 cm có diện tích:",
      "phuongAn": [
        "17 cm²",
        "60 cm²",
        "30 cm²",
        "34 cm²"
      ],
      "dapAn": 1,
      "giaiThich": "S = 12·5 = 60 cm²."
    },
    {
      "loai": "chon",
      "cauHoi": "Hình thang cân có hai đáy 6 cm, 10 cm, chiều cao 4 cm. Diện tích là:",
      "phuongAn": [
        "64 cm²",
        "32 cm²",
        "40 cm²",
        "16 cm²"
      ],
      "dapAn": 1,
      "giaiThich": "S = (6 + 10)·4 / 2 = 32 cm²."
    },
    {
      "loai": "chon",
      "cauHoi": "Mỗi góc của tam giác đều bằng:",
      "phuongAn": [
        "30°",
        "45°",
        "60°",
        "90°"
      ],
      "dapAn": 2,
      "giaiThich": "Ba góc bằng nhau và tổng 180° nên mỗi góc 60°."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về các hình:",
      "y": [
        {
          "noiDung": "Hình vuông có 4 cạnh bằng nhau và 4 góc vuông",
          "dung": true
        },
        {
          "noiDung": "Hình thoi có hai đường chéo bằng nhau",
          "dung": false
        },
        {
          "noiDung": "Hình chữ nhật có hai đường chéo bằng nhau",
          "dung": true
        },
        {
          "noiDung": "Hình bình hành có các cạnh đối không song song",
          "dung": false
        }
      ],
      "giaiThich": "Hình thoi có hai đường chéo vuông góc (không nhất thiết bằng nhau); hình bình hành có các cạnh đối song song."
    },
    {
      "loai": "dungsai",
      "cauDan": "Về hình thang cân:",
      "y": [
        {
          "noiDung": "Hai cạnh bên bằng nhau",
          "dung": true
        },
        {
          "noiDung": "Hai đường chéo bằng nhau",
          "dung": true
        },
        {
          "noiDung": "Hai đáy bằng nhau",
          "dung": false
        },
        {
          "noiDung": "Hai góc kề một đáy khác nhau",
          "dung": false
        }
      ],
      "giaiThich": "Hình thang cân có hai góc kề một đáy bằng nhau; hai đáy thường không bằng nhau."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Sân hình chữ nhật dài 15 m, rộng 8 m. Diện tích sân (m²) là bao nhiêu?",
      "dapAnChapNhan": [
        "120"
      ],
      "giaiThich": "S = 15·8 = 120 m²."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình vuông có chu vi 20 cm. Cạnh dài bao nhiêu cm?",
      "dapAnChapNhan": [
        "5"
      ],
      "giaiThich": "Cạnh = 20 : 4 = 5 cm."
    },
    {
      "loai": "traloingan",
      "cauHoi": "Hình thoi có hai đường chéo 8 cm và 12 cm. Diện tích (cm²) là bao nhiêu?",
      "dapAnChapNhan": [
        "48"
      ],
      "giaiThich": "S = 8·12 / 2 = 48 cm²."
    }
  ],
  "tuLuan": [
    {
      "de": "Mảnh vườn hình thang cân có đáy lớn 20 m, đáy nhỏ 12 m, chiều cao 9 m. Tính diện tích. Mỗi m² trồng 4 cây rau thì trồng được bao nhiêu cây?",
      "loiGiai": "Gợi ý: S = (20 + 12)·9 / 2 = 144 m². Số cây = 144·4 = 576 cây."
    },
    {
      "de": "Nền nhà hình chữ nhật 6 m × 4 m, lát gạch vuông cạnh 40 cm. Cần bao nhiêu viên gạch?",
      "loiGiai": "Gợi ý: đổi ra cm: 600·400 = 240 000 cm². Mỗi viên 40·40 = 1 600 cm². Số viên = 240 000 : 1 600 = 150 viên."
    }
  ],
  "canKiemTra": true
});

