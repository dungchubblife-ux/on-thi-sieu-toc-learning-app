/* music.js – nhạc nền nhẹ nhàng, do app TỰ TẠO bằng Web Audio API (không dùng file nhạc, không cần mạng).
   Phát khi đang học bài / làm trắc nghiệm / thi thử; tự nhỏ dần rồi tắt ở màn hình khác.
   Cài đặt lưu trong Store.get().caiDat: nhac (bật/tắt), nhacKieu ('piano' | 'bell'), nhacTo (0–1). */
(function () {
  'use strict';
  const M = window.Music = {};
  let ctx = null, master = null, bus = null;
  let timer = null, stopT = null, previewT = null;
  let playing = false, scene = null, unlocked = false, previewUntil = 0;
  let nextNote = 0, nextChord = 0, chordIdx = 0, melIdx = 4;

  const midi = n => 440 * Math.pow(2, (n - 69) / 12);
  /* Cmaj7 → Am7 → Fmaj7 → G6 : hợp âm quen thuộc, nghe êm */
  const CHORDS = [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59]];
  const SCALE = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81];            // gam ngũ cung C: không bao giờ "chói tai"
  const rnd = (a, b) => a + Math.random() * (b - a);

  function settings() {
    const c = (window.Store && Store.get().caiDat) || {};
    return { nhac: c.nhac !== false, kieu: c.nhacKieu === 'bell' ? 'bell' : 'piano', to: typeof c.nhacTo === 'number' ? Math.max(0, Math.min(1, c.nhacTo)) : 0.5 };
  }

  /* ---- Dựng chuỗi xử lý âm thanh: nốt → lọc trầm → (vang) → âm lượng tổng → loa ---- */
  function build(c) {
    const m = c.createGain(); m.gain.value = 0; m.connect(c.destination);
    const b = c.createGain(); const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2000;
    b.connect(lp); lp.connect(m);
    const dl = c.createDelay(1); dl.delayTime.value = 0.42;
    const fb = c.createGain(); fb.gain.value = 0.38; const wet = c.createGain(); wet.gain.value = 0.32;
    lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(m);
    return { master: m, bus: b };
  }

  function note(c, out, f, t, dur, vol, kieu) {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(out);
    const parts = kieu === 'bell' ? [[1, 1, 'sine'], [2.76, 0.16, 'sine']] : [[1, 1, 'triangle'], [2, 0.22, 'sine']];
    parts.forEach(p => {
      const o = c.createOscillator(), pg = c.createGain(); o.type = p[2]; o.frequency.value = f * p[0]; pg.gain.value = p[1];
      o.connect(pg); pg.connect(g); o.start(t); o.stop(t + dur + 0.1);
    });
  }
  function pad(c, out, chord, t, dur) {
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.025, t + dur * 0.4); g.gain.linearRampToValueAtTime(0.0001, t + dur + 1.5);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; g.connect(lp); lp.connect(out);
    chord.forEach((m, i) => { const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = midi(m); o.detune.value = i % 2 ? 4 : -4; o.connect(g); o.start(t); o.stop(t + dur + 1.6); });
  }

  /* Xếp lịch các nốt sắp tới (nhìn trước ~1,5 giây) */
  function schedule(c, out, now, kieu) {
    while (nextChord < now + 2) {
      const ch = CHORDS[chordIdx % CHORDS.length];
      pad(c, out, ch, nextChord, 10);
      note(c, out, midi(ch[0]), nextChord, 5, 0.08, 'piano');          // nốt trầm đầu mỗi hợp âm
      chordIdx++; nextChord += 9;
    }
    while (nextNote < now + 1.5) {
      if (Math.random() < 0.25) { nextNote += rnd(1.2, 2.2); continue; }  // thỉnh thoảng nghỉ một nhịp
      melIdx = Math.max(0, Math.min(SCALE.length - 1, melIdx + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
      const bell = kieu === 'bell';
      const m = SCALE[melIdx] + (bell ? 12 : 0);
      note(c, out, midi(m), nextNote, bell ? 3.6 : 2.8, bell ? 0.065 : 0.10, kieu);
      nextNote += bell ? rnd(2.2, 4.0) : rnd(1.4, 2.9);
    }
  }

  function level() { const s = settings(); return s.to * (scene === 'thi' ? 0.7 : 1) * 0.6; }

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      try { ctx = new AC(); } catch (e) { return null; }
      const g = build(ctx); master = g.master; bus = g.bus;
    }
    return ctx;
  }
  M.getCtx = getCtx;

  function start() {
    const c = getCtx(); if (!c) return;
    clearTimeout(stopT); stopT = null;
    if (c.state === 'suspended') c.resume().catch(() => {});
    if (!timer) {
      nextChord = c.currentTime + 0.05; nextNote = c.currentTime + 0.6; chordIdx = Math.floor(Math.random() * CHORDS.length);
      const tick = () => schedule(c, bus, c.currentTime, settings().kieu);
      tick(); timer = setInterval(tick, 300);
    }
    playing = true; master.gain.setTargetAtTime(level(), c.currentTime, 0.7);
  }
  function stop() {
    if (!playing || !ctx) return;
    playing = false; master.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    clearTimeout(stopT); stopT = setTimeout(() => { if (!playing) { clearInterval(timer); timer = null; } }, 2500);
  }

  /* Quyết định bật/tắt theo: cài đặt, màn hình hiện tại, và đã có thao tác chạm đầu tiên chưa */
  M.sync = function () {
    const s = settings();
    const want = s.nhac && (!!scene || Date.now() < previewUntil);
    if (want) { if (unlocked) start(); } else stop();
  };
  M.setScene = function (name) { scene = name || null; M.sync(); };
  M.update = function () { if (playing && ctx) master.gain.setTargetAtTime(level(), ctx.currentTime, 0.15); M.sync(); };
  M.preview = function () {                                  // nghe thử 6 giây ở màn hình bất kỳ
    previewUntil = Date.now() + 6000; clearTimeout(previewT); previewT = setTimeout(M.sync, 6100); M.sync();
  };
  M.isPlaying = () => playing;

  /* Trình duyệt chỉ cho phát âm thanh SAU khi người dùng chạm/bấm lần đầu */
  function unlock() {
    if (unlocked) return; unlocked = true;
    ['click', 'keydown', 'touchend', 'pointerup'].forEach(ev => document.removeEventListener(ev, unlock, true));
    M.sync();
  }
  ['click', 'keydown', 'touchend', 'pointerup'].forEach(ev => document.addEventListener(ev, unlock, true));

  /* Ẩn tab / khóa màn hình → tạm dừng cho đỡ tốn pin */
  document.addEventListener('visibilitychange', () => {
    if (!ctx || !playing) return;
    if (document.hidden) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {});
  });

  /* Chỉ dùng khi kiểm thử: dựng nhạc ngoại tuyến N giây và trả về thống kê âm lượng, không phát ra loa */
  M._render = async function (sec, kieu) {
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const rate = 22050, c = new OC(1, rate * sec, rate);
    const g = build(c); g.master.gain.value = 0.6 * 0.5;
    nextChord = 0.05; nextNote = 0.6; chordIdx = 0;
    for (let t = 0; t <= sec; t += 0.3) schedule(c, g.bus, t, kieu || 'piano');
    const buf = await c.startRendering(); const d = buf.getChannelData(0);
    let peak = 0, sum = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; sum += d[i] * d[i]; }
    const sec1 = Math.floor(d.length / sec); const quiet = [];
    for (let s = 0; s < sec; s++) { let e = 0; for (let i = s * sec1; i < (s + 1) * sec1; i++) e += d[i] * d[i]; quiet.push(Math.sqrt(e / sec1)); }
    return { peak: peak, rms: Math.sqrt(sum / d.length), perSecond: quiet, samples: Array.from(d) };
  };
})();
