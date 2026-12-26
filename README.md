# 🚀 Ôn Thi Siêu Tốc

Ứng dụng web ôn thi cho học sinh THCS Việt Nam. Bản này có đủ **6 môn học kỳ 1 của lớp 7 (67 bài) và lớp 8 (124 bài)** (Toán, Ngữ văn, Tiếng Anh, Khoa học tự nhiên, Lịch sử và Địa lí, GDCD).

- Chạy **không cần Internet** (trừ xem video YouTube), **không cần cài đặt**, **không cần máy chủ**.
- Mọi dữ liệu (tiến độ, điểm XP…) lưu ngay trong trình duyệt của máy đang dùng.
- Viết bằng HTML + CSS + JavaScript thuần. Bạn không cần biết lập trình để dùng.

---

## 1. Mở app trên máy tính

1. Giải nén (nếu thư mục đang ở dạng .zip). **Giữ nguyên các thư mục bên trong**, đừng tách file ra riêng.
2. Mở thư mục `on-thi-sieu-toc`.
3. **Bấm đúp vào file `index.html`**. App mở ra trong trình duyệt (Chrome, Edge, Firefox, Safari đều được).
4. Bấm **➕ Thêm người học**, gõ tên, chọn hình đại diện. Xong là học được ngay.

> Mỗi bé một hồ sơ riêng (tiến độ, XP, sổ câu sai riêng). Có thể thêm nhiều bé.

---

## 2. Đưa app lên mạng miễn phí để mở bằng link trên điện thoại

Chỉ cần đưa **cả thư mục** `on-thi-sieu-toc` lên một dịch vụ lưu trang web tĩnh miễn phí. Có 3 cách phổ biến. Giao diện các trang này có thể thay đổi theo thời gian, nếu nút bấm khác đi thì xem trang hướng dẫn chính thức bên dưới.

### Cách A – Netlify Drop (dễ nhất, kéo thả)
1. Vào https://app.netlify.com/drop
2. **Kéo cả thư mục** `on-thi-sieu-toc` thả vào ô trên trang.
3. Chờ vài giây, Netlify cho bạn một link dạng `https://tên-ngẫu-nhiên.netlify.app`. Mở link đó là dùng được.
4. Nên đăng ký tài khoản miễn phí để chắc chắn giữ được link lâu dài (mình không chắc chính sách giữ trang của Netlify khi chưa đăng ký, xem thông báo trên trang).

### Cách B – GitHub Pages
1. Tạo tài khoản GitHub (miễn phí), tạo một kho (repository) mới, chọn **Public**.
2. Tải toàn bộ file trong thư mục `on-thi-sieu-toc` lên kho đó (nút *Add file → Upload files*). File `index.html` phải nằm ở **ngoài cùng** của kho.
3. Vào *Settings → Pages*, chọn nhánh `main` và thư mục `/ (root)`, bấm Save.
4. Sau 1–2 phút có link dạng `https://tên-bạn.github.io/tên-kho/`.
5. Hướng dẫn chính thức: https://docs.github.com/pages

### Cách C – Cloudflare Pages
1. Tạo tài khoản Cloudflare (miễn phí), vào mục *Workers & Pages → Pages*.
2. Chọn tải trực tiếp (Direct Upload) rồi kéo thư mục `on-thi-sieu-toc` vào.
3. Hướng dẫn chính thức: https://developers.cloudflare.com/pages/

### Dùng trên điện thoại
1. Mở link bằng Chrome (Android) hoặc Safari (iPhone).
2. Muốn có biểu tượng ngoài màn hình chính: Chrome → menu ⋮ → *Thêm vào màn hình chính*; Safari → nút Chia sẻ → *Thêm vào MH chính*.

### Cho bạn bè vào học (mã QR + link)
Không có "đăng nhập" bằng tài khoản. Mỗi bạn chỉ cần **mở link rồi gõ tên** là có hồ sơ riêng.
1. Trong app bấm ô **📲 Chia sẻ app** (trang chủ) hoặc nút **📲 Chia sẻ app cho bạn bè** (màn hình chọn người).
2. Nếu app đã mở bằng link web (`https://…`): app hiện sẵn **mã QR + link**. Bạn bè quét QR bằng camera điện thoại, hoặc bấm **Sao chép link / Gửi qua Zalo** để gửi.
3. Nếu bạn đang mở app từ file trên máy tính (`file://`): link đó **chỉ chạy trên máy này**. Hãy đưa app lên mạng (Cách A/B/C ở trên), rồi dán địa chỉ web nhận được vào ô *Địa chỉ web của app* và bấm **Lưu & tạo mã QR**. Máy tính sẽ nhớ địa chỉ này.
4. Bạn bè vào link, bấm **Lưu** sau khi gõ tên (máy mới mở sẵn ô gõ tên) là học được ngay. Nhiều bạn dùng chung một máy: mỗi bạn một hồ sơ, bấm vào tên ở góc trên bên phải để đổi người.

### Chuyển hồ sơ của một bạn sang máy khác
Vào **📲 Chia sẻ app → mục 3 "Chuyển hồ sơ sang máy khác"**:
- **Máy cũ:** chọn bạn cần chuyển → **🔑 Tạo mã chuyển** (sao chép đoạn mã bắt đầu bằng `OTSC1:`) hoặc **💾 Tải file hồ sơ**.
- **Máy mới:** dán mã vào ô rồi bấm **📥 Nhận hồ sơ**, hoặc chọn file hồ sơ. App hỏi xác nhận; nếu máy đã có hồ sơ cùng người thì hỏi có ghi đè không. Mã hỏng hoặc sai loại sẽ bị từ chối, không đổi gì.
- Mã/file chỉ chứa **tên, hình đại diện, điểm, XP, sổ câu sai** của 1 bạn. Câu hỏi/video phụ huynh thêm, quà, ngày thi, PIN thì dùng **Sao lưu** trong Góc phụ huynh (mục 6).
- Đây là chuyển một lần, **không tự đồng bộ**. Học tiếp ở máy nào thì điểm nằm ở máy đó.

