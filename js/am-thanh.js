/* Âm thanh Vụ Tôm: nhạc và hiệu ứng tạo hoàn toàn bằng Web Audio, không cần file âm thanh.
   Dùng: const am = taoAmThanh(ctx); am.nhac('sang'); am.nen('mua', true); am.keu('raiCam'); am.mucNhac(0.7) */
(function (goc) {
  const NOT = { u: 5.6, o: 10.7, C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = n => NOT[n[0]] + (n[1] === '#' ? 1 : 0) + 12 * (+n.at(-1) + 1);
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const doc = s => s.trim().split(/\s+/).filter(x => x !== '|').map(x => { const [n, d] = x.split(':'); return [n === 'r' ? null : midi(n), parseFloat(d), d.endsWith('~')]; });

  /* Ba bài theo lối đờn ca tài tử. Dấu ~ là rung, u và o là hai nốt non của hơi oán.
     day: nốt đệm mỗi ô nhịp (H hò, X xang, E xê). dap: câu đàn cò chen vào chỗ nốt ngân. */
  const BUONG = { sang: { H: ['G2', 'D3', 'G3', 'D4'], X: ['C3', 'G3', 'C4', 'D4'], E: ['D3', 'A3', 'D4', 'G3'] }, oan: { H: ['D2', 'A2', 'D3', 'A3'], X: ['G2', 'D3', 'G3', 'A3'], E: ['A2', 'D3', 'A3', 'D4'] } };
  const BAI = {
    sang: { ten: 'Ghe ra vàm sớm', bpm: 92, phach: 2, day: 'sang', nhip: 'ly', doan: {
      A: { ha: 'E X X H X E H X X E X E X H E H', gd: 'D5:1 C5:.5 D5:.5 | E5:1 D5:1 | C5:.5 D5:.5 C5:.5 A4:.5 | G4:1.5~ r:.5 | G4:.5 A4:.5 C5:1 | D5:.5 E5:.5 D5:.5 C5:.5 | A4:.5 C5:.5 A4:.5 G4:.5 | C5:2~ | E5:1 G5:.5 E5:.5 | D5:1 C5:.5 D5:.5 | E5:.5 D5:.5 C5:.5 A4:.5 | D5:1.5~ r:.5 | C5:.5 D5:.5 E5:.5 D5:.5 | C5:.5 A4:.5 G4:1 | A4:.5 C5:.5 D5:.5 A4:.5 | G4:2~' },
      B: { ha: 'H E X X X E H E H X E H X H E H', gd: 'G5:1.5~ E5:.5 | D5:.5 E5:.5 G5:1 | A5:.5 G5:.5 E5:.5 D5:.5 | E5:2~ | C5:.5 D5:.5 E5:1 | D5:.5 C5:.5 A4:1 | G4:.5 A4:.5 C5:.5 A4:.5 | D5:2~ | r:.5 D5:.5 E5:.5 G5:.5 | E5:.5 D5:.5 C5:1 | D5:.5 C5:.5 A4:.5 C5:.5 | G4:1 A4:1 | C5:.5 D5:.5 C5:.5 A4:.5 | G4:.5 E4:.5 G4:.5 A4:.5 | C5:.5 A4:.5 D5:.5 A4:.5 | G4:2~' },
      N: { ha: 'H X E H', gd: 'r:2 | r:2 | r:2 | r:2' } },
      thu: [['A', 'truc'], ['A', 'co'], ['B', 'truc', 'ngan'], ['A', 'truc', 'co'], ['N', 'truc']] },
    chieu: { ten: 'Nước ròng chiều', bpm: 66, phach: 4, day: 'oan', nhip: 'oan', dap: ['A3:.5 G3:.5 u3:.5 G3:.5', 'D4:.5 o3:.5 A3:.5 G3:.5', 'u3:.5 G3:.5 A3:.5 D4:.5~'], doan: {
      A: { ha: 'H E X H X E X H', gd: 'r:1 A4:1 D5:1.5~ o4:.5 | A4:3 r:1 | G4:1.5~ A4:.5 u4:1 G4:1 | D4:3~ r:1 | D4:.5 u4:.5 G4:1~ A4:2 | o4:.5 A4:.5 G4:1 A4:.5 o4:.5 D5:1~ | A4:1 G4:.5 u4:.5 G4:1 u4:1 | D4:3~ r:1' },
      B: { ha: 'H X E E X H X H', gd: 'D5:1.5 u5:.5 D5:2~ | o4:.5 D5:.5 o4:.5 A4:.5 G4:2~ | A4:1 o4:.5 A4:.5 G4:1 u4:1 | A4:3 r:1 | G4:1~ A4:.5 G4:.5 u4:1 D4:1 | u4:.5 G4:.5 A4:1 D5:2~ | o4:.5 A4:.5 G4:.5 u4:.5 G4:.5 A4:.5 u4:1 | D4:3~ r:1' } },
      thu: [['A', 'truc'], ['B', 'co'], ['A', 'ngan'], ['B', 'truc', 'ngan']] },
    dem: { ten: 'Ầu ơ chòi vắng', bpm: 58, phach: 4, day: 'oan', nhip: 'ru', dap: ['D4:.5 C4:.5 A3:1', 'F3:.5 G3:.5 A3:1~', 'A3:.5 G3:.5 F3:.5 D3:.5'], doan: {
      A: { ha: 'E E X H X E X H', gd: 'A4:2 G4:1 A4:1 | C5:1 A4:3 | G4:1 A4:.5 G4:.5 F4:2~ | D4:3~ r:1 | F4:1 G4:1~ A4:2 | C5:.5 D5:.5 C5:1 A4:2 | G4:1 F4:.5 G4:.5 F4:1 D4:1 | D4:3~ r:1' },
      N: { ha: 'H X E H', gd: 'r:4 | r:4 | r:4 | r:4' } },
      thu: [['A', 'truc'], ['N', 'ngan'], ['A', 'ngan'], ['N', 'truc']] }
  };
  function soanBai(b) { // giai điệu đi trước, nền êm giữ nhịp, đàn cò chen câu, song loan gõ cuối câu
    const sp = 60 / b.bpm, ev = []; let t = 0, k = 0, c = 0;
    const them = (tt, l, m, d, v, x = {}) => ev.push({ t: Math.max(0, tt + ((k++ * 7919) % 17 - 8) * .0016), l, m, d, v: v * (.88 + ((k * 31) % 23) / 100), ...x });
    const cau = (chuoi, o, l, v, ha = 0) => { let p = 0, tr = null; for (const [m, d, rung] of doc(chuoi)) { if (m !== null) them(o + p * sp, l, m - ha, d * sp, v, { rung, tu: tr }); tr = m === null ? null : m - ha; p += d; } };
    for (const [ten, nhac, phu] of b.thu) {
      const d = b.doan[ten], ha = d.ha.split(' '), nots = doc(d.gd); let p = 0, tr = null;
      nots.forEach(([m, dai, rung], i) => {
        const o = t + p * sp;
        if (m !== null) {
          them(o, nhac, m, dai * sp, p % b.phach === 0 ? 1 : .86, { rung, tu: tr });
          if (phu && (dai >= 1 || p % 2 === 0)) them(o + .02, phu, m - 12, dai * sp, .42, { rung, tu: tr === null ? null : tr - 12 });
          if (b.dap && dai >= 3 && nhac !== 'co') cau(b.dap[c++ % b.dap.length], o + sp * 1.5, 'co', .5);
        } tr = m; p += dai;
      });
      ha.forEach((h, i) => {
        const n = BUONG[b.day][h].map(midi), o = t + i * b.phach * sp, het = i % 4 === 3;
        them(o, 'bass', n[0], b.phach * sp * .9, .45); them(o, 'nen', n[1], b.phach * sp, b.nhip === 'ly' ? .35 : .55); them(o, 'nen', n[2], b.phach * sp, b.nhip === 'ly' ? .3 : .5);
        if (b.nhip === 'ly') { them(o + .5 * sp, 'em', n[2], .3, .34); them(o + 1 * sp, 'em', n[1], .3, .4); them(o + 1.5 * sp, 'em', n[3], .3, .34); if (i % 2) them(o + 1.75 * sp, 'em', n[2], .2, .24); them(o + sp, 'loan', 0, .1, het ? 1 : .32); if (het) them(o + 1.5 * sp, 'loan', 0, .1, .6); }
        if (b.nhip === 'oan') { them(o + 1 * sp, 'em', n[1], 1, .3); them(o + 2 * sp, 'em', n[2], 1, .34); if (!het) them(o + 3.5 * sp, 'em', n[1], .5, .26); if (het) them(o + 3 * sp, 'loan', 0, .1, 1); else if (i % 2) them(o + 3 * sp, 'loan', 0, .1, .4); }
        if (b.nhip === 'ru') { them(o + 2 * sp, 'em', n[2], 1.5, .24); if (het) them(o + 3 * sp, 'loan', 0, .1, .4); }
        if (b.dap && ten === 'N' && i < 3) cau(b.dap[i % 3], o + sp, nhac, .6, nhac === 'truc' ? -12 : 0);
      });
      t += ha.length * b.phach * sp;
    }
    return { ev: ev.sort((x, y) => x.t - y.t), dai: t };
  }
  goc.taoAmThanh = function (ctx) {
    const R = Math.random, sr = ctx.sampleRate, G = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const nen = ctx.createDynamicsCompressor(); nen.threshold.value = -14; nen.ratio.value = 4; nen.connect(ctx.destination);
    const tong = G(1.7); tong.connect(nen);
    const bNhac = G(.7), bKeu = G(.8), bNen = G(.6); [bNhac, bKeu, bNen].forEach(b => b.connect(tong));
    const vang = ctx.createConvolver(); { const n = sr * 1.6 | 0, b = ctx.createBuffer(2, n, sr); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { l += ((R() * 2 - 1) - l) * .35; d[i] = l * (1 - i / n) ** 3; } } vang.buffer = b; }
    const gui = G(.35), guiK = G(.16); bNhac.connect(gui); bKeu.connect(guiK); gui.connect(vang); guiK.connect(vang); vang.connect(tong);
    const on = ctx.createBuffer(1, sr * 2, sr); { const d = on.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1; }

    const bao = (g, t, v, len, vao = .005) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + vao); g.gain.exponentialRampToValueAtTime(.0001, t + len); };
    const am = (f1, f2, t, len, v, kieu = 'sine', ra = bKeu, vao) => { const o = ctx.createOscillator(), g = G(0); o.type = kieu; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + len); bao(g, t, v, len, vao); o.connect(g).connect(ra); o.start(t); o.stop(t + len + .02); };
    const xi = (t, len, v, f, q = 1, kieu = 'bandpass', ra = bKeu, f2 = f, vao) => { const s = ctx.createBufferSource(), l = ctx.createBiquadFilter(), g = G(0); s.buffer = on; l.type = kieu; l.Q.value = q; l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(f2, t + len); bao(g, t, v, len, vao); s.connect(l).connect(g).connect(ra); s.start(t, R() * 1.5, len + .05); };

    /* đường cao độ (đơn vị cung) cho nốt nhấn, rung, luyến: dùng chung cho mọi nhạc cụ miền Tây */
    const uon = (p, t, e, doi, luyen, sau) => {
      const n = Math.max(8, Math.min(160, e.d * 60 | 0)), a = new Float32Array(n), len = Math.max(.12, e.d), tu = e.tu == null ? 0 : cat(e.tu - e.m, -5, 5);
      for (let i = 0; i < n; i++) { const x = i / (n - 1) * len, k = Math.max(0, 1 - x / luyen), v = Math.min(1, Math.max(0, (x - .16) / .3)); a[i] = doi((tu ? tu * k * k : 0) + (e.rung ? Math.sin(x * TAU * 5.2) * sau * v : 0)); }
      p.setValueCurveAtTime(a, t, len);
    };
    const cat = (v, a, b) => v < a ? a : v > b ? b : v, TAU = Math.PI * 2;
    const LUC = {
      em: (e, t, ra) => { const len = Math.max(.28, e.d), g = G(0); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.1 * e.v, t + .06); g.gain.linearRampToValueAtTime(.0001, t + len + .2); for (const [k, a] of [[1, 1], [2, .12]]) { const o = ctx.createOscillator(), h = G(a); o.frequency.value = hz(e.m) * k; o.connect(h).connect(g); o.start(t); o.stop(t + len + .22); } g.connect(ra); },
      co: (e, t, ra) => { // đàn cò: tiếng kéo, vào êm, rung sâu khi ngân
        const len = Math.max(.2, e.d), E = { ...e, d: len }, g = G(0), v = .085 * e.v, l = ctx.createBiquadFilter(), p = ctx.createBiquadFilter(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .8, t + .08); g.gain.linearRampToValueAtTime(v, t + Math.max(.1, len * .5)); g.gain.linearRampToValueAtTime(.0001, t + len + .12);
        l.type = 'lowpass'; l.frequency.value = 1700; p.type = 'peaking'; p.frequency.value = 950; p.gain.value = 5; p.Q.value = 1.2;
        for (const [w, a] of [['sawtooth', .5], ['triangle', .8]]) { const o = ctx.createOscillator(), h = G(a); o.type = w; uon(o.frequency, t, E, q => hz(e.m + q), .14, .34); o.connect(h).connect(l); o.start(t); o.stop(t + len + .14); }
        l.connect(p).connect(g).connect(ra); },
      ngan: (e, t, ra) => { // giọng ngân ầu ơ, không lời
        const len = Math.max(.25, e.d * 1.02), E = { ...e, d: len }, g = G(0), v = .15 * e.v; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .11); g.gain.setValueAtTime(v * .94, t + Math.max(.12, len - .12)); g.gain.linearRampToValueAtTime(.0001, t + len + .16);
        const a1 = ctx.createBiquadFilter(), a2 = ctx.createBiquadFilter(), h2 = G(.35); a1.type = 'lowpass'; a1.frequency.value = 620; a1.Q.value = 1.4; a2.type = 'bandpass'; a2.frequency.value = 1050; a2.Q.value = 3;
        for (const lech of [-.05, .05]) { const o = ctx.createOscillator(), h = G(.5); o.type = 'triangle'; uon(o.frequency, t, E, q => hz(e.m + lech + q), .16, .4); o.connect(h); h.connect(a1); h.connect(a2); o.start(t); o.stop(t + len + .2); }
        a1.connect(g); a2.connect(h2).connect(g); g.connect(ra); },
      loan: (e, t, ra) => { am(1180, 1120, t, .07, .13 * e.v, 'sine', ra, .001); am(2650, 2500, t, .035, .06 * e.v, 'sine', ra, .001); xi(t, .02, .05 * e.v, 2400, 1.5, 'bandpass', ra); },
      truc: (e, t, ra) => { // sáo trúc: luyến hơi, rung khi ngân
        const len = Math.max(.14, e.d * .97), g = G(0), v = .15 * e.v, E = { ...e, d: len }; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .05); g.gain.setValueAtTime(v * .92, t + Math.max(.06, len - .08)); g.gain.linearRampToValueAtTime(.0001, t + len + .08);
        for (const [k, a] of [[1, 1], [2, .24], [3, .08]]) { const o = ctx.createOscillator(), h = G(a); uon(o.frequency, t, E, q => hz(e.m + q) * k, .1, .28); o.connect(h).connect(g); o.start(t); o.stop(t + len + .1); }
        xi(t, Math.min(len, 1.2), .012 * e.v, hz(e.m) * 2, 3, 'bandpass', ra, hz(e.m) * 2, .04); g.connect(ra); },
      bass: (e, t, ra) => { const g = G(0); bao(g, t, .2 * e.v, e.d + .15, .02); for (const [k, a] of [[1, 1], [2, .25]]) { const o = ctx.createOscillator(), h = G(a); o.frequency.value = hz(e.m) * k; o.connect(h).connect(g); o.start(t); o.stop(t + e.d + .2); } g.connect(ra); },
      nen: (e, t, ra) => { const o = ctx.createOscillator(), g = G(0); o.type = 'sine'; o.frequency.value = hz(e.m); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.045 * e.v, t + e.d * .4); g.gain.linearRampToValueAtTime(.0001, t + e.d * 1.25); o.connect(g).connect(ra); o.start(t); o.stop(t + e.d * 1.3); }
    };

    /* nhạc: đặt trước từng quãng ngắn, chuyển bài thì nhỏ dần */
    let dang = null; const daSoan = {};
    const dat = (d, den) => { while (true) { const e = d.b.ev[d.i]; if (!e) { d.i = 0; d.goc += d.b.dai; if (d.goc > den) break; continue; } const t = d.goc + e.t; if (t > den) break; if (t > ctx.currentTime - .05) LUC[e.l](e, Math.max(t, ctx.currentTime), d.ra); d.i++; } };
    function nhac(ten) {
      if (dang?.ten === ten) return;
      if (dang) { const c = dang; clearInterval(c.hen); c.ra.gain.setTargetAtTime(0, ctx.currentTime, .5); setTimeout(() => c.ra.disconnect(), 4500); dang = null; }
      if (!ten) return;
      const b = daSoan[ten] ??= soanBai(BAI[ten]), ra = G(1); ra.connect(bNhac);
      const d = dang = { ten, b, ra, i: 0, goc: ctx.currentTime + (.25), hen: 0 };
      const chay = () => { if (d.goc + (b.ev[d.i]?.t ?? b.dai) < ctx.currentTime - .6) { const tre = ctx.currentTime + .1 - (d.goc + (b.ev[d.i]?.t ?? b.dai)); d.goc += tre; } dat(d, ctx.currentTime + 1.3); };
      chay(); d.hen = setInterval(chay, 250);
    }

    /* hiệu ứng: mỗi lần kêu lệch cao độ một chút để không lặp y hệt */
    const go = (t, f, v) => { am(f * 1.4, f, t, .07, v, 'sine', bKeu, .002); am(f * 2.7, f * 2.5, t, .03, v * .3, 'sine', bKeu, .001); };
    const giot = (t, f, v) => am(f, f * 2.1, t, .07, v, 'sine', bKeu, .004);
    const thoi = (t, ten, v = .4) => { const f = hz(midi(ten)); am(f * .985, f, t, .5, v * .5, 'sine', bKeu, .035); am(f * 2, f * 2, t, .3, v * .1, 'sine', bKeu, .03); };
    const chuong = (t, f, v, len = 1.1) => [[1, 1], [2.01, .4], [3.02, .18], [4.7, .08]].forEach(([k, a]) => am(f * k, f * k * .999, t, len / Math.sqrt(k), v * a, 'sine', bKeu, .003));
    const toe = (t, v) => { xi(t, .32, .5 * v, 900, .7, 'bandpass', bKeu, 420, .01); xi(t + .04, .45, .16 * v, 2600, .6, 'bandpass', bKeu, 1300, .05); for (let i = 0; i < 5; i++) giot(t + .13 + i * .055 + R() * .04, 420 + R() * 520, .07 * v); };
    const KEU = {
      bam: t => go(t, 520 * (.94 + R() * .12), .2),
      moHop: t => { go(t, 440, .16); go(t + .07, 590, .15); },
      dongHop: t => { go(t, 560, .14); go(t + .07, 420, .13); },
      doiDo: t => thoi(t, ['D5', 'E5', 'G5', 'A5'][R() * 4 | 0], .2),
      buocCo: t => { xi(t, .09, .22 * (.7 + R() * .5), 1300 + R() * 500, .8, 'bandpass', bKeu, 700, .012); },
      buocGo: t => { go(t, 170 + R() * 30, .17); xi(t, .04, .05, 700, 1); },
      raiCam: t => { xi(t, .22, .16, 3200, .8, 'bandpass', bKeu, 1800, .05); for (let i = 0; i < 22; i++) { const k = t + .16 + R() * .62; if (i % 2) giot(k, 700 + R() * 1100, .035 + R() * .03); else xi(k, .035, .1, 2200 + R() * 2200, 2); } },
      tatNuoc: t => toe(t, 1),
      quangChai: t => { xi(t, .38, .22, 500, 1, 'bandpass', bKeu, 1900, .2); toe(t + .4, .9); },
      keoLu: t => { for (let i = 0; i < 3; i++) xi(t + i * .17, .12, .12, 420 + i * 90, 3, 'bandpass', bKeu, 620, .05); toe(t + .52, .55); for (let i = 0; i < 6; i++) giot(t + .85 + i * .09 + R() * .03, 900 + R() * 500, .04); },
      tien: t => { [0, .06, .13].forEach((d, i) => chuong(t + d, [1175, 1480, 1760][i], .07, .5)); },
      goiCu: t => { chuong(t, 587, .15, 1.4); chuong(t + .32, 784, .13, 1.6); },
      canhBao: t => { [0, .26].forEach(d => { go(t + d, 330, .26); go(t + d + .11, 262, .24); }); },
      monHiem: t => { ['G4', 'C5', 'D5', 'E5', 'G5'].forEach((n, i) => thoi(t + i * .085, n, .36)); chuong(t + .46, 1568, .08, 1.8); chuong(t + .6, 2349, .04, 1.6); },
      xongViec: t => { ['D5', 'E5', 'G5'].forEach((n, i) => thoi(t + i * .14, n, .4)); thoi(t + .42, 'D4', .3); },
      trungVu: t => { ['G4', 'A4', 'C5', 'D5', 'E5', 'G5'].forEach((n, i) => thoi(t + i * .16, n, .3)); ['G3', 'D4', 'G4'].forEach(n => thoi(t + .96, n, .19)); chuong(t + .98, 1568, .07, 2); },
      thuaVu: t => { ['D5', 'A4', 'G4', 'u4'].forEach((n, i) => thoi(t + i * .3, n, .34)); thoi(t + 1.2, 'D3', .34); thoi(t + 1.2, 'A3', .24); },
      gaCucTac: t => { const p = .95 + R() * .15;[0, .13, .26].forEach((d, i) => am((i === 2 ? 620 : 480) * p, (i === 2 ? 820 : 400) * p, t + d, i === 2 ? .2 : .08, .09, 'triangle', bKeu, .015)); },
      coBay: t => { [0, .2].forEach(d => { am(430, 260, t + d, .16, .07, 'sawtooth', bKeu, .02); xi(t + d, .15, .09, 900, 2, 'bandpass', bKeu, 600, .02); }); for (let i = 0; i < 4; i++) xi(t + .4 + i * .14, .1, .09, 500, .8, 'bandpass', bKeu, 300, .04); },
      gaGay: t => { [[0, .14, 520, 640], [.18, .14, 640, 700], [.36, .2, 720, 860], [.6, .7, 860, 480]].forEach(([d, l, a, b]) => am(a, b, t + d, l, .06, 'triangle', bKeu, .03)); }
    };
    const keu = ten => KEU[ten]?.(ctx.currentTime + .01);

    /* âm nền lặp: bật, tắt êm */
    const nenDang = {};
    const mua = (ra, v, sang, giot) => {
      const s = ctx.createBufferSource(), a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter(), g = G(v), l = ctx.createOscillator(), lg = G(v * .25);
      s.buffer = on; s.loop = true; a.type = 'lowpass'; a.frequency.value = sang; b.type = 'highpass'; b.frequency.value = 260; l.frequency.value = .11; l.connect(lg).connect(g.gain); s.connect(a).connect(b).connect(g).connect(ra); s.start(); l.start();
      const h = setInterval(() => { for (let i = 0; i < giot; i++) if (R() < .7) { const f = 600 + R() * 900; am(f, f * 1.6, ctx.currentTime + R() * .3, .05, .008 + R() * .012, 'sine', ra, .004); } }, 300);
      return () => { clearInterval(h); s.stop(); l.stop(); };
    };
    const NEN = {
      mua: ra => mua(ra, .045, 1100, 3), // mưa nhỏ, lâm râm
      muaLon: ra => mua(ra, .1, 1900, 5), // chỉ dùng cho trời mưa lớn
      quat: ra => { const s = ctx.createBufferSource(), a = ctx.createBiquadFilter(), g = G(.13), l = ctx.createOscillator(), lg = G(.07); s.buffer = on; s.loop = true; a.type = 'bandpass'; a.frequency.value = 620; a.Q.value = .6; l.frequency.value = 3.2; l.connect(lg).connect(g.gain); s.connect(a).connect(g).connect(ra); s.start(); l.start(); return () => { s.stop(); l.stop(); }; },
      chim: ra => { const hot = () => { if (R() < .45) { const t = ctx.currentTime + R() * .4, f = 2300 + R() * 1300, n = 2 + (R() * 3 | 0); for (let i = 0; i < n; i++) am(f * (1 + R() * .12), f * (.82 + R() * .3), t + i * .13, .09, .022, 'sine', ra, .015); } }; hot(); const h = setInterval(hot, 900); return () => clearInterval(h); },
      de: ra => { const ke = () => { const t = ctx.currentTime + .05, f = 4100; for (let i = 0; i < 4; i++) am(f, f * 1.01, t + i * .055, .04, .016, 'sine', ra, .01); if (R() < .16) [0, .22].forEach(d => am(210, 165, t + .4 + d, .15, .07, 'triangle', ra, .03)); }; ke(); const h = setInterval(ke, 640); return () => clearInterval(h); }
    };
    function nenBat(ten, bat) {
      if (bat && !nenDang[ten]) { const g = G(0); g.connect(bNen); g.gain.setTargetAtTime(1, ctx.currentTime, .4); nenDang[ten] = { g, tat: NEN[ten](g) }; }
      else if (!bat && nenDang[ten]) { const x = nenDang[ten]; delete nenDang[ten]; x.g.gain.setTargetAtTime(0, ctx.currentTime, .3); setTimeout(() => { x.tat(); x.g.disconnect(); }, 1800); }
    }
    const muc = b => v => b.gain.setTargetAtTime(v, ctx.currentTime, .05);
    return { nhac, nen: nenBat, keu, mucNhac: muc(bNhac), mucKeu: muc(bKeu), mucNen: muc(bNen), BAI, KEU, dangNhac: () => dang?.ten, raCuoi: tong,
      _datHet: (ten, giay) => dat({ b: soanBai(BAI[ten]), ra: bNhac, i: 0, goc: .1 }, giay), dai: ten => soanBai(BAI[ten]).dai };
  };
})(typeof window !== 'undefined' ? window : globalThis);
