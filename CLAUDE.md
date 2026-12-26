# Lệnh "xem video <tên file>"

Trả lời bằng tiếng Việt đời thường, câu ngắn. Từ khó hoặc tiếng Anh thì giải nghĩa ngay.

## Lần đầu trên một máy
- Kiểm tra: Windows hay Mac, Python, FFmpeg (gồm ffprobe), faster-whisper.
- Thiếu thì **hỏi người dùng trước khi cài**, chỉ cài từ nguồn chính thức, cài xong chạy thử.
- Lần chép lời đầu tiên, faster-whisper tải model "small" từ mạng.

## Khi người dùng nói "xem video <tên file>"
1. Chạy: `python cong-cu/xem_video.py "<đường dẫn video>"` (Mac: `python3`).
2. Mở và xem **tất cả** ảnh `moc_*s.jpg` trong `ket_qua/<tên video>/`; đọc `thong_tin.json` và `loi_thoai.txt`.
3. Báo cáo:
   1. Tóm tắt nội dung.
   2. 3 giây đầu có giữ chân người xem không, vì sao.
   3. Bảng từng cảnh: mốc giây, hình ảnh, lời thoại.
   4. Điểm hay, điểm yếu, cách sửa cụ thể.
4. Chỗ nào không thấy hoặc không nghe rõ thì nói rõ, không đoán. Ảnh chụp cách quãng nên không đủ để đánh giá chuyển động mượt hay giật. Claude không nghe trực tiếp: chỉ đọc lời do máy chép, không đánh giá được nhạc, giọng điệu, tiếng động.

Không sửa, không xóa video gốc.

## Link video
Công cụ này chỉ nhận file trong máy. Với link, dùng công cụ xem video đang được kết nối (nếu có); nếu cần cài thêm phần mềm tải video thì hỏi trước.

## Lưu ý
`ket_qua/` chứa ảnh và lời thoại riêng: không commit, và xóa khỏi thư mục trước khi kéo thả cả thư mục lên mạng (Netlify).