> ⚠️ **Quan trọng:** dữ liệu học lưu **theo từng thiết bị + từng trình duyệt**. Học trên máy tính và trên điện thoại sẽ là hai bộ tiến độ khác nhau. Muốn chuyển, dùng cách ở trên hoặc **Sao lưu → Khôi phục** (mục 6).
> Cũng đừng mở app bằng chế độ ẩn danh (dữ liệu sẽ mất khi đóng cửa sổ).

---

## 3. Thêm câu hỏi và video sau này

### 3a. Cách dễ: dùng Góc phụ huynh (không cần sửa file)
Trang chủ → **🔒 Góc phụ huynh** → nhập PIN (mặc định **1234**, nên đổi ngay ở mục 🔑 Mã PIN).

**Thêm câu hỏi:** tab **❓ Câu hỏi**
1. Chọn **Môn** và **Bài**.
2. Chọn dạng: trắc nghiệm chọn 1 đáp án / đúng–sai 4 ý / trả lời ngắn / tự luận / thẻ lý thuyết.
3. Điền nội dung rồi bấm **Thêm câu hỏi 💾**. Câu mới xuất hiện ngay khi bé làm bài. Có thể sửa hoặc xóa ở danh sách bên dưới.
4. Với câu **trả lời ngắn**, mỗi dòng ở ô "Các đáp án chấp nhận" là một cách viết được tính đúng (ví dụ: `0,5` và `1/2`).

**Gắn video YouTube:** tab **📺 Video**
1. Chọn Môn, dán link YouTube vào ô của bài, bấm **Lưu**.
2. Link dạng `youtube.com/watch?v=…`, `youtu.be/…`, `youtube.com/shorts/…` đều được.
3. Bài có link sẽ hiện nút **📺 Xem video**. Video cần có Internet. Nếu video không phát trong khung, có sẵn nút "Mở trên YouTube".

**Video có sẵn trong app (22/12/2026):** 190 trong 191 bài đã có link YouTube, ghi sẵn ở dòng `youtube:` trong file dữ liệu.
- Nguồn: kết quả tìm kiếm trên YouTube, ưu tiên video bám sách Kết nối tri thức (VietJack, OLM.VN, Tuyensinh247, các thầy cô khác). Mình kiểm tra từng link còn tồn tại và cho phép nhúng; **chưa xem hết nội dung từng video**.
- Bài Ôn tập hoặc Luyện đề dùng lại video của bài gốc, hoặc video ôn thi học kì 1 cùng chủ đề.
- Bài Ngữ văn thường chỉ có video của một văn bản trong bài. Bài "Bài 8–9", "Bài 12–13"… dùng video của bài đầu.
- Một vài video là bài ôn tập chung, không ghi tên bộ sách: Toán 8 luyện đề (cuối kì 1), KHTN 8 luyện đề Hóa/Sinh (đề thi học kì 1), Địa lí 8 luyện đề.
- Tiếng Anh 8, luyện đề viết đoạn văn: chưa có video đủ sát nên để trống.
- Không thích video nào: vào Góc phụ huynh → tab 📺 Video, dán link khác hoặc bấm Xóa. Muốn đổi cho mọi máy thì sửa dòng `youtube:` trong file dữ liệu.

> Câu hỏi và link video thêm bằng Góc phụ huynh nằm trong dữ liệu của trình duyệt đó, sẽ được **sao lưu cùng** file sao lưu. Chúng **không** tự có mặt trên thiết bị khác.

### 3b. Cách bền hơn: sửa file dữ liệu (để mọi thiết bị đều có)
File dữ liệu nằm ở `data/lop7/hk1/` (mỗi môn một file). Mở bằng **Notepad** hoặc trình soạn thảo bất kỳ. Mỗi bài là một khối `window.APP_DATA.push({ ... });`

- **Thêm video cho bài:** tìm dòng `youtube: ''` của bài đó và dán link vào giữa hai dấu nháy, ví dụ `youtube: 'https://youtu.be/xxxxxxxxxxx'`.
- **Thêm câu hỏi:** chép một câu mẫu trong cùng bài rồi sửa nội dung. Nhớ có dấu phẩy `,` giữa các câu.

Mẫu 3 dạng câu trắc nghiệm (đặt trong mục `tracNghiem: [ ... ]`):

```js
{ loai: 'chon', cauHoi: 'Câu hỏi?', phuongAn: ['A', 'B', 'C', 'D'], dapAn: 1, giaiThich: 'Vì sao đúng.' },
// dapAn: 0 = A, 1 = B, 2 = C, 3 = D

{ loai: 'dungsai', cauDan: 'Xét các phát biểu:', y: [
  { noiDung: 'Ý a', dung: true }, { noiDung: 'Ý b', dung: false },
  { noiDung: 'Ý c', dung: true }, { noiDung: 'Ý d', dung: false } ], giaiThich: '...' },

{ loai: 'traloingan', cauHoi: 'Tính 2 + 3 = ?', dapAnChapNhan: ['5'], giaiThich: '...' }
```

Mẫu tự luận (đặt trong `tuLuan: [ ... ]`): `{ de: 'Đề bài', loiGiai: 'Lời giải mẫu' }`

> Mẹo: trong chuỗi nằm giữa hai dấu nháy đơn `'...'`, **đừng dùng dấu nháy đơn** (ví dụ chữ `don't`). Hãy bao chuỗi bằng nháy kép `"..."` hoặc viết dấu ′. Nếu app không mở được sau khi sửa, thường là thiếu dấu phẩy hoặc thừa dấu nháy.

