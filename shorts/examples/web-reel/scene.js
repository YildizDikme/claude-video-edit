// R1 · "Bu site nasıl yapıldı?" — the hook reel of the Gilded Bough video.
// Story (her own words, 4 long pieces): the site tells a story as you scroll → Claude's 4 skills made it, and a developer
// who ships these for clients is telling you (179K-view YouTube video) → the secret: you need a video →
// the prompt: scroll drives the video, each scene brings its text → "kesintisiz bir akış" (echoes the first line).
// PROFILE comes from the creator profile (~/.claude/video-edit/profile.md); fill it in when you copy this example.
const PROFILE = { name: 'Name Surname', handle: '@handle' };
(async () => {
  const Z = window.Z;
  await Z.load();
  const { at, seg, el } = Z;
  const K = Z.kit(Z.master);
  const { prog, ease, A, S } = K;
  K.bg({ dot: 0.085, speed: 7 });
  const G = Z.webpanel(K, {
    kicker: '<i></i><span lang="en">The Gilded Bough · localhost:4500</span>',
    haloNo: '∞', haloLabel: 'scroll', faceIntro: 0.3,
  });
  const R = (id, src) => seg[id].o0 + (src - seg[id].a);   // source second → reel second
  const FPS = Z.FPS;

  // ---------- panel: one 16:9 layer from the 4K screen recording, b-roll by view ----------
  const full = G.addLayer('full', ['a', 'b', 'c1', 'c2']);
  G.addFace(['a', 'b', 'c1', 'c2']);
  await G.loadFaceMask();
  const strip = el('div', 'strip', '', G.panel);
  G.layers.strip = strip;
  const V = [
    [0, { top: 'full', src: 27.82, face: true }],                         // hook: the cleanest, most striking 5.4 s of the site
    [R('a', 5.42), { top: 'full', face: true, halo: 'BR' }],             // "scroll yaptıkça sahneler değişiyor": the real montage
    [R('b', 23.93), { top: 'full', face: false }],                       // her own "4 skill" diagram (no camera in the source)
    [R('b', 27.76), { top: 'full', src: 13.0, face: false, halo: 'BR' }], // "ekranda gördüğünüz gibi": more of the site
    [R('b', 33.42), { top: 'full', src: 182.6, face: true, halo: 'BR' }], // scrolling into the blue scene while she talks
    [R('b', 33.42) + 6.6, { top: 'full', src: 201.8, face: true, halo: 'BR' }], // (cut before the site rests on one scene)
    [R('c1', 533.862), { top: 'full', src: 206.8, face: true, halo: 'BR' }],
    [at('video', 1, 'c1') - 0.12, { top: 'strip', face: true }],         // the secret: one video, scroll is the playhead
    [R('c2', 628.05), { top: 'full', src: 211.3, face: true, halo: 'BR' }], // "kesintisiz bir akış": the pear bursts
  ];
  G.views(V);
  const viewAt = (t) => { let i = 0; for (let k = 0; k < V.length; k++) if (t >= V[k][0]) i = k; return i; };
  Z.remap.full = (t, f) => {
    const [t0, v] = V[viewAt(t)];
    return v.src != null ? Math.round((v.src + (t - t0)) * FPS) : f;
  };

  // face: a short blur dip hides each jump cut on her camera (never a zoom)
  const faceImg = G.face.querySelector('img');
  const joins = [seg.c1.o0, seg.c2.o0];
  Z.hooks.push((t) => {
    let k = 0;
    for (const j of joins) k = Math.max(k, 1 - Math.min(1, Math.abs(t - j) / 0.16));
    faceImg.style.filter = k > 0.01 ? `blur(${(k * 7).toFixed(1)}px) brightness(${(1 - k * 0.25).toFixed(2)})` : 'none';
  });
  joins.forEach((j) => Z.sfx(j - 0.02, 'swoosh', -4));

  // ---------- title ----------
  G.titles([[0, 'Bu site <em>nasıl</em> yapıldı?'], [R('c1', 533.862) + 0.1, 'İşin sırrı: bir <em>video</em>']]);
  // the long video's real view count, when she says she is a developer
  G.ytChip(at('Ben', 1, 'b') - 0.1, seg.b.o1 - 0.1, 179056, { label: 'YouTube · bu videonun tamamı' });

  // ---------- film strip ----------
  const shots = [
    ['s28.2', 'Every age raises something it cannot explain.'],
    ['s29.4', 'Myth is how memory learned to dance.'],
    ['s30.3', 'The past hangs within reach.'],
    ['s31.6', 'What we hold, we begin to understand.'],
    ['s32.45', 'And the finding was a festival.'],
  ];
  const STEP = 410, X0 = 540 - 190;   // frame 0 centred on the playhead
  strip.innerHTML = `<div class="hd"><span><b lang="en">film.mp4</b> · tek video</span><span>scroll = oynatma</span></div>
    <div class="reel"></div><div class="ph"></div><div class="line"></div>
    <div class="ft"><span class="mouse"><i></i>scroll</span><span class="cnt"><b>01</b> / 05</span></div>`;
  const reel = strip.querySelector('.reel');
  shots.forEach(([f], i) => {
    const fr = el('div', 'fr', `<img src="../shared/strip/${f}.jpg" alt="">`, reel);
    fr.style.left = `${i * STEP}px`;
  });
  for (let x = -40; x < shots.length * STEP; x += 34) {
    el('i', 'sp', null, reel).style.cssText = `left:${x}px;top:0px`;
    el('i', 'sp', null, reel).style.cssText = `left:${x}px;top:250px`;
  }
  const line = strip.querySelector('.line'), cnt = strip.querySelector('.cnt b'), mouse = strip.querySelector('.mouse i');
  // scroll positions (frame index) over time: idle at 0, scrub 0→2 on "video scroll yaptıkça hareket eden", 2→4 while texts arrive
  const tA = at('Scroll', 1, 'c2'), tB = at('sonrasında', 1, 'c2'), tTx = at('yazılar', 1, 'c2'), tEnd = at('söylüyorum', 1, 'c2') + 0.5;
  const pos = (t) => {
    if (t < tA) return 0;
    if (t < tB) return 2 * ease('power1.inOut')(prog(t, tA, tB));
    return 2 + 2 * ease('power1.inOut')(prog(t, tB + 0.2, tEnd));
  };
  let lastIdx = -1, lastTxt = null;
  Z.hooks.push((t) => {
    const p = pos(t);
    reel.style.transform = `translateX(${(X0 - p * STEP).toFixed(1)}px)`;
    const idx = Math.min(shots.length - 1, Math.round(p));
    if (idx !== lastIdx) { lastIdx = idx; cnt.textContent = String(idx + 1).padStart(2, '0'); }
    const txt = t >= tTx - 0.1 ? shots[idx][1] : null;
    if (txt !== lastTxt) { lastTxt = txt; line.textContent = txt || ''; line.dataset.t0 = t; }
    const k = txt ? ease('power3.out')(prog(t, +line.dataset.t0, +line.dataset.t0 + 0.35)) : 0;
    line.style.opacity = k.toFixed(3); line.style.transform = `translateY(${((1 - k) * 18).toFixed(1)}px)`;
    // scroll wheel nudges while the strip moves
    const v = Math.abs(pos(t + 0.03) - pos(t - 0.03));
    mouse.style.setProperty('--w', `${(8 + Math.min(1, v * 8) * 10 * (0.5 + 0.5 * Math.sin(t * 18))).toFixed(1)}px`);
  });
  Z.sfx(V[7][0] + 0.02, 'whip', -2);
  Z.sfx(tTx, 'pop', -4);
  for (let i = 1; i < shots.length; i++) {             // a soft click each time a new frame reaches the playhead
    const tt = i <= 2 ? tA + (tB - tA) * (i / 2) : tB + 0.2 + (tEnd - tB - 0.2) * ((i - 2) / 2);
    Z.sfx(tt, 'click', -6);
  }

  // ---------- the four skills, named as she says "dört yeteneği" (her diagram's labels are too small to read) ----------
  const names = ['Frontend Design', 'Taste', 'Scrollcraft', 'Design DNA'];
  const tN = at('dört', 1, 'b'), tGone = V[4][0] - 0.1;
  names.forEach((n, i) => {
    const c = el('div', 'nm', `<span class="i">0${i + 1}</span><span class="n" lang="en">${n}</span>`, Z.$('#stage'));
    c.style.left = `${i % 2 ? 560 : 64}px`; c.style.top = `${1146 + Math.floor(i / 2) * 124}px`;
    K.pop(c, tN + 0.12 + i * 0.16, tGone - i * 0.04, { dy: 50, sfx: i === 0 ? 'pop' : null });
  });

  // ---------- small sound moments ----------
  Z.sfx(R('a', 0) + 0.04, 'slam', -6);            // first frame lands
  Z.sfx(4.47, 'sparkle', -3);                      // the portrait bursts into gold
  Z.sfx(V[2][0], 'swoosh', -3);                    // panel settles to the middle (her camera is not in the source here)
  Z.sfx(V[4][0], 'swoosh', -3);                    // her face comes back

  // ---------- captions ----------
  Z.captions({ el: G.cap, hot: ['Claude', 'scroll', 'video'], serif: ['hikâye', 'kesintisiz', 'yazılımcı'] });

  // ---------- end card ----------
  const YT = '<svg viewBox="0 0 28 20"><rect width="28" height="20" rx="6" fill="#FF0033"/><path d="M11.2 5.6v8.8l7.4-4.4z" fill="#fff"/></svg>';
  K.outro({
    html: `<div class="o-k" data-in="0.15">Sıradaki video</div>
      <div class="o-t" data-in="0.2">Bu siteyi yapan<br><em>4 Claude skill'i.</em></div>
      <div class="o-s" style="top:640px" data-in="0.45">Tek tek, ne işe yaradıklarıyla.</div>
      <div class="o-cta" style="top:760px" data-in="0.7"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="#1b1204" stroke-width="3" stroke-linecap="round"/></svg>Takip et, kaçırma</div>
      <div class="o-ch" style="top:960px" data-in="1.0"><div class="av"><img src="../shared/avatar.jpg" alt=""></div>
        <div><div class="cn">${PROFILE.name}</div><div class="hd">${YT}${PROFILE.handle} · tam video</div></div></div>
      <div class="o-ln" style="top:1196px" data-in="1.25">Link açıklamada ↓</div>`,
  });

  await Z.start();
})();
