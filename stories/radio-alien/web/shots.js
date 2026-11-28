// ---------- "Hoaks Radio Alien 1938" shot list (seconds of the ElevenLabs take) ----------
const nw = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const AT = (li, w, k = 0) => WORDS.filter(x => x.line === li && nw(x.w) === w)[k].s;
const LS = li => WORDS.find(x => x.line === li).s;
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
function handW(o, k) { const side = k === 'L' ? -1 : 1, a = o.arms[k], al = o.armLen || 1; const p = limbPts(side * .1, -.535, side, a[0], a[1], .14 * al, .13 * al)[2]; return [o.x + (o.flip || 1) * o.s * p[0], o.y + o.s * p[1]]; }
const ground = (ctx, y, col = '#a8a090') => { ctx.fillStyle = col; ctx.fillRect(-600, y, 2300, 1400); };
const radialBG = (ctx, cam, a, b) => { applyCam(ctx, cam, .2); const g = ctx.createRadialGradient(540, 860, 50, 540, 960, 1100); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-800, -800, 2700, 3600); applyCam(ctx, cam, 1); };
const panicLegs = t => ({ L: [Math.sin(t * 30) * .5 + .1, -.4], R: [-Math.sin(t * 30) * .5 + .1, -.4] });

const WELLES = { cols: ['#2a2a3a', '#2a2a3a'], hat: 'none', vest: '#f6f1e8', belt: false };
const EDITOR = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'cap', hatCol: '#3fa35b', vest: '#5a4a3a' };
const COP = { cols: PAL.navy, hat: 'cap', hatCol: '#1f2a5a' };
const FOLK = [{ cols: PAL.red, hat: 'cap', hatCol: '#6a4a2a' }, { cols: PAL.blue, hat: 'tall', hatCol: '#3a3a3a' }, { cols: PAL.yellow, hat: 'none' }, { cols: PAL.green, hat: 'cap' }, { cols: PAL.purple, hat: 'none' }];
// a living room at night
function roomBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .3); ctx.fillStyle = mix('#c8a878', '#0a0c18', o.dark || 0); ctx.fillRect(-800, -800, 2700, 3600);
  for (let i = 0; i < 14; i++) { ctx.fillStyle = i % 2 ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.04)'; ctx.fillRect(-600 + i * 180, -800, 90, 3600); }
  rrect(ctx, 640, 300, 360, 420, 10); fillStroke(ctx, '#0a1030', 8); ctx.save(); rrect(ctx, 640, 300, 360, 420, 10); ctx.clip(); starsBG(ctx, t, 20, 3); ctx.restore(); line(ctx, 820, 300, 820, 720, 8); line(ctx, 640, 510, 1000, 510, 8);
  applyCam(ctx, cam, 1); ground(ctx, 1400, mix('#7a4a2c', '#0a0608', o.dark || 0));
}

const SHOTS = [];
const T0b = AT(0, 'katanya'), T1 = LS(1), T2 = LS(2), T3 = LS(3), T3b = AT(3, 'orang'), T4 = LS(4), T5 = LS(5), T6 = LS(6), T7 = LS(7), T7b = AT(7, 'kebanyakan');
const T8 = LS(8), T9 = LS(9), T10 = LS(10), T11 = LS(11), T12 = LS(12), T12b = AT(12, 'tapi'), T13 = LS(13), T14 = LS(14), T14b = AT(14, 'tapi'), END = WORDS[WORDS.length - 1].e + .6;