### 3c. Thêm một bài / môn / lớp / học kỳ mới
1. Tạo file mới, ví dụ `data/lop7/hk2/toan.js`, bắt đầu bằng dòng `window.APP_DATA = window.APP_DATA || [];` rồi chép các khối `window.APP_DATA.push({ ... });` từ một file có sẵn và sửa nội dung.
2. Mỗi bài cần **mã bài (`id`) không trùng** và bắt đầu bằng `l{lớp}-hk{kỳ}-{mã môn}-`, ví dụ `l7-hk2-toan-b01`. Mã môn: `toan`, `ngu-van`, `tieng-anh`, `khtn`, `lich-su-dia-li`, `gdcd`. Điền đúng `lop`, `hocKy`, `mon`.
3. Mỗi bài cần tối thiểu: 5 thẻ lý thuyết; 10 câu trắc nghiệm (6 chọn + 2 đúng/sai + 2 trả lời ngắn); 2 câu tự luận có lời giải. Đặt `canKiemTra: true`.
4. Mở `index.html` bằng Notepad, tìm các dòng `<script src="data/lop7/hk1/..."></script>` và **thêm một dòng cho file mới** ngay bên dưới (làm tương tự trong `kiem-tra.html`).
5. Lớp/kỳ nào có dữ liệu thì sẽ tự hết nhãn "Sắp có" và dùng được.

### 3d. Kiểm tra dữ liệu sau khi sửa
- **Cách 1:** bấm đúp file `kiem-tra.html`. Trang báo "✅ Dữ liệu hợp lệ" hoặc liệt kê chính xác lỗi ở bài/câu nào.
- **Cách 2 (nếu máy có Node.js):** mở cửa sổ lệnh trong thư mục app và chạy `node cong-cu/chay-kiem-tra.js`.

---

## 4. Cách tính điểm XP và phần thưởng

| Việc làm | XP |
|---|---|
| Mỗi câu trắc nghiệm đúng ở bước 2 (lần đầu đúng) | +10 |
| Mỗi câu đúng khi ôn trong Sổ câu sai | +20 |
| Hoàn thành đủ 3 bước của một bài | +30 |
| Thi thử đạt từ 8 điểm trở lên (tối đa 1 lần cho mỗi bài mỗi ngày) | +50 |

- Trả lời sai **không bị trừ** XP.
- Cứ mỗi 100 XP tổng sẽ có pháo hoa chúc mừng 🎉.
- **Sổ câu sai:** câu làm sai tự vào sổ. Trả lời đúng **2 lần liên tiếp** thì câu đó ra khỏi sổ.
- **Đổi quà:** vào mục 🎁 Đổi quà. Phụ huynh tự thêm, sửa, xóa quà ở Góc phụ huynh. App có 3 quà mẫu để thay.
- Trả lời ngắn được chấm **không phân biệt chữ hoa/thường và dấu cách thừa**; `0,5` và `0.5` coi như nhau; dấu trừ `−` và `-` coi như nhau. Nhưng **dấu tiếng Việt phải đúng** (ví dụ `nhân hóa`).

## 5. Lịch ôn 30 phút mỗi ngày

- Mục **📅 Lịch ôn** tự xếp bài theo ngày thi (mặc định mỗi môn thi sau 21 ngày; đổi ở Góc phụ huynh → 📅 Ngày thi).
- Môn thi sớm được học trước. Mỗi môn có một ngày ôn riêng (Sổ câu sai + thi thử) trước hôm thi.
- Nếu còn nhiều bài so với số ngày, app báo lịch dày hơn 30 phút/ngày và gợi ý dời ngày thi.

## 5b. Nhạc nền khi học và thi

- Bấm nút **🎵** ở thanh trên cùng để mở bảng nhạc: **bật/tắt**, chọn kiểu (**🎹 Piano nhẹ** hoặc **🔔 Chuông gió**) và chỉnh **âm lượng**. Mặc định: bật, kiểu piano, âm lượng giữa.
- Nhạc **do app tự tạo ngay trong trình duyệt** (không phải file nhạc thu sẵn), nên không cần mạng và không dính bản quyền. Giai điệu mỗi lần một khác, giữ nhịp chậm, hợp với việc tập trung.
- Nhạc **chỉ phát khi đang học**: các bước của một bài (thẻ ghi nhớ, trắc nghiệm, tự luận), thi thử và sổ câu sai. Về trang chủ hoặc các màn hình khác thì nhạc nhỏ dần rồi tắt. Khi thi thử, nhạc tự nhỏ hơn một chút.
- Nhạc tự tạm dừng khi bạn chuyển sang tab/ứng dụng khác hoặc khóa màn hình.
- Nút **🔊** là âm thanh hiệu ứng (tiếng "ting" khi đúng…), tách riêng với nhạc nền. Tắt cái này không tắt cái kia.
- Trình duyệt chỉ cho phát âm thanh **sau khi bạn bấm/chạm lần đầu** vào trang, nên nhạc bắt đầu ở lần bấm đầu tiên. iPhone đang bật công tắc im lặng thì sẽ không nghe thấy.

## 6. Sao lưu và khôi phục (rất nên làm mỗi tuần)

- **Sao lưu:** Góc phụ huynh → 💾 Sao lưu → **Tải file sao lưu**. Ra 1 file `.json` chứa toàn bộ: người học, tiến độ, quà, câu hỏi đã thêm, link video, ngày thi, mã PIN.
- **Khôi phục:** Góc phụ huynh → 💾 Sao lưu → chọn file `.json`. App kiểm tra file; nếu hợp lệ sẽ **hỏi xác nhận** trước khi ghi đè. File sai thì báo lỗi và không đổi gì.
- Dùng để: chuyển sang máy/điện thoại khác, hoặc phòng khi lỡ xóa lịch sử trình duyệt.
- Quên PIN: khôi phục từ một file sao lưu cũ có PIN đã biết, hoặc nhờ người biết lập trình xóa dữ liệu trình duyệt của app (sẽ mất tiến độ).

