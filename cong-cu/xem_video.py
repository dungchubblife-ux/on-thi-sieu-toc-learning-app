#!/usr/bin/env python3
"""Cắt ảnh và chép lời thoại của một video. Cách dùng: python xem_video.py "tên file.mp4"

Kết quả nằm trong ket_qua/<tên video>/ (tính từ thư mục đang chạy lệnh).
Video gốc chỉ được đọc, không bị sửa hay xóa.
"""
import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

MAX_ANH = 80
RONG_ANH = 768


def chay(lenh):
    kq = subprocess.run(lenh, capture_output=True, encoding="utf-8", errors="replace")
    if kq.returncode != 0:
        raise RuntimeError(kq.stderr.strip()[-800:])
    return kq.stdout


def doc_thong_tin(video):
    data = json.loads(chay([
        "ffprobe", "-v", "error", "-print_format", "json",
        "-show_format", "-show_streams", str(video),
    ]))
    hinh = next((s for s in data["streams"] if s["codec_type"] == "video"
                 and not s.get("disposition", {}).get("attached_pic")), None)
    if hinh is None:
        raise RuntimeError("File này không có hình.")
    rong, cao = hinh["width"], hinh["height"]
    # Video quay dọc trên điện thoại thường lưu nằm ngang kèm góc xoay.
    goc = next((d["rotation"] for d in hinh.get("side_data_list", []) if "rotation" in d), 0)
    if abs(int(goc)) % 180 == 90:
        rong, cao = cao, rong
    thoi_luong = float(data["format"].get("duration") or hinh.get("duration") or 0)
    if thoi_luong <= 0:
        raise RuntimeError("Không đọc được thời lượng video.")
    return {
        "thoi_luong_giay": round(thoi_luong, 2),
        "rong": rong,
        "cao": cao,
        "co_tieng": any(s["codec_type"] == "audio" for s in data["streams"]),
    }


def cac_moc(thoi_luong):
    """3 giây đầu: 2 ảnh/giây. Sau đó: 1 ảnh mỗi 2 giây, thưa hơn nếu vượt 80 ảnh."""
    dau = [i * 0.5 for i in range(6) if i * 0.5 < thoi_luong]
    con_lai = MAX_ANH - len(dau)
    buoc = max(2.0, (thoi_luong - 3) / con_lai)
    if thoi_luong > 180:
        buoc = max(buoc, 3.0)  # quá 3 phút thì lấy thưa hơn
    sau = []
    t = 3.0
    while t < thoi_luong - 0.05 and len(sau) < con_lai:
        sau.append(round(t, 2))
        t += buoc
    return dau + sau


def cat_anh(video, thu_muc, thoi_luong):
    ket_qua = []
    for t in cac_moc(thoi_luong):
        anh = thu_muc / f"moc_{t:07.1f}s.jpg"
        chay([
            "ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(video),
            "-frames:v", "1", "-vf", f"scale='min({RONG_ANH},iw)':-2", "-q:v", "3", str(anh),
        ])
        if anh.exists():  # mốc sát cuối video có thể không còn khung hình
            ket_qua.append(anh)
    return ket_qua


def gio(giay):
    phut, giay = divmod(giay, 60)
    return f"{int(phut):02d}:{giay:04.1f}"


def chep_loi(video, thu_muc):
    tieng = thu_muc / "tieng.wav"
    chay(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vn",
          "-ac", "1", "-ar", "16000", str(tieng)])
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        return "CHƯA CHÉP ĐƯỢC LỜI: chưa cài faster-whisper."
    mo_hinh = WhisperModel("small", device="cpu", compute_type="int8")
    doan, _ = mo_hinh.transcribe(str(tieng), language="vi", vad_filter=True)
    dong = [f"[{gio(d.start)} - {gio(d.end)}] {d.text.strip()}" for d in doan]
    return "\n".join(dong) or "Không nghe thấy lời thoại (có thể chỉ có nhạc hoặc tiếng động)."


def chon_thu_muc(video):
    """Hai video trùng tên ở hai nơi thì không ghi đè lên nhau."""
    goc = Path("ket_qua")
    so = 1
    while True:
        thu_muc = goc / (video.stem if so == 1 else f"{video.stem}_{so}")
        tt = thu_muc / "thong_tin.json"
        if not thu_muc.exists():
            return thu_muc
        if tt.exists() and json.loads(tt.read_text(encoding="utf-8")).get("video") == str(video):
            return thu_muc
        so += 1


def main():
    for luong in (sys.stdout, sys.stderr):
        luong.reconfigure(encoding="utf-8", errors="replace")  # cho cửa sổ lệnh Windows
    p = argparse.ArgumentParser(description="Cắt ảnh và chép lời thoại video.")
    p.add_argument("video", help="đường dẫn file video")
    video = Path(p.parse_args().video).expanduser().resolve()
    if not video.is_file():
        sys.exit(f"Không tìm thấy file: {video}")
    for ten in ("ffmpeg", "ffprobe"):
        if not shutil.which(ten):
            sys.exit(f"Chưa có {ten}. Cần cài FFmpeg trước.")

    try:
        tt = doc_thong_tin(video)
        thu_muc = chon_thu_muc(video)
        thu_muc.mkdir(parents=True, exist_ok=True)
        tt["video"] = str(video)
        (thu_muc / "thong_tin.json").write_text(
            json.dumps(tt, ensure_ascii=False, indent=2), encoding="utf-8")
        for cu in thu_muc.glob("moc_*s.jpg"):  # ảnh của lần chạy trước
            cu.unlink()
        anh = cat_anh(video, thu_muc, tt["thoi_luong_giay"])
        loi = chep_loi(video, thu_muc) if tt["co_tieng"] else "Video không có tiếng."
    except RuntimeError as e:
        sys.exit(f"Lỗi: {e}")

    (thu_muc / "loi_thoai.txt").write_text(loi + "\n", encoding="utf-8")
    print(f"Thời lượng: {tt['thoi_luong_giay']} giây")
    print(f"Khung hình: {tt['rong']}x{tt['cao']}")
    print(f"Có tiếng: {'có' if tt['co_tieng'] else 'không'}")
    print(f"Số ảnh: {len(anh)}")
    print(f"Kết quả: {thu_muc.resolve()}")


if __name__ == "__main__":
    main()
