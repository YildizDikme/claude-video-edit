// Topic reel example ("The reel formula" in SHORTS.md): "Şirketler çalışan kodu neden değiştiriyor?"
// Cut from a 13-minute Turkish talk. Double hook: a giant title from frame 0 + the strongest question first in the audio
// (moved from 0:32 of the long video), then six companies told one by one with their own animation, a concept demo for
// viewers who never heard the term, the conclusion, a medium-shot face card in three windows and the channel end card.
// Media (face frames, audio) are not in the repo: run prep.py + facecard.py on your own long video.
// CHANNEL comes from the creator profile (~/.claude/video-edit/profile.md, channel_card); fill it in when you copy this.
const CHANNEL = { name: 'Name Surname', handle: '@handle', avatar: 'media/avatar.jpg', subs: 24.3, subsUnit: 'B abone', videos: 67, videosUnit: 'video', tagline: 'One line about the channel' };
// Kanca (dev başlık + yüz kartı + 6 logo) → 6 şirket tek tek (her biri kendi animasyonu) → "hiçbiri bozuk değildi" (yüz)
// → "yapay zekâ tipli dilleri sever" (yüz) → "tipli dil ne demek?" → form örneği → hata nerede yakalanır
// → hepsi Go / Rust → ajan ⇄ derleyici → kapanış (yüz) → YouTube kartı.
(async () => {
  const Z = window.Z;
  await Z.load();
  const { $, at, seg } = Z;
  const tl = Z.master;
  const K = Z.kit(tl);
  const { A, S, IN, prog, ease, counter, track, swap, logo, bg, fit, shake, faceCard, channelCard } = K;
  Z.COLOR_LOGOS = ['android', 'bun', 'c', 'cplusplus', 'go', 'javascript', 'typescript', 'ubuntu', 'zig'];
  bg();
  await document.fonts.ready;
  const T = Object.fromEntries(Object.entries(seg).map(([k, v]) => [k, v.o0]));
  const fx = Z.sfx;
  const END = Z.TL.speechEnd;

  // ---------- kelime zamanları ----------
  const tSirk = at('şirketler', 1, 'h'), tCal = at('çalışan', 1, 'h'), tKodl = at('kodlarını', 1, 'h'), tDeg = at('değiştiriyor', 1, 'h'), tNeden = at('neden', 1, 'h');
  const tSen = at('sen', 1, 'h');
  const tMs = T.a1, tDer1 = at('derleyicisini', 1, 'a1'), tGo1 = at('go', 1, 'a1'), tTas1 = at('taşıdı', 1, 'a1');
  const tGh = at('github', 1, 'a1'), tTs2 = at('typescript', 2, 'a1'), tRs1 = at('rust', 1, 'a1');
  const tOai = at('openai', 1, 'a1'), tNode = at('node', 1, 'a1'), tRs2 = at('rust', 2, 'a1'), tTas3 = at('taşıdı', 3, 'a1');
  const tGoog = at('google', 1, 'a1'), tAnd = at('android', 1, 'a1'), tC = at('c ve', 1, 'a1'), tRs3 = at('rust', 3, 'a1');
  const tUbu = at('ubuntu', 1, 'a1'), tKom = at('komut', 1, 'a1'), tRs4 = at('rust', 4, 'a1');
  const tBunS = at('ve', 1, 'a1', tRs4 + 0.5), tBun = at('bun', 1, 'a1'), t535 = at('535', 1, 'a1'), tSat = at('satır', 1, 'a1', t535);
  const t11 = at('11', 1, 'a1'), tGun = at('günde', 1, 'a1'), tDile = at('dile', 1, 'a1');
  const tBunl = at('bunların', 1, 'a1'), tBoz = at('bozuk', 1, 'a1'), tHep = at('hepsi', 1, 'a1'), tHer = at('her', 1, 'a1', tHep);
  const tYz = at('yapay', 1, 'b1'), tTip1 = at('tipli', 1, 'b1');
  const tSay1 = at('sayı', 1, 'b3'), tTxt1 = at('text', 1, 'b3'), tBunlari = at('bunları', 1, 'b3'), tTip = at('tip', 1, 'b3');
  const tSiz = at('siz', 1, 'b3'), tTxt2 = at('text', 2, 'b3'), tHata1 = at('hata', 1, 'b3');
  const tYani = at('yani', 1, 'b3'), tKod = at('kod', 1, 'b3'), tCalm = at('çalışmadan', 1, 'b3'), tHata2 = at('hata', 2, 'b3');
  const tGo2 = at('go', 1, 'c1'), tRs5 = at('rust', 1, 'c1'), tDerl = at('derlenen', 1, 'c1'), tTipl = at('tipleri', 1, 'c1');
  const tAj1 = at('ajan', 1, 'c2'), tDy = at('derleyici', 1, 'c2'), tYan = at('yanlış', 1, 'c2'), tAj2 = at('ajan', 2, 'c2'), tDuz = at('düzeltiyor', 1, 'c2');
  const tYani2 = at('yani', 1, 'c2'), tTip3 = at('tipli', 1, 'c2');


  // ---------- sahne pencereleri ----------
  // push: alttan gelir / yukarı çıkar · whip: sağdan gelir / sola çıkar (yatay, şirketten şirkete)
  const PUSH = 420, D = 1150;
  const win = (el, tIn, tOut, kin = 'push', kout = 'push', opt = {}) => {
    const mv = []; const first = tIn <= 0.001;
    const from = first ? { x: 0, y: 0, o: 1 } : kin === 'whip' ? { x: D, y: 0, o: 1 } : { x: 0, y: PUSH, o: 0 };
    if (!first) {
      if (kin === 'whip') { mv.push([tIn - 0.2, 0.44, { x: 0 }, 'power3.inOut']); if (opt.sfx !== false) fx(tIn + 0.02, 'whip'); }
      else { mv.push([tIn - 0.06, 0.5, { y: 0, o: 1 }, 'power3.out']); if (opt.sfx !== false) fx(tIn - 0.02, 'swoosh'); }
    }
    if (tOut != null) {
      if (kout === 'whip') mv.push([tOut - 0.22, 0.44, { x: -D }, 'power3.inOut']);
      else mv.push([tOut - 0.3, 0.34, { y: -PUSH, o: 0 }, 'power3.in']);
    }
    return track(el, from, mv, { blur: kin === 'whip' || kout === 'whip' ? 0.0062 : 0.0075 });
  };

  // ---------- face card: medium shot that follows the face (tools/facecard.py → track.json) ----------
  const TR = await (await fetch('track.json', { cache: 'no-store' })).json();
  $('#fTag').textContent = CHANNEL.name;
  faceCard({ el: '#fcW', img: '#fimg', layer: 'face', segs: ['h', 'a1', 'b1', 'c2'], track: TR, x0: 380, scale: 1124 / 1800, cardW: 960, imgW: 1124,
    wins: [[0, tMs], [tBunl, T.b2], [tYani2, null]] });

  // ---------- logo seti ----------
  const CO = ['microsoft', 'githubcopilot', 'openai', 'android', 'ubuntu', 'bun'];
  const CO_N = ['Microsoft', 'GitHub', 'OpenAI', 'Google', 'Ubuntu', 'Bun'];

  // ================= KANCA =================
  const hT = $('#hT');
  const hookA = '<span class="ln"><span class="w" id="hw0">Çalışan</span> <span class="w" id="hw1">kodu</span></span><span class="ln"><span class="w" id="hw2">neden</span></span><span class="ln acc"><span class="w" id="hw3">değiştiriyorlar?</span></span>';
  const hookB = '<span class="ln">Sen de</span><span class="ln">aynısını</span><span class="ln acc">yapmalı mısın?</span>';
  swap(hT, [[0, fit('hookT', hookA, 972, 124)], [tSen - 0.06, fit('hookT', hookB, 972, 124)]], 30);
  win('#sHook', 0, tMs);
  // ilk kare: başlık hafif büyükten oturur (ilk karede okunur)
  A('#hT', 0, 0.35, { scale: 1.08, transformOrigin: '0% 0%' }, { scale: 1 }, 'power3.out');
  fx(0.02, 'slam', -2); shake(0.03, 10);
  // söylenen kelime parlıyor
  [[tNeden, '#hw2'], [tCal, '#hw0'], [tKodl, '#hw1'], [tDeg, '#hw3']].forEach(([t0, q]) => {
    A(q, t0 - 0.03, 0.32, { scale: 1.12, transformOrigin: '0% 70%' }, { scale: 1 }, 'back.out(2.5)');
  });
  fx(tSen - 0.05, 'glitch', -1); shake(tSen - 0.04, 12);
  A('#hT', tSen - 0.06, 0.4, { scale: 1.1, transformOrigin: '0% 0%' }, { scale: 1 }, 'back.out(2)');

  // hook logoları: kartın üst kenarına biner, sonra şeride uçar
  const tiles = $('#tiles');
  tiles.innerHTML = CO.map((n, i) => `<div class="tl6" id="tt${i}">${logo(n, 58)}<div class="ck">✓</div></div>`).join('');
  const TW = (960 - 5 * 16) / 6;
  CO.forEach((n, i) => {
    const e = Z.el('div', 'tl6', logo(n, 58), $('#badges'));
    e.style.cssText = `position:absolute;flex:none;width:${TW}px;left:${60 + i * (TW + 16)}px;top:0px`;
    const t0 = tSirk + i * 0.09;
    track(e, { y: 1325, o: 0, s: 0.4 }, [[t0, 0.4, { o: 1, s: 1 }, 'back.out(2.2)'], [tMs - 0.25, 0.45, { y: 200 }, 'power3.inOut'], [tMs + 0.2, 0.01, { o: 0 }, 'none']]);
    if (i % 2 === 0) fx(t0 + 0.05, 'pop', -3);
  });

  // ================= ŞİRKET ŞERİDİ =================
  const STRIP_OUT = T.b1;
  track('#strip', { y: 0, o: 0 }, [[tMs + 0.18, 0.02, { o: 1 }, 'none'], [STRIP_OUT - 0.3, 0.34, { y: -PUSH, o: 0 }, 'power3.in']]);
  const coT = [tMs, tGh, tOai, tGoog, tUbu, tBunS];
  Z.hooks.push((t) => {
    let k = -1; coT.forEach((c, i) => { if (t >= c - 0.1) k = i; });
    const all = t >= tBunl - 0.1;
    CO.forEach((_, i) => $('#tt' + i).classList.toggle('on', !all && i === k));
    $('#snN').textContent = String(Math.max(1, Math.min(6, k + 1)));
  });
  CO.forEach((_, i) => { const q = `#tt${i} .ck`; S(q, 0, { opacity: 0 }); A(q, tHep + i * 0.12, 0.35, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1 }, 'back.out(2.6)'); });
  fx(tHep + 0.05, 'win', -2);

  // geçiş yardımcıları
  const mig = (i, a, an, b, bn, tStrike) => {
    $(`#m${i}a`).innerHTML = `${logo(a, 62)}<span>${an}</span>`;
    $(`#m${i}b`).innerHTML = `${logo(b, 62)}<span>${bn}</span>`;
    S(`#m${i}b`, 0, { opacity: 0 });
    A(`#m${i}a`, tStrike - 0.05, 0.3, { '--x': 0 }, { '--x': 1 }, 'power2.out');
    A(`#m${i}b`, tStrike, 0.45, { opacity: 0, scale: 0.6, x: -60 }, { opacity: 1, scale: 1, x: 0 }, 'back.out(2)');
    fx(tStrike - 0.03, 'accent', -2); fx(tStrike + 0.08, 'pop', -1);
  };
  const head = (i, t0) => {
    A(`#s${i} .coL`, t0 + 0.05, 0.5, { scale: 0.4, rotate: -25 }, { scale: 1, rotate: 0 }, 'back.out(2.2)');
    A(`#s${i} .coN`, t0 + 0.12, 0.45, { opacity: 0, x: 40 }, { opacity: 1, x: 0 }, 'power3.out');
    A(`#s${i} .coS`, t0 + 0.22, 0.45, { opacity: 0, x: 40 }, { opacity: 1, x: 0 }, 'power3.out');
    A(`#m${i}`, t0 + 0.1, 0.5, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power3.out');
  };

  // ================= S1 · Microsoft =================
  $('#l1').innerHTML = logo('microsoft', 92);
  win('#s1', tMs, tGh, 'push', 'whip', { sfx: false });
  head(1, tMs);
  mig(1, 'typescript', 'TypeScript', 'go', 'Go', tGo1);
  S('#race', 0, { opacity: 0 });
  A('#race', tDer1 - 0.1, 0.5, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power3.out');
  A('#rb0', tDer1 + 0.2, 1.6, { width: '0%' }, { width: '9%' }, 'power1.inOut');
  A('#rb1', tGo1 + 0.05, 0.9, { width: '0%' }, { width: '92%' }, 'power3.out');
  counter($('#rv1'), tGo1 + 0.05, tGo1 + 0.95, 1, 10);
  counter($('#b10'), tGo1 + 0.05, tGo1 + 0.95, 1, 10);
  S('.big10', 0, { opacity: 0 });
  A('.big10', tGo1 + 0.05, 0.45, { opacity: 0, scale: 0.7, transformOrigin: '0% 50%' }, { opacity: 1, scale: 1 }, 'back.out(2)');
  fx(tGo1 + 0.1, 'zoom', -3); fx(tGo1 + 0.95, 'hit', -2); shake(tGo1 + 0.95, 7);
  IN('#src1', tTas1, 0.4, 10);

  // ================= S2 · GitHub Copilot =================
  $('#l2').innerHTML = logo('githubcopilot', 92);
  win('#s2', tGh, tOai, 'whip', 'whip');
  head(2, tGh - 0.15);
  mig(2, 'typescript', 'TypeScript', 'rust', 'Rust', tRs1);
  const TS = ['function compile(src: string): Out {', '  const ast = parse(src);', '  check(ast);', '  return emit(ast);', '}'];
  const RS = ['fn compile(src: &str) -> Out {', '    let ast = parse(src);', '    check(&ast);', '    emit(&ast)', '}'];
  const GLY = '{}<>/*#$%&=+;:[]01xyz';
  const cd2 = $('#cd2');
  const sA = tRs1 - 0.15, sB = tRs1 + 0.65;
  Z.hooks.push((t) => {
    const p = prog(t, sA, sB);
    let html;
    if (p <= 0) html = TS.map((l, i) => (t >= tGh + 0.25 + i * 0.12 ? l : '')).join('\n');
    else if (p >= 1) html = RS.join('\n');
    else {
      html = RS.map((l, li) => {
        const f = TS[li], n = Math.max(f.length, l.length);
        let o = '';
        for (let i = 0; i < n; i++) {
          const sw = (i / n) * 0.7 + ((li * 7 + i * 13) % 10) / 33;
          if (p > sw + 0.12) o += l[i] ?? '';
          else if (p > sw) o += `<span class="gl">${GLY[(i * 7 + li + Math.floor(t * 40)) % GLY.length]}</span>`;
          else o += f[i] ?? '';
        }
        return o;
      }).join('\n');
    }
    if (cd2.innerHTML !== html) cd2.innerHTML = html;
    $('#fn2').textContent = t >= tRs1 + 0.2 ? 'compile.rs' : 'compile.ts';
  });
  A('#ed2', tGh + 0.05, 0.5, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power3.out');
  fx(sA + 0.02, 'glitch', -3);

  // ================= S3 · OpenAI Codex =================
  $('#l3').innerHTML = logo('openai', 92);
  win('#s3', tOai, tGoog, 'whip', 'whip');
  head(3, tOai - 0.15);
  mig(3, 'typescript', 'TypeScript', 'rust', 'Rust', tRs2);
  A('#tm3', tOai + 0.05, 0.5, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power3.out');
  const t3a = $('#t3aT'); const t3aS = t3a.textContent;
  Z.hooks.push((t) => { const n = Math.round(t3aS.length * prog(t, tOai + 0.35, tOai + 1.15)); const s = t3aS.slice(0, n); if (t3a.textContent !== s) t3a.textContent = s;
    $('#t3a').classList.toggle('old', t >= tRs2 - 0.05); $('#t3b').classList.toggle('old', t >= tRs2 - 0.05); });
  fx(tOai + 0.35, 'type', -2, 0.8);
  S(['#t3b', '#t3c', '#t3d'], 0, { opacity: 0 });
  A('#t3b', tNode - 0.05, 0.4, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, 'back.out(2)'); fx(tNode, 'click');
  A('#t3c', tRs2 + 0.1, 0.3, { opacity: 0 }, { opacity: 1 }, 'none');
  A('#t3d', tTas3, 0.45, { opacity: 0, scale: 0.8, transformOrigin: '0% 50%' }, { opacity: 1, scale: 1 }, 'back.out(2)'); fx(tTas3 + 0.05, 'confirm', -2);

  // ================= S4 · Google Android =================
  $('#l4').innerHTML = logo('android', 92);
  win('#s4', tGoog, tUbu, 'whip', 'whip');
  head(4, tGoog - 0.15);
  mig(4, 'cplusplus', 'C / C++', 'rust', 'Rust', tRs3);
  A('#ch4', tGoog + 0.1, 0.5, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power3.out');
  A('#cw4', tAnd, tRs3 - tAnd, { width: 120 }, { width: 960 }, 'power1.inOut'); fx(tAnd + 0.05, 'slide', -3);
  A('#hl4', tRs3 + 0.1, 0.4, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1 }, 'back.out(1.6)');
  A('#hlT4', tRs3 + 0.3, 0.4, { opacity: 0, y: -20 }, { opacity: 1, y: 0 }, 'back.out(2)'); fx(tRs3 + 0.15, 'hit', -2);
  IN('#src4', tAnd + 0.4, 0.4, 10);

  // ================= S5 · Ubuntu =================
  $('#l5').innerHTML = logo('ubuntu', 92);
  win('#s5', tUbu, tBunS, 'whip', 'whip');
  head(5, tUbu - 0.15);
  mig(5, 'c', 'GNU (C)', 'rust', 'Rust', tRs4);
  A('#tm5', tUbu + 0.05, 0.5, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power3.out');
  const CMD = [['ls', 'dosyaları listeler'], ['cp', 'kopyalar'], ['mv', 'taşır'], ['cat', 'içeriği gösterir'], ['sort', 'sıralar']];
  $('#cmds').innerHTML = CMD.map(([c, d], i) => `<div class="cm" id="cm${i}"><span class="pr">$</span><span class="c">${c}</span><span class="d">${d}</span><span class="rt" id="rt${i}">Rust</span></div>`).join('');
  CMD.forEach((_, i) => {
    A(`#cm${i}`, tKom - 0.3 + i * 0.16, 0.3, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, 'power3.out');
    A(`#rt${i}`, tRs4 + i * 0.1, 0.35, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1 }, 'back.out(2.6)');
    if (i % 2 === 0) fx(tRs4 + i * 0.1 + 0.03, 'softpop', -3);
  });
  S(CMD.map((_, i) => `#cm${i}`), 0, { opacity: 0 });
  S(CMD.map((_, i) => `#rt${i}`), 0, { opacity: 0 });
  fx(tKom - 0.3, 'type', -3, 0.8);

  // ================= S6 · Bun =================
  $('#l6').innerHTML = logo('bun', 92);
  win('#s6', tBunS, tBunl, 'whip', 'push');
  head(6, tBunS - 0.15);
  mig(6, 'zig', 'Zig', 'rust', 'Rust', tDile);
  const rain = $('#rain');
  const RL = ['pub fn parse(src: &str) -> Result<Ast, Error> {', '    let mut tokens = lex(src)?;', 'impl Transpiler for Bundler {', '    fn visit(&mut self, node: &Node) {', '        match node.kind {', 'const std = @import("std");', 'fn resolve(path: []const u8) !Module {', '    self.cache.insert(key, value);', '}', '#[inline] fn hash(b: &[u8]) -> u64 {'];
  rain.textContent = Array.from({ length: 140 }, (_, i) => RL[(i * 7) % RL.length]).join('\n');
  Z.hooks.push((t) => { const sp = 120 + 900 * Math.max(0, Math.min(1, prog(t, t535 - 0.2, tSat + 0.3))); rain.style.transform = `translateY(${(-((t - tBunS) * sp) % 1500).toFixed(1)}px)`; });
  const fmt = (v) => Math.round(v).toLocaleString('tr-TR');
  counter($('#n535'), t535 - 0.15, tSat + 0.25, 0, 535000, fmt, 'power3.out');
  S(['#bigN', '.bigL'], 0, { opacity: 0 });
  A('#bigN', t535 - 0.2, 0.4, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, 'back.out(1.8)');
  A('#bigN', tSat + 0.25, 0.3, { scale: 1.12 }, { scale: 1 }, 'back.out(3)');
  IN('.bigL', tSat, 0.4, 16);
  fx(t535 - 0.15, 'riser', -4); fx(tSat + 0.27, 'boom', -3); shake(tSat + 0.27, 16);
  S(['#cal', '#calL'], 0, { opacity: 0 });
  A('#cal', t11 - 0.15, 0.45, { opacity: 0, rotate: -12, y: 40 }, { opacity: 1, rotate: 0, y: 0 }, 'back.out(1.8)');
  A('#calL', t11, 0.45, { opacity: 0, x: 40 }, { opacity: 1, x: 0 }, 'power3.out');
  counter($('#calN'), t11 - 0.05, tGun + 0.4, 1, 11, (v) => Math.round(v), 'power1.inOut');
  fx(t11, 'type', -4, tGun + 0.4 - t11);
  S('#m6', 0, { opacity: 0 });
  A('#m6', tDile - 0.35, 0.4, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power3.out');

  // ================= S7 / S8 / S13 · yüz + başlık =================
  {
    const mv = [[tBunl - 0.06, 0.5, { y: 0, o: 1 }, 'power3.out'], [T.b2 - 0.3, 0.34, { y: -PUSH, o: 0 }, 'power3.in'],
      [tYani2 - 0.06, 0.5, { y: 0, o: 1 }, 'power3.out']];
    track('#s7', { y: PUSH, o: 0 }, mv);
    fx(tYani2 - 0.02, 'swoosh');
  }
  const f7 = (h) => fit('t7', h, 960, 92);
  swap('#t7', [
    [tBunl, f7('<span>Hiçbiri</span><span class="acc">bozuk değildi.</span>')],
    [tHep - 0.05, f7('<span class="ok">Hepsi çalışıyordu.</span><span>Her gün kullanılıyordu.</span>')],
    [tYz - 0.05, f7('<span>Yapay zekâ</span><span class="acc">tipli dilleri sever.</span>')],
    [tYani2 - 0.05, f7('<span>Yapay zekâ çağında</span><span class="acc">tipli diller öne çıkıyor.</span>')],
  ]);
  fx(tBoz, 'hit', -3); shake(tBoz + 0.02, 6);
  // dil rozetleri: kartın üst kenarına biner
  const LANG = [['typescript', 'TypeScript', 60], ['go', 'Go', 420], ['rust', 'Rust', 690]];
  const badgeSet = (t0, t1) => LANG.forEach(([n, nm, x], i) => {
    const e = Z.el('div', 'bdg', `${logo(n, 54)}<span>${nm}</span>`, $('#badges'));
    e.style.left = x + 'px'; e.style.top = '1350px';
    const mv = [[t0 + i * 0.12, 0.45, { y: 0, o: 1, s: 1 }, 'back.out(2.2)']];
    if (t1 != null) mv.push([t1 - 0.3, 0.3, { y: -40, o: 0, s: 1 }, 'power2.in']);
    track(e, { y: 60, o: 0, s: 0.5 }, mv);
  });
  badgeSet(tTip1 - 0.05, T.b2); fx(tTip1, 'sparkle', -3);
  badgeSet(tTip3 - 0.05, null); fx(tTip3, 'sparkle', -3);

  // ================= S9 · tipli dil ne demek? =================
  win('#s9', T.b2, T.b3);
  A('#q9', T.b2 + 0.02, 0.4, { scale: 1.35, opacity: 0 }, { scale: 1, opacity: 1 }, 'power4.out');
  A('#qM', T.b2, 1.4, { rotate: -30, scale: 0.6 }, { rotate: 12, scale: 1.1 }, 'power2.out');
  fx(T.b2 + 0.1, 'impact', -3); shake(T.b2 + 0.32, 10);

  // ================= S10 · form örneği =================
  win('#s10', T.b3, tYani, 'push', 'whip');
  S(['#f1', '#f2', '#tc', '#tcE', '#tcL3'], 0, { opacity: 0 });
  A('#form', T.b3, 0.5, { scale: 0.94 }, { scale: 1 }, 'power3.out');
  A('#f1', tSay1 - 0.15, 0.45, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 'back.out(1.6)'); fx(tSay1 - 0.1, 'pop', -2);
  A('#f2', tTxt1 - 0.15, 0.45, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 'back.out(1.6)'); fx(tTxt1 - 0.1, 'pop', -2);
  A('.fb', tTip - 0.05, 0.4, { scale: 1.25 }, { scale: 1 }, 'back.out(3)'); fx(tTip, 'click', -2);
  A('#tc', tBunlari - 0.1, 0.5, { opacity: 0, y: 50 }, { opacity: 1, y: 0 }, 'power3.out');
  const tyA = tSiz + 0.35, tyB = tTxt2 + 0.45, fi1T = $('#fi1T');
  Z.hooks.push((t) => {
    const s = 'yirmi'.slice(0, Math.round(5 * prog(t, tyA, tyB))); if (fi1T.textContent !== s) fi1T.textContent = s;
    $('#car1').style.opacity = t >= tSiz && t < tHata1 && Math.floor(t * 3) % 2 === 0 ? 1 : 0;
    const bad = t >= tHata1 - 0.05;
    $('#fi1').classList.toggle('bad', bad); $('#tcV').classList.toggle('err', bad);
  });
  fx(tyA, 'type', -3, tyB - tyA);
  A('#tcL3', tTxt2, 0.3, { opacity: 0 }, { opacity: 1 }, 'none');
  A('#fi1', tHata1 - 0.05, 0.5, { x: 0 }, { keyframes: { x: [0, -18, 16, -12, 8, -4, 0] } }, 'none');
  S('#ferr', 0, { opacity: 0 });
  A('#ferr', tHata1, 0.4, { opacity: 0, y: -10, scale: 0.8 }, { opacity: 1, y: 0, scale: 1 }, 'back.out(2.4)');
  A('#tcE', tHata1 + 0.12, 0.4, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, 'back.out(1.6)');
  fx(tHata1, 'glitch', -2); shake(tHata1 + 0.02, 9);

  // ================= S10b · hata nerede yakalanır =================
  win('#s10b', tYani, T.c1, 'whip', 'push');
  S(['#ln1', '#ln2', '.t10b span'], 0, { opacity: 0 });
  A('.t10b span:nth-child(1)', tKod - 0.1, 0.4, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 'power3.out');
  A('.t10b span:nth-child(2)', tHata2 - 0.2, 0.4, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 'back.out(1.8)');
  A('#ln1', tYani + 0.15, 0.45, { opacity: 0, x: 60 }, { opacity: 1, x: 0 }, 'power3.out');
  A('#ln2', tYani + 0.35, 0.45, { opacity: 0, x: 60 }, { opacity: 1, x: 0 }, 'power3.out');
  const cx = (i) => 40 + 104.75 + i * 223.5 - 17;
  const stop1 = tCalm + 0.15, boom2 = tHata2;
  Z.hooks.push((t) => {
    const b1 = $('#ball1'), b2 = $('#ball2');
    const p1 = ease('power2.inOut')(prog(t, tKod - 0.3, stop1)), p2 = ease('power1.in')(prog(t, tKod - 0.3, boom2));
    b1.style.transform = `translateX(${(cx(0) + (cx(1) - cx(0)) * p1).toFixed(1)}px) scale(${t >= stop1 ? 1.25 : 1})`;
    b2.style.transform = `translateX(${(cx(0) + (cx(3) - cx(0)) * p2).toFixed(1)}px) scale(${t >= boom2 ? 0 : 1})`;
    $('#ls1d').classList.toggle('stop', t >= stop1); $('#ls2u').classList.toggle('boom', t >= boom2);
  });
  A('#lr1', stop1, 0.4, { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 'back.out(1.8)'); fx(stop1, 'confirm', -2);
  A('#lr2', boom2, 0.4, { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 'back.out(1.8)'); fx(boom2, 'boom', -4); shake(boom2 + 0.02, 14);
  A('#ls2u', boom2, 0.45, { scale: 1.2 }, { scale: 1 }, 'back.out(3)');

  // ================= S11 · Go / Rust =================
  win('#s11', T.c1, T.c2);
  $('#lgGo').innerHTML = logo('go', 160); $('#lgRs').innerHTML = logo('rust', 140);
  S(['#gGo', '#gRs', '#g0', '#g1'], 0, { opacity: 0 });
  A('#gGo', tGo2 - 0.1, 0.45, { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1 }, 'power4.out'); fx(tGo2 - 0.05, 'impact', -4); shake(tGo2 + 0.15, 10);
  A('#gRs', tRs5 - 0.1, 0.45, { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1 }, 'power4.out'); fx(tRs5 - 0.05, 'impact', -4); shake(tRs5 + 0.15, 10);
  const fly = $('#fly');
  CO.forEach((n, i) => {
    const e = Z.el('div', 'fl6', logo(n, 60), fly);
    const x0 = 60 + i * 170, y0 = 390, toGo = i === 0;
    const tx = (toGo ? 292 : 787) - 55, ty = 640 - 55, tf = (toGo ? tGo2 + 0.2 : tRs5 + 0.2 + (i - 1) * 0.11);
    track(e, { x: x0, y: y0, o: 0, s: 0.5 }, [[T.c1 + 0.1 + i * 0.07, 0.35, { o: 1, s: 1 }, 'back.out(2)'], [tf, 0.45, { x: tx, y: ty, s: 0.25 }, 'power3.in'], [tf + 0.45, 0.05, { o: 0 }, 'none']]);
    fx(tf + 0.45, 'softpop', -4);
  });
  swap('#gcGo', [[0, '0 şirket'], [tGo2 + 0.65, '<span lang="en">Microsoft</span>']], 10);
  Z.hooks.push((t) => { let n = 0; for (let i = 1; i < 6; i++) if (t >= tRs5 + 0.65 + (i - 1) * 0.11) n++; const s = `${n} şirket`; if ($('#gcRs').textContent !== s) $('#gcRs').textContent = s; });
  A('#g0', tDerl - 0.05, 0.4, { opacity: 0, x: -40 }, { opacity: 1, x: 0 }, 'back.out(1.8)'); fx(tDerl, 'pop', -2);
  A('#g1', tTipl - 0.05, 0.4, { opacity: 0, x: -40 }, { opacity: 1, x: 0 }, 'back.out(1.8)'); fx(tTipl, 'pop', -2);

  // ================= S12 · ajan ⇄ derleyici =================
  win('#s12', T.c2, tYani2);
  $('#lgC').innerHTML = logo('rust', 80);
  const lines = [...document.querySelectorAll('#code .ln')];
  lines.forEach((l, i) => A(l, tAj1 + 0.1 + i * 0.16, 0.2, { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, 'power2.out'));
  S(lines, 0, { opacity: 0 });
  fx(tAj1 + 0.1, 'type', -3, 0.85);
  S(['#mBad', '#mOk', '#nA', '#nC'], 0, { opacity: 0 });
  IN('#nA', tAj1 - 0.05, 0.4, 20); IN('#nC', tAj1 + 0.15, 0.4, 20);
  swap('#try', [[T.c2 + 0.2, 'Deneme 1'], [tDy, 'Deneme 1 ✕'], [tDuz - 0.05, 'Deneme 2 ✓']], 10);
  Z.hooks.push((t) => {
    $('#try').className = 'try mono' + (t >= tDuz - 0.05 ? ' ok' : t >= tDy ? ' bad' : '');
    const bad = t >= tDy - 0.05 && t < tDuz - 0.05;
    $('#l3a').classList.toggle('err', bad);
    const fixed = t >= tDuz - 0.05;
    const h = fixed ? 'items.len() <span class="kw">as u32</span>' : 'items.len()';
    if ($('#l3a').innerHTML !== h) $('#l3a').innerHTML = h;
    $('#nC').style.boxShadow = bad ? 'inset 0 0 0 4px #ff5a52' : '';
    $('#nA').style.boxShadow = fixed && t < tDuz + 1.4 ? 'inset 0 0 0 4px var(--ok)' : '';
    const legs = [['#la', tAj1 + 0.4, tDy - 0.1], ['#lb', tDy + 0.2, tAj2], ['#la', tDuz - 0.5, tDuz]];
    const d = $('#d1'); d.style.opacity = 0;
    for (const [pth, a, b] of legs) {
      if (t >= a && t <= b) {
        const P = $(pth), L = P.getTotalLength(), pt = P.getPointAtLength(L * ease('power1.inOut')(prog(t, a, b)));
        d.style.opacity = 1; d.style.transform = `translate(${pt.x - 13}px, ${pt.y - 13}px)`;
        d.style.background = pth === '#lb' ? '#ff5a52' : 'var(--acc)';
      }
    }
  });
  A('#l3', tYan - 0.05, 0.4, { x: 0 }, { keyframes: { x: [0, -12, 10, -6, 0] } }, 'none');
  A('#mBad', tDy - 0.05, 0.4, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, 'back.out(1.6)'); fx(tDy, 'click');
  A('#mBad', tDuz - 0.1, 0.2, { opacity: 1 }, { opacity: 0 }, 'none');
  A('#mOk', tDuz - 0.05, 0.4, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, 'back.out(1.6)'); fx(tDuz + 0.05, 'confirm', -1);

  // ================= kapanış =================
  channelCard({ t: END, kicker: 'Tam video <span class="acc">·</span> 13 dk', title: ['Devamı', '<span class="acc">YouTube</span>', 'kanalımda.'],
    channel: CHANNEL, subscribe: ['Abone ol', '🔔 Abone olundu'], chips: ['Go', 'Rust', 'TypeScript', 'Yapay zekâ + tipli diller'], link: 'Link açıklamada ↓' });

  // ---------- altyazı ----------
  const cap = $('#cap');
  Z.captions({ el: cap, hot: ['microsoft', 'github', 'copilot', 'openai', 'codex', 'google', 'android', 'ubuntu', 'bun', 'rust', 'go', 'typescript', '535', '11', 'yapay', 'tipli', 'derleyici', 'ajan', 'bozuk', 'hata', 'sayı', 'text', 'node'] });
  cap.classList.add('pill'); cap.style.top = '1500px';

  tl.set({}, {}, Z.end);
  Z.start();
})();