---

## 7. Nội dung: những điều cần biết (xin đọc)

- Toàn bộ câu hỏi, lý thuyết, lời giải là **do người soạn tự viết** theo chủ đề từng bài, **không sao chép nguyên văn** từ sách giáo khoa hay trang web nào. Đoạn đọc hiểu môn Ngữ văn là đoạn văn/thơ ngắn tự viết.
- Phạm vi bài đã được **đối chiếu với mục lục sách Kết nối tri thức** đăng trên loigiaihay.com (các trang giải bài SGK) và **đề cương ôn tập học kỳ 1** đăng trên vietjack.com. Hai trang này chỉ dùng để xem **tên bài và phạm vi**, nội dung câu hỏi vẫn do người soạn tự viết.
- Lớp 7 có **67 bài**:
  - **Toán (17 bài):** Bài 1–19 tập 1 (Bài 17–19 gộp thành một bài). Khớp mục lục.
  - **Ngữ văn (5 bài):** Bài 1–5 tập 1. Mỗi bài có thẻ liệt kê các văn bản và tác giả. Ba văn bản “Trở gió”, “Gò me”, “Hội lồng tồng” chưa ghi tác giả vì chưa chắc.
  - **Tiếng Anh (6 Unit):** Global Success 7, Unit 1–6. Ngữ pháp bám đúng Unit: U1 hiện tại đơn, U2 câu đơn, U3 quá khứ đơn, U4 so sánh (like, different from, as…as), U5 some / a lot of, U6 giới từ in/on/at.
  - **KHTN (16 bài):** Hóa Bài 2–7 và Lí Bài 8–17 (một số bài liền nhau được gộp thành một bài); Sinh Bài 28, 29, 30, 31 và 33.
  - **Lịch sử và Địa lí (17 bài):** 6 bài Lịch sử (Bài 1–6: Tây Âu, Trung Quốc, Ấn Độ, Đông Nam Á) và 11 bài Địa lí (Bài 1–7 và 9–11: châu Âu, châu Á, châu Phi; Bài 1 được chia thành 2 bài).
  - **GDCD (6 bài):** Bài 1–6, khớp tên bài trong sách.
- **Phần chưa có (lớp 7):** Lịch sử Bài 7 (Lào) và Bài 8 (Cam-pu-chia); Địa lí Bài 8 và Bài 12 (bài thực hành); KHTN Sinh Bài 21–27 và 32; các bài Ôn tập; Tiếng Anh Review 1 và Review 2.
- Phạm vi học kỳ 1 của từng môn là **suy ra từ đề cương mẫu trên mạng**, không phải đề cương của trường bé. Trường có thể ôn rộng hơn hoặc hẹp hơn.
- Vài chi tiết do người soạn nhớ, chưa đối chiếu lại với trang nào (ví dụ: tên một số triều đại Trung Quốc, năm xây Taj Mahal). Nếu thấy sai, hãy sửa theo mục 3b.
### Lớp 8 – học kỳ 1 (124 bài)

**Hai nguồn:**
1. Mục lục SGK Kết nối tri thức lớp 8 trên loigiaihay.com; đề cương mẫu trên vietjack.com và hoatieu.vn (chỉ xem **tên bài và phạm vi**).
2. **Đề thi học kì 1 năm học trước** (Tiếng Anh 4 mã đề, Ngữ văn, Địa lí, GDCD, KHTN có hướng dẫn chấm, Toán 8) do người dùng gửi, dùng để xem **dạng đề, phạm vi và độ khó**. Mỗi môn có thêm các bài “Luyện đề cuối kì I (bám dạng đề năm học trước)”. Các câu hỏi trong bài do người soạn tự viết, không chép nguyên văn đề.
3. **Đề cương ôn tập học kì 1 của trường** do người dùng gửi (Toán, Ngữ văn luyện đề, Tiếng Anh, Vật lí, Hóa học, Sinh học, Lịch sử, Địa lí, GDCD). Chỉ dùng để xem phạm vi, dạng câu hỏi và độ khó. Câu hỏi và lời giải đều do người soạn tự viết lại, không chép nguyên văn.