// 1 — 1938: a radio glows in the dark, waves pulse out
SHOTS.push({ start: 0, end: T0b, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.3 - lt * .06, r: 0 };
  roomBG(ctx, t, cam, { dark: .45 });
  rrect(ctx, 260, 1150, 560, 60, 10); fillStroke(ctx, '#7a4a2c', 7);
  drawRadio(ctx, 540, 1150, 1.6, t, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(540, 900, 30, 540, 900, 700); g.addColorStop(0, 'rgba(255,190,90,.35)'); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(-200, 0, 1500, 2000); ctx.restore();
} });
// 2 — "bikin seluruh Amerika panik": people run screaming down the street
SHOTS.push({ start: T0b, end: T1, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 6); const cam = { x: 540 + hh[0] + lt * 40, y: 1000 + hh[1], z: 1.0, r: Math.sin(t * 3) * .01 };
  suburbBG(ctx, t, cam, { night: .8, lit: 1 }); ground(ctx, 1050, '#3a3a4a');
  for (let i = 0; i < 5; i++) { const x = ((lt * (500 + i * 60) + i * 260) % 1500) - 200; drawStick(ctx, C(FOLK[i], { x, y: 1700 + (i % 2) * 140, s: 560, lean: .2, legs: panicLegs(t + i), arms: { L: [2.7, .2], R: [2.5, .3] }, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [1, -.3] } })); }
} });
// 3 — Orson Welles at the mic; a Martian looms in his story
SHOTS.push({ start: T1, end: T2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .04, r: 0 };
  studioBG(ctx, t, cam);
  const ta = AT(1, 'alien') - T1; const m = kf(lt, [[ta, 0], [ta + .4, 1, backOut]]);
  if (m > 0) { ctx.save(); ctx.globalAlpha = m; cloudShape(ctx, 760, 620, 250, 3); fillStroke(ctx, '#2a3a2a', 8); ctx.clip(); ctx.fillStyle = '#a84a2a'; ctx.fillRect(400, 300, 800, 600); drawMartian(ctx, 760, 820, .7 * m, t); ctx.restore(); }
  drawMic(ctx, 300, 1000, 1.2);
  const o = C(WELLES, { x: 360, y: 1900, s: 1050, face: { eyes: 'normal', mouth: Math.sin(t * 14) > 0 ? 'o' : 'flat', look: [-.4, .2], browAng: -.2 }, arms: { L: [.3, -.1], R: [1.0, -1.4] } });
  drawStick(ctx, o); const h = handW(o, 'R'); drawPaper(ctx, h[0] + 40, h[1] - 60, 200, 250, .1, { title: 'NASKAH', lines: 4 });
} });
// 4 — staged like real news: reporter, witness, explosion
SHOTS.push({ start: T2, end: T3, tr: 'whip', draw(ctx, lt, t) {
  const tl = AT(2, 'ledakan') - T2;
  const sh = lt > tl ? shake(t, 16 * Math.exp(-(lt - tl) * 4), 2) : handheld(t, 3);
  const cam = { x: 540 + sh[0], y: 1000 + sh[1], z: 1.0, r: 0 };
  applyCam(ctx, cam, .08); drawSky(ctx, '#1a1030', '#6a3a4a'); applyCam(ctx, cam, 1); ground(ctx, 1200, '#3a4a2a');
  const tr = AT(2, 'reporter') - T2, ts = AT(2, 'saksi') - T2;
  const rep = C(WELLES, { x: 300, y: 1850, s: 760, face: { eyes: 'wide', mouth: 'o', look: [.8, -.3] }, arms: { L: [.3, -.1], R: [1.3, -1.6] } });
  if (lt > tr) { drawStick(ctx, rep); const h = handW(rep, 'R'); drawMic(ctx, h[0] + 20, h[1] - 40, .45); }
  if (lt > ts) drawStick(ctx, C(FOLK[0], { x: 800, y: 1850, s: 760, flip: -1, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [-1, -.4] }, arms: { L: [2.4, .3], R: [1.4, -.4] } }));
  if (lt > tl) { const k = clamp((lt - tl) / .4); burst(ctx, 560, 900, 420 * backOut(k), 14, '#ffb43a'); burst(ctx, 560, 900, 240 * backOut(k), 10, '#fff2a0'); puff(ctx, 400, 1050, 120 * (1 + k), t, '#8a7a7a', 4, 1 - k * .5); flash(ctx, (1 - k) * .6); }
} });
// 5 — next morning: the headline spins in
SHOTS.push({ start: T3, end: T3b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0, r: 0 };
  radialBG(ctx, cam, '#f2c230', '#c0501f');
  const k = kf(lt, [[0, 0], [.5, 1, easeOut]]);
  drawNewspaper(ctx, 540, 820, 700 * (.3 + .7 * k), (1 - k) * 6, 'PANIK!', 'RADIO BIKIN WARGA KABUR');
} });
// 6 — the story everyone repeats: traffic jam, running, a gas mask
SHOTS.push({ start: T3b, end: T4, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 6); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .03, r: 0 };
  suburbBG(ctx, t, cam, { night: .3 }); ground(ctx, 1050, '#6a6a72');
  for (let i = 0; i < 4; i++) drawCar(ctx, -100 + i * 360 + Math.sin(t * 20 + i) * 3, 1260, 1.0, ['#c0281f', '#2f63c9', '#3fa35b', '#f2b52a'][i]);
  for (let i = 0; i < 3; i++) { const x = ((lt * 600 + i * 400) % 1400) - 150; drawStick(ctx, C(FOLK[i + 1], { x, y: 1800, s: 560, lean: .2, legs: panicLegs(t + i), arms: { L: [2.7, .2], R: [2.5, .3] }, face: { eyes: 'wide', mouth: 'teeth', browUp: 1 } })); }
  const tm = AT(3, 'masker') - T3b; if (lt > tm) { const o = C(FOLK[4], { x: 800, y: 1950, s: 820, flip: -1, arms: { L: [2.2, -1.6], R: [2.2, -1.6] }, face: { eyes: 'wide', mouth: 'o' } }); drawStick(ctx, o); gasMask(ctx, 800, 1950 - .765 * 820, 1.25 * backOut(clamp((lt - tm) * 4))); }
} });
// 7 — today: the story still goes viral as proof of how easily people fall for hoaxes
SHOTS.push({ start: T4, end: T5, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .04, r: 0 };
  radialBG(ctx, cam, '#5ab4ee', '#1f4a8a');
  rrect(ctx, 290, 260, 500, 960, 60); fillStroke(ctx, '#1b1820', 12); rrect(ctx, 320, 320, 440, 840, 30); fillStroke(ctx, '#f6f6f8', 4);
  drawNewspaper(ctx, 540, 640, 340, 0, 'PANIK!', '1938');
  const likes = Math.round(kf(lt, [[0, 1200], [3, 980000]], x => x * x)); text(ctx, '♥ ' + likes.toLocaleString('id-ID'), 540, 980, 50, '#e0392f', null, 0, 'Poppins', 700);
  text(ctx, '#hoaks', 540, 1070, 46, '#2f63c9', null, 0, 'Poppins', 700);
  for (let i = 0; i < 6; i++) { const k = (lt * .7 + i / 6) % 1; text(ctx, '♥', 860 + Math.sin(i * 3 + k * 6) * 40, 1100 - k * 700, 60 * (1 - k * .5), `rgba(224,57,47,${1 - k})`, null, 0, 'Poppins', 700); }
} });
// 8 — "tapi ada satu masalah": freeze, a raised eyebrow
SHOTS.push({ start: T5, end: T6, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [.3, 1.25, backOut]]), r: 0 };
  radialBG(ctx, cam, '#f2c230', '#e0702a');
  drawStick(ctx, C(EDITOR, { hat: 'none', x: 540, y: 1900, s: 1250, face: { eyes: 'normal', mouth: 'smirk', browOne: -1, look: [.5, -.2] }, arms: { L: [.9, -2.2], R: [.5, -.2] }, headTilt: -.08 }));
  qmark(ctx, 860, 520, 220, kf(lt, [[.2, 0], [.4, 1]])); flash(ctx, kf(lt, [[0, .8], [.25, 0]]));
} });
// 9 — almost nobody heard it: a dark street, one window glowing
SHOTS.push({ start: T6, end: T7, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: kf(lt, [[0, 900], [2, 1000]]) + hh[1], z: kf(lt, [[0, 1.3], [2, 1.0]]), r: 0 };
  suburbBG(ctx, t, cam, { night: 1, litIdx: 3, street: 1150 }); ground(ctx, 1150, '#1a1a24');
  applyCam(ctx, cam, .4); const wx = -150 + 3 * 270; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); ctx.beginPath(); ctx.arc(wx, 980, 60 + k * 200, 0, TAU); ctx.lineWidth = 8 * (1 - k); ctx.strokeStyle = `rgba(255,210,58,${1 - k})`; ctx.stroke(); } ctx.restore();
} });
// 10 — the survey: a tiny slice
SHOTS.push({ start: T7, end: T7b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .04, r: 0 };
  radialBG(ctx, cam, '#f6f1e8', '#c8c0a8');
  drawBoard(ctx, 540, 820, 900, 900);
  text(ctx, 'SURVEI', 540, 470, 70, '#f2e6c4', null, 0, 'Lora', 700);
  const f = kf(lt, [[.3, 0], [1.2, .03]]); pie(ctx, 540, 860, 280, Math.max(.001, f));
  if (lt > 1.2) { const k = clamp((lt - 1.2) * 4); line(ctx, 560, 590, 760, 470, 6, '#fff'); text(ctx, 'sedikit', 800, 440, 60 * backOut(k), '#ffd23a', INK, 10, 'Poppins', 700); }
  drawMagnifier(ctx, 760 + Math.sin(t * 2) * 20, 1060, 110);
} });
// 11 — most people were listening to something else, laughing
SHOTS.push({ start: T7b, end: T8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .04, r: 0 };
  roomBG(ctx, t, cam); rrect(ctx, 380, 1150, 320, 50, 10); fillStroke(ctx, '#7a4a2c', 7);
  drawRadio(ctx, 540, 1150, 1.0, t, 1); speech(ctx, 540, 520, 380, 120, 'ACARA LAIN', 1, 50);
  for (let i = 0; i < 3; i++) { const x = [160, 900, 360][i], y = [1800, 1800, 2000][i]; drawStick(ctx, C(FOLK[i + 2], { x, y: y + Math.sin(t * 16 + i) * 10, s: 640, flip: i === 1 ? -1 : 1, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.9, -2.2], R: [1.3, -1.8] }, headTilt: Math.sin(t * 10 + i) * .08 })); }
  for (let i = 0; i < 3; i++) { const k = (lt * .9 + i / 3) % 1; text(ctx, 'ha', 300 + i * 240, 900 - k * 200, 60, `rgba(255,255,255,${1 - k})`, INK, 8, 'Poppins', 700); }
} });
// 12 — "terus kenapa koran-koran heboh?"
SHOTS.push({ start: T8, end: T9, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .08, r: 0 };
  radialBG(ctx, cam, '#5a6a8a', '#1a2030');
  for (let i = 0; i < 5; i++) drawNewspaper(ctx, 540 + (i - 2) * 30, 900 - i * 20, 520, (i - 2) * .08, 'PANIK!', '');
  qmark(ctx, 800, 460, 260, kf(lt, [[.3, 0], [.6, 1]]));
} });
// 13 — radio was the new rival: ad money moves from paper to radio
SHOTS.push({ start: T9, end: T10, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0, r: 0 };
  radialBG(ctx, cam, '#f6f1e8', '#d8c8a0');
  drawNewspaper(ctx, 230, 950, 330, -.05, 'KORAN', '');
  drawRadio(ctx, 850, 1150, 1.1, t, 1);
  text(ctx, 'VS', 540, 860, 110, '#e0392f', INK, 14, 'Poppins', 700);
  const tp = AT(9, 'pemasang') - T9;
  for (let i = 0; i < 3; i++) { const k = clamp((lt - tp - i * .35) / .8); const x = lerp(230, 850, ease(k)), y = 1380 - Math.sin(k * Math.PI) * 300; moneyBag(ctx, x, y + i * 10, 70, i ? '' : 'IKLAN'); }
  drawStick(ctx, C(EDITOR, { x: 200, y: 1950, s: 700, face: lt > tp + .8 ? { eyes: 'wide', mouth: 'frown', browAng: -.3, look: [1, 0] } : { eyes: 'normal', mouth: 'flat', look: [1, 0] }, arms: { L: [.3, -.1], R: [1.6, -.2] } }));
} });
// 14 — "kalau radio kelihatan berbahaya, pemasang iklan bisa balik"
SHOTS.push({ start: T10, end: T11, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0, r: 0 };
  radialBG(ctx, cam, '#f6f1e8', '#d8c8a0');
  drawNewspaper(ctx, 230, 950, 330, -.05, 'KORAN', '');
  drawRadio(ctx, 850, 1150, 1.1, t, 1);
  const tb = AT(10, 'berbahaya') - T10, tk = AT(10, 'balik') - T10;
  const w = kf(lt, [[tb, 0], [tb + .3, 1, backOut]]); if (w > 0) { ctx.save(); ctx.translate(850, 760); ctx.scale(w, w); path(ctx, [[0, -130], [130, 100], [-130, 100]]); fillStroke(ctx, '#ffd23a', 10); text(ctx, '!', 0, 40, 150, INK, null, 0, 'Poppins', 700); ctx.restore(); }
  for (let i = 0; i < 3; i++) { const k = clamp((lt - tk - i * .3) / .7); const x = lerp(850, 230, ease(k)), y = 1380 - Math.sin(k * Math.PI) * 300; moneyBag(ctx, x, y + i * 10, 70, i ? '' : 'IKLAN'); }
  drawStick(ctx, C(EDITOR, { x: 200, y: 1950, s: 700, face: { eyes: 'smug', mouth: 'smirk', look: [1, -.2], browAng: .2 }, arms: { L: [.9, -2.2], R: [1.6, -.2] } }));
} });
// 15 — "dan drama alien itu ngasih mereka bahannya": editor's lightbulb
SHOTS.push({ start: T11, end: T12, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.05 + lt * .06, r: 0 };
  applyCam(ctx, cam, .3); ctx.fillStyle = '#4a3a3a'; ctx.fillRect(-800, -800, 2700, 3600); applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1480, 1000);
  drawStick(ctx, C(EDITOR, { x: 540, y: 1460, s: 820, face: { eyes: 'wide', mouth: 'grin', browUp: 1, look: [0, -.6] }, arms: { L: [.9, -2.2], R: [2.6, .1] } }));
  lightbulb(ctx, 680, 520, 80, kf(lt, [[.3, 0], [.5, 1]]));
  drawPaper(ctx, 300, 1420, 260, 320, -.1, { title: 'MARS', lines: 3 }); drawMartian(ctx, 300, 1440, .18, t);
} });
// 16 — phones ring at the police station and the newsroom
SHOTS.push({ start: T12, end: T12b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0, r: 0 };
  applyCam(ctx, cam, .3); ctx.fillStyle = '#3a4a6a'; ctx.fillRect(-800, -800, 2700, 3600); rrect(ctx, 300, 250, 480, 120, 14); fillStroke(ctx, '#1f2a5a', 7); text(ctx, 'POLISI', 540, 312, 70, '#fff', null, 0, 'Poppins', 700);
  applyCam(ctx, cam, 1); drawTable(ctx, 540, 1350, 1100);
  for (let i = 0; i < 3; i++) drawPhone(ctx, 220 + i * 320, 1330, 1.0, 1, t + i);
  drawStick(ctx, C(COP, { x: 540, y: 2100, s: 900, face: { eyes: 'wide', mouth: 'o', look: [Math.sin(t * 5), -.5] }, arms: { L: [2.2, -.5], R: [2.2, -.5] }, shadow: false }));
} });
// 17 — the callers only ask: "ini beneran nggak sih?"
SHOTS.push({ start: T12b, end: T13, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .04, r: 0 };
  roomBG(ctx, t, cam);
  const o = C(FOLK[2], { x: 540, y: 1950, s: 1100, face: { eyes: 'normal', mouth: 'o', browAng: .25, look: [.5, -.3] }, arms: { L: [.3, -.1], R: [1.1, -2.0] } });
  drawStick(ctx, o); const h = handW(o, 'R'); drawPhone(ctx, h[0] + 30, h[1] + 120, .7);
  speech(ctx, 540, 450, 680, 150, 'ini beneran?', clamp((lt - .4) * 3), 66);
} });
// 18 — the calls become a panic story: phone -> typewriter -> headline
SHOTS.push({ start: T13, end: T14, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0, r: 0 };
  radialBG(ctx, cam, '#f6f1e8', '#c8b890');
  const k = clamp(lt / (T14 - T13 - .4));
  drawPhone(ctx, 220, 760, .9, k < .4 ? 1 : 0, t);
  speech(ctx, 220, 380, 300, 100, 'beneran?', 1 - clamp((k - .3) * 4), 44);
  path(ctx, [[400, 690], [560, 690], [560, 650], [650, 720], [560, 790], [560, 750], [400, 750]]); fillStroke(ctx, '#e0392f', 6);
  const p = clamp((k - .35) * 3); if (p > 0) drawNewspaper(ctx, 830, 760, 360 * backOut(p), .05, 'PANIK!', 'WARGA KABUR');
  drawStick(ctx, C(EDITOR, { x: 540, y: 2050, s: 800, face: { eyes: 'smug', mouth: 'smirk', look: [.7, -.4] }, arms: { L: [1.3, -1.2], R: [1.3, -1.2] }, shadow: false }));
} });
// 19 — payoff: the presses roll; the hoax was the newspaper
SHOTS.push({ start: T14, end: END, tr: 'cut', draw(ctx, lt, t) {
  const tt = T14b - T14;
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: kf(lt, [[0, 1.0], [tt, 1.06], [tt + .3, 1.2, backOut]]), r: 0 };
  radialBG(ctx, cam, '#3a3a4a', '#0a0a12');
  drawRadio(ctx, 260, 1150, .8, t, 1);
  const R = rng(5); for (let i = 0; i < 14; i++) { const k = ((lt * .5 + R()) % 1); drawNewspaper(ctx, 600 + R() * 500, 1500 - k * 1600, 160, t * 2 + i, 'PANIK!', ''); }
  if (lt > tt) { const s = kf(lt, [[tt, 2.5], [tt + .15, 1, easeIn]]); drawNewspaper(ctx, 640, 820, 560, -.04, 'PANIK!', 'RADIO BIKIN WARGA KABUR'); ctx.save(); ctx.translate(640, 860); ctx.scale(s, s); ctx.rotate(-.2); rrect(ctx, -250, -80, 500, 160, 16); ctx.fillStyle = 'rgba(255,246,220,.9)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = '#c0281f'; ctx.stroke(); text(ctx, 'HOAKS', 0, 5, 110, '#c0281f', null, 0, 'Poppins', 700); ctx.restore(); }
} });