- **Cách dùng cho lớp 8:** vào 📚 Học bài, chọn **Lớp 8**. Muốn **Lịch ôn** và trang chủ gợi ý bài lớp 8: 🔒 Góc phụ huynh → tab Ngày thi → mục “Kỳ đang ôn” chọn Lớp 8 → Lưu. Lựa chọn này lưu theo từng thiết bị, không theo từng người học.
- **Toán (25 bài):** thêm bài luyện đề (hình bình hành – hình chữ nhật, hình chóp tứ giác đều, đọc bảng thống kê, xác suất); file hướng dẫn chấm Toán 8 trong tệp nén bị lỗi (rỗng) nên đáp án do người soạn tự làm.
- **Toán (đề cương trường):** Bài 1–20 theo sách, cộng thêm **Định lí Pythagore, hình chóp tam giác đều, hình chóp tứ giác đều, phân loại dữ liệu và chọn biểu đồ, xác suất thực nghiệm, xác suất của biến cố** theo đề cương trường. Ba bài Thalès, đường trung bình, đường phân giác được ghi “đề cương trường chưa nêu”. Công thức trong file Word của trường là hình ảnh nên mình không đọc được; mình viết lại công thức theo kiến thức chuẩn.
- **Ngữ văn (11 bài):** thêm 2 bài luyện đề: đọc hiểu truyện cười “Không cần học nữa” và viết bài nghị luận về quan điểm “Là con thì phải tuyệt đối nghe lời cha mẹ”.
- **Ngữ văn (đề cương trường):** Bài 1–5 theo sách, thêm 4 bài theo đề luyện của trường: đọc hiểu văn bản nghị luận (“Tự học là một cái thú”, “Bàn luận về phép học”), tiếng Việt (từ Hán Việt, câu hỏi tu từ, phép đối, nghĩa hàm ẩn), thơ trào phúng và truyện cười (“Chế học trò ngủ gật”, “Hai kiểu áo”), viết bài văn nghị luận.
- **Tiếng Anh (16 bài):** thêm 4 bài luyện đề (từ vựng và cụm từ cố định, điền từ và đọc hiểu, ngữ pháp thường gặp và sắp xếp câu, viết đoạn văn 80–100 từ). Đề không kèm đáp án nên đáp án do người soạn tự làm; phần nghe và phát âm có gạch chân không đọc được từ file, nên không có câu nghe. Câu “therefore/however” mình chọn therefore (kết quả).
- **Tiếng Anh (đề cương trường):** Unit 1–6 và 6 bài ôn tập theo đề cương trường: sở thích + V-ing / to V và các cụm be keen on…, so sánh hơn của tính từ và trạng từ, câu đơn / câu ghép và từ nối, mạo từ và danh từ đếm được / không đếm được, phát âm, cấu tạo từ. Từ vựng chỉ là từ thường gặp, chưa đối chiếu với danh sách từ của sách. Chưa có Review 1, Review 2.
- **KHTN (35 bài):** thêm 4 bài luyện đề theo đề thi có hướng dẫn chấm (Hóa: mol, phương trình, tính theo phương trình Al + HCl; Lí: khối lượng riêng, áp suất, lực đẩy Archimedes, moment lực; Sinh: tiêu hóa, hồng cầu, nhóm máu, hô hấp, bài tiết; Sinh: thần kinh, tuyến yên, mắt cận – viễn – loạn). Đề thi có Bài 6 Hóa (tính theo phương trình) và Sinh Bài 37 nên hai bài này **không còn ghi “ngoài đề cương”**; chỉ Hóa Bài 7–8 còn ghi chú.
- **KHTN (đề cương trường):** Hóa Bài 1–5 (thêm 3 bài ôn tập: mol và thể tích khí, dung dịch và nồng độ, bảo toàn khối lượng và cân bằng PTHH); Lí Bài 13–19 (thêm 4 bài: trọng lượng riêng, đổi đơn vị áp suất, máy nén thủy lực, lực kế và lực đẩy Archimedes); Sinh Bài 30–36 (thêm 4 bài: xương và cột sống, nhóm máu và tuần hoàn, hô hấp và thuốc lá, bài tiết và môi trường trong). **Hóa Bài 6–8 và Sinh Bài 37 không thấy trong đề cương trường** nên đã ghi chú “ngoài đề cương”.
- **Lịch sử và Địa lí (25 bài):** thêm 2 bài Lịch sử luyện đề theo đề thi có hướng dẫn chấm (cách mạng tư sản, cách mạng công nghiệp, Đông Nam Á, đế quốc; Nam – Bắc triều, Trịnh – Nguyễn, Tây Sơn có bảng sự kiện 1771–1789, văn hóa XVI–XVIII). Đề thi có cả Bài 10 (chủ nghĩa đế quốc) nên bài này không còn ghi “ngoài đề cương”. Một câu trắc nghiệm về “hệ quả tiêu cực” của xung đột Nam – Bắc triều và Trịnh – Nguyễn có đáp án trong hướng dẫn chấm không khớp với câu hỏi nên mình bỏ. Thêm 2 bài Địa lí luyện đề theo đề thi có hướng dẫn chấm (vị trí, địa hình, khoáng sản, gió mùa, khí hậu, tính nhiệt độ trung bình và biên độ; sông ngòi). Lưu ý: hướng dẫn chấm gốc ghi biên độ nhiệt 15,3 °C, nhưng 31,4 − 15,3 = 16,1 °C; bài của mình dùng 16,1 và ghi chú để giáo viên xác nhận.
- **Lịch sử và Địa lí (đề cương trường):** Lịch sử Bài 1–9 (Bài 7, 8, 9 viết lại chi tiết theo đề cương trường, tách thành 5 bài) và Bài 10 (ghi chú “ngoài đề cương”, vì trường ôn đến hết Bài 9); Địa lí Bài 1–6 và 3 bài ôn tập theo đề cương trường (vị trí và địa hình; khoáng sản và khí hậu; sông ngòi, đất, sinh vật).
- **GDCD (12 bài):** thêm 2 bài luyện đề: mục tiêu cá nhân (Bài 6) và trắc nghiệm tổng hợp, tình huống đúng/sai, tự luận. Đề thi GDCD có cả Bài 6 nên Bài 6 không còn ghi “ngoài đề cương”; chỉ Bài 2 còn ghi chú. Đề không kèm đáp án nên đáp án do người soạn tự làm (câu về cơ quan công quyền bảo vệ lẽ phải và nhận xét về mẹ bạn L mình bỏ vì chưa chắc đáp án).
- **GDCD (đề cương trường):** đề cương trường gồm 4 nội dung: Bài 1 (uống nước nhớ nguồn), Bài 3 (lao động cần cù, sáng tạo), Bài 4 (bảo vệ lẽ phải), Bài 5 (bảo vệ môi trường và tài nguyên thiên nhiên). Mỗi nội dung có thêm 1 bài ôn tập bám sát câu hỏi lí thuyết và trắc nghiệm của đề cương (ca dao, tình huống, ngày Môi trường thế giới 5/6, Giờ Trái Đất 20 giờ 30 – 21 giờ 30, Điều 4 Luật Bảo vệ môi trường 2020). **Bài 2 (đa dạng dân tộc) và Bài 6 (mục tiêu cá nhân) không thấy trong đề cương trường** nên xếp cuối và ghi chú “ngoài đề cương”. Đề cương không kèm đáp án nên đáp án do người soạn tự làm; chi tiết “Điều 4” được đối chiếu qua kết quả tìm kiếm trên mạng, chưa mở văn bản luật gốc.
- **Cần giáo viên đối chiếu:** đáp án GDCD (đề cương không có đáp án); các mốc năm, tên người ngoài đề cương trường trong Lịch sử Bài 1–6; vài con số Địa lí do người soạn nhớ (ví dụ diện tích đồng bằng sông Hồng); đáp án của một số câu trong đề trắc nghiệm của trường (ví dụ số bước sơ cứu gãy xương) mình chưa dùng vì không biết đáp án.
- **Chưa dùng:** đề thi học kì 1 của năm học còn lại (mới có một năm: 2024–2025);  các file Toán lớp 6, 7, 9 trong tệp nén (chưa soạn vì app mới làm lớp 7 và lớp 8, và công thức Toán trong file là hình ảnh).
- Mình đã cố tránh mọi chi tiết không chắc chắn (năm, tên người, số liệu). Nếu thấy chỗ nào sai, hãy sửa theo mục 3b.

---

## 8. Cấu trúc thư mục

```
on-thi-sieu-toc/
├── index.html            ← mở file này để dùng
├── kiem-tra.html         ← mở để kiểm tra dữ liệu
├── README.md             ← file hướng dẫn này
├── css/style.css         ← giao diện
├── js/
│   ├── app.js            ← màn hình, điều hướng
│   ├── storage.js        ← lưu dữ liệu, sao lưu/khôi phục, mã chuyển hồ sơ
│   ├── qr.js             ← tạo mã QR (tự viết, không cần mạng)
│   ├── music.js          ← nhạc nền tự tạo (Web Audio)
│   ├── quiz.js           ← làm bài, thi thử, sổ câu sai, tính XP
│   ├── planner.js        ← lịch ôn
│   └── parent.js         ← Góc phụ huynh
├── data/
│   ├── catalog.js        ← danh sách lớp, kỳ, môn
│   ├── lop7/hk1/         ← dữ liệu 6 môn lớp 7 học kỳ 1
│   └── lop8/hk1/         ← dữ liệu 6 môn lớp 8 học kỳ 1
└── cong-cu/              ← công cụ kiểm tra dữ liệu
```

## 9. Xử lý sự cố nhanh

| Hiện tượng | Cách xử lý |
|---|---|
| Mở app thấy trang trắng | Kiểm tra đã giữ nguyên các thư mục `css`, `js`, `data`. Mở `kiem-tra.html` xem báo lỗi gì. |
| Mất tiến độ | Có thể đã xóa lịch sử trình duyệt hoặc dùng chế độ ẩn danh. Khôi phục từ file sao lưu. |
| Video không phát trong khung | Bấm "Mở trên YouTube". Mở app qua link web (mục 2) thường phát tốt hơn mở trực tiếp từ file. |
| Thêm file dữ liệu mới nhưng không thấy | Chưa thêm dòng `<script>` vào `index.html` (xem 3c). |
| Mã QR/link bạn bè quét không mở được | Link `file://` hoặc `localhost` chỉ chạy trên máy bạn. Đưa app lên mạng rồi lưu địa chỉ web trong màn hình Chia sẻ. |
| Không nghe thấy nhạc nền | Bấm 🎵 xem đang Bật chưa, kéo âm lượng lên, bấm thử một lần vào trang. iPhone cần tắt công tắc im lặng. |
| Dán mã chuyển hồ sơ bị báo lỗi | Cần sao chép đủ cả mã (bắt đầu `OTSC1:`). Nếu ứng dụng nhắn tin cắt bớt tin dài, dùng **Tải file hồ sơ** thay thế. |
| Báo "không lưu được dữ liệu" | Trình duyệt đang chặn lưu trữ (ẩn danh hoặc đã tắt). Đổi sang cửa sổ thường. |

## 8. Lớp 6 và lớp 9 (26/12/2026)
- Thêm **26 bài lớp 6** và **26 bài lớp 9** (học kỳ 1, đủ 6 môn), lấy từ bản cũ của app (`on-thi-sieu-toc.web.app`, soạn ngày 15/12 theo đề cương cuối kì 1 của trường).
- Mỗi bài là một chuyên đề "Đề cương cuối kì 1", ít bài hơn lớp 7 và lớp 8 (lớp 8 có 124 bài).
- 52 bài đề cương này đã được gắn link YouTube (kiểm tra bằng oEmbed: đều còn tồn tại và cho phép nhúng).
- Đáp án do soạn tự động, chưa có giáo viên rà. Trong file Word đề cương, công thức Toán là hình ảnh nên phần công thức soạn theo kiến thức chuẩn.
- Tổng cả app (sau đợt 1): **263 bài**.

## 9. Bài soạn thêm cho lớp 6 và lớp 9 (26/12/2026)
- Soạn thêm **20 bài**: 10 bài lớp 6 và 10 bài lớp 9, trải đều 6 môn (Toán 8, KHTN 4, Lịch sử và Địa lí 2, GDCD 2, Ngữ văn 2, Tiếng Anh 2). File mới nằm cạnh các file `de-cuong-*.js`: `toan.js`, `khtn.js`, `lich-su-dia-li.js`, `gdcd.js`, `ngu-van.js`, `tieng-anh.js` trong `data/lop6/hk1/` và `data/lop9/hk1/`.
- Mục lục lấy từ trang giải bài SGK Kết nối tri thức trên loigiaihay.com. Câu hỏi và lời giải do mình tự viết, **chưa ai rà lại**. Đáp án Toán, Hóa, Sinh, Tiếng Anh, Ngữ văn và GDCD cần giáo viên xem.
- Ngữ văn và Tiếng Anh chỉ ôn **kiến thức Tiếng Việt và ngữ pháp trọng tâm**, không ôn văn bản cụ thể và không gắn với từng Unit của sách vì chưa chắc phạm vi.
- Cả 20 bài đều có link YouTube, chọn theo tên video, tên kênh và độ dài. Mình chưa xem nội dung video. Một số video chỉ khớp một phần bài (ví dụ Toán 6 chia hết chỉ có dấu hiệu chia hết, Địa lí 6 chỉ có Bài 1 kinh vĩ tuyến, Tiếng Anh 6 chỉ có hiện tại đơn, Tiếng Anh 9 chỉ có câu tường thuật).

## 10. Đợt 2: soạn thêm cho lớp 6 và lớp 9 (26/12/2026)
- Soạn thêm **24 bài**: 11 bài lớp 6 và 13 bài lớp 9. File mới có đuôi `-2` (ví dụ `data/lop6/hk1/toan-2.js`, `data/lop9/hk1/khtn-2.js`).
- **Lớp 6:** Toán 3 (ƯCLN và BCNN, nhân chia số nguyên, trục và tâm đối xứng), KHTN 2 (đo lường, tế bào), Lịch sử và Địa lí 3 (chuyển động Trái Đất, xã hội nguyên thủy, Ai Cập và Lưỡng Hà), GDCD 1 (Bài 2), Ngữ văn 1 (cốt truyện, ngôi kể, thơ lục bát), Tiếng Anh 1 (so sánh tính từ).
- **Lớp 9:** Toán 4 (lập hệ phương trình, căn bậc hai, đường tròn và cung, tiếp tuyến), KHTN 3 (cơ năng, khúc xạ ánh sáng, hợp kim và ăn mòn), Lịch sử 2 (Chiến tranh thế giới thứ hai, Nguyễn Ái Quốc và Đảng ra đời), GDCD 2 (Bài 8, Bài 9), Ngữ văn 1 (biện pháp tu từ), Tiếng Anh 1 (mệnh đề quan hệ).
- Cả 24 bài đều có link YouTube (kiểm tra bằng oEmbed: còn tồn tại và cho phép nhúng). Mình chưa xem nội dung video. Nhiều video chỉ khớp một phần bài.
- Câu hỏi và lời giải do mình tự viết, **chưa ai rà lại**. Mục lục lấy từ SGK Kết nối tri thức (loigiaihay.com). Với Lịch sử 6, Ngữ văn, Tiếng Anh và vài bài KHTN, mình **không chắc bài đó nằm ở học kỳ 1 hay học kỳ 2 của trường**, nên nhờ giáo viên đối chiếu đề cương.
- Tổng cả app (sau đợt 2): **287 bài**.

## 11. Đợt 3: Lịch sử và Địa lí lớp 6 và Địa lí lớp 9 (26/12/2026)
- Soạn thêm **9 bài** trong file `lich-su-dia-li-3.js` của lớp 6 và lớp 9, bám theo đề cương trường: Lịch sử 6 (Ấn Độ cổ đại, Trung Quốc cổ đại, Hy Lạp và La Mã), Địa lí 6 (cấu tạo Trái Đất, động đất, núi lửa), Địa lí 9 (dân cư và lao động, nông – lâm – thủy sản, giao thông và bưu chính viễn thông, Đồng bằng sông Hồng, Trung du và miền núi phía Bắc).
- Cả 9 bài đều có link YouTube. Video Địa lí 9 giao thông chỉ có phần bưu chính viễn thông. Mình chưa xem nội dung video.
- Một số số liệu Địa lí (dân số, độ dài quốc lộ, đường sắt, độ cao Phan-xi-păng) mình nhớ, đã ghi "khoảng". Giáo viên nên đối chiếu với SGK.
- Tổng cả app (sau đợt 3): **296 bài**.

## 12. Học kỳ 2 lớp 6 (27/12/2026)
- Soạn **39 bài** trong thư mục `data/lop6/hk2/` (Toán 9, KHTN 9, Lịch sử và Địa lí 7, GDCD 4, Ngữ văn 4, Tiếng Anh 6), theo SGK Kết nối tri thức.
- Phạm vi bám nguồn đề cương học kỳ 2 năm học 2025–2026 (theo Công văn 7991) của hoatieu.vn và đề tham khảo trên VietJack. Các trang này chỉ cho xem phần mở đầu, nên phạm vi chi tiết là suy ra từ mục lục sách và phần xem trước. Giáo viên nên đối chiếu với đề cương của trường.
- Lịch sử: Bài 16–18. Địa lí: Bài 22–24 và phần khí hậu. Tiếng Anh: Unit 7–11 và phát âm. Phần ngữ pháp gắn với từng Unit do mình sắp xếp theo danh sách ngữ pháp trong đề cương, chưa kiểm tra với sách.
- Cả 39 bài đều có link YouTube. Mình chưa xem nội dung video, chỉ kiểm tra link còn tồn tại và cho phép nhúng.
- Ngữ văn học kỳ 2 chỉ ôn đọc hiểu, tiếng Việt và viết. Mình chưa soạn từng văn bản trong sách.
- Đáp án chưa ai rà.
- Tổng cả app: **335 bài**.

## 13. Học kỳ 2 lớp 7 (27/12/2026)
- Soạn **51 bài** trong thư mục `data/lop7/hk2/` (Toán 10, KHTN 9, Lịch sử và Địa lí 15, GDCD 4, Ngữ văn 7, Tiếng Anh 6), theo SGK Kết nối tri thức và Global Success.
- Phạm vi bám nguồn đề cương học kỳ 2 năm học 2025–2026 của hoatieu.vn và vietjack.com. Các trang này chỉ cho xem một phần, nên phạm vi chi tiết từng môn là suy ra từ mục lục sách (loigiaihay.com) và phần xem trước. Giáo viên nên đối chiếu với đề cương của trường.
- Toán: Bài 20–37 (tỉ lệ thức, đại lượng tỉ lệ, đa thức, xác suất, quan hệ trong tam giác, hình khối). KHTN: nam châm và từ trường, trao đổi chất, quang hợp, hô hấp tế bào, sinh trưởng, sinh sản. Lịch sử: Bài 7–17 (trừ Bài 18). Địa lí: Nam Phi, châu Mỹ, Đại Dương, Nam Cực. GDCD: Bài 7–10. Tiếng Anh: Unit 7–12. Ngữ văn: tiếng Việt (thành ngữ, biện pháp tu từ, dấu chấm lửng, mạch lạc, liên kết, thuật ngữ, từ Hán Việt, cước chú) và ba dạng bài viết.
- Cả 51 bài đều có link YouTube. Mình chưa xem nội dung video, chỉ kiểm tra link còn tồn tại và cho phép nhúng. Một số video chỉ khớp một phần bài (ví dụ Lịch sử Bài 7–8 dùng video Vương quốc Lào).
- Nhiều số liệu và năm lấy theo kiến thức SGK mình nhớ, giáo viên nên đối chiếu. Đáp án chưa ai rà.
- Tổng cả app: **386 bài**.

## 14. Học kỳ 2 lớp 8 và hai bài bổ sung lớp 7 (26/12/2026)
- Soạn **59 bài** học kỳ 2 lớp 8 trong thư mục `data/lop8/hk2/`: Toán 12 (Bài 21–37: phân thức, phương trình, hàm số bậc nhất, tam giác đồng dạng), KHTN 15 (Hóa Bài 9–12, Lí Bài 20–29, Sinh Bài 38–47), Lịch sử và Địa lí 15 (Lịch sử Bài 11–19, Địa lí Bài 7–12), GDCD 4 (Bài 7–10), Ngữ văn 7, Tiếng Anh 6 (Unit 7–12).
- Bổ sung 2 bài lớp 7 học kỳ 2: Lịch sử Bài 18 (Chăm-pa và Nam Bộ) và KHTN Bài 34–35 (ứng dụng cảm ứng).
- Phạm vi theo mục lục SGK Kết nối tri thức và Global Success trên loigiaihay.com, cùng các trang đề cương học kỳ 2 của vietjack.com và hoatieu.vn (chỉ xem được một phần). Phạm vi từng bài là suy ra, giáo viên nên đối chiếu với đề cương của trường.
- Cả 61 bài đều có link YouTube, đã kiểm tra bằng oEmbed (còn tồn tại, cho phép nhúng). Mình chưa xem nội dung video; một số video chỉ khớp một phần bài (ví dụ KHTN Bài 45 chỉ có phần sinh quyển, Tiếng Anh dùng video bài Closer Look hoặc Getting Started của từng Unit).
- Ngữ văn học kỳ 2 chỉ gồm Tiếng Việt (trợ từ, thán từ, thành phần biệt lập, câu theo mục đích nói), đọc hiểu thơ tự do và các bài viết. Chưa soạn từng văn bản trong sách vì danh mục văn bản khác nhau giữa các nguồn.
- Nhiều năm, số liệu lịch sử và địa lí lấy theo kiến thức SGK mình nhớ; Toán và KHTN tự soạn. Đáp án chưa ai rà.
- Tổng cả app: **447 bài**.

## 15. Học kỳ 2 lớp 9 (27/12/2026)
- Soạn **52 bài** học kỳ 2 lớp 9 trong thư mục `data/lop9/hk2/`: Toán 10 (Bài 18–32: hàm số y = ax², phương trình bậc hai, Viète, tần số, xác suất, góc nội tiếp, tứ giác nội tiếp, hình trụ, nón, cầu), KHTN 14 (Vật lí 4: điện, điện từ, năng lượng; Hóa học 6: hợp chất hữu cơ đến polymer; Sinh học 4: di truyền liên kết, đột biến NST, công nghệ gene, tiến hóa), Lịch sử và Địa lí 13 (Lịch sử Bài 10–21, Địa lí các vùng và biển đảo), GDCD 5 (Bài 2, 3, 5, 7, 10), Ngữ văn 4, Tiếng Anh 6 (Unit 7–12).
- Phạm vi theo mục lục SGK Kết nối tri thức và Global Success trên loigiaihay.com, cùng các trang đề cương học kỳ 2 của vietjack.com và hoatieu.vn (chỉ xem được một phần). Phạm vi từng bài là suy ra, giáo viên nên đối chiếu với đề cương của trường.
- Cả 52 bài đều có link YouTube, đã kiểm tra bằng oEmbed (còn tồn tại, cho phép nhúng). Mình chưa xem nội dung video; nhiều video chỉ khớp một phần bài (ví dụ Toán Bài 22–24 dùng video Bài 22, Hóa Bài 26–27 dùng video Bài 26, Tiếng Anh dùng video Getting Started của từng Unit, không phải phần ngữ pháp).
- Ngữ văn chỉ gồm đặc điểm thể loại và kĩ năng: văn nghị luận “Đấu tranh cho một thế giới hòa bình”, đọc hiểu thơ, hai kiểu bài viết. Chưa soạn từng văn bản trong sách vì danh mục khác nhau giữa các nguồn.
- Tên đơn vị hành chính trong phần Địa lí theo SGK (trước khi sáp nhập tỉnh), ví dụ Hoàng Sa thuộc Đà Nẵng, Trường Sa thuộc Khánh Hòa. Nhiều năm, số liệu lịch sử và địa lí lấy theo kiến thức SGK mình nhớ; Toán và KHTN tự soạn. Đáp án chưa ai rà.
- Tổng cả app: **499 bài**.
