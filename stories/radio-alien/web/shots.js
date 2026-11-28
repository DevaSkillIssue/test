// ---------- "Newton Rugi Main Saham" shot list (seconds of the ElevenLabs take) ----------
const nw = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const AT = (li, w, k = 0) => WORDS.filter(x => x.line === li && nw(x.w) === w)[k].s;
const LS = li => WORDS.find(x => x.line === li).s;
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
function handW(o, k) { const side = k === 'L' ? -1 : 1, a = o.arms[k], al = o.armLen || 1; const p = limbPts(side * .1, -.535, side, a[0], a[1], .14 * al, .13 * al)[2]; return [o.x + (o.flip || 1) * o.s * p[0], o.y + o.s * p[1]]; }

const NEWTON = { cols: ['#5a2a4a', '#5a2a4a'], hat: 'wig', vest: '#3a1a30' };
const FRIEND = { cols: PAL.green, hat: 'tall', hatCol: '#2a2a2a', vest: '#1f5a2f' };
const CROWD = [{ cols: PAL.red, hat: 'tall' }, { cols: PAL.blue, hat: 'cap', hatCol: '#6c43c0' }, { cols: PAL.yellow, hat: 'wig', hatCol: '#e8dcc0' }, { cols: PAL.purple, hat: 'tall', hatCol: '#3a2a20' }, { cols: PAL.navy, hat: 'cap' }];
const STREET = { street: 1150, skyTop: '#7a9ab8', skyBot: '#e2e8ee' };
const ground = (ctx, y, col = '#a8a090') => { ctx.fillStyle = col; ctx.fillRect(-600, y, 2300, 1400); };
function park(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.top || '#5ab4ee', o.bot || '#e4f4d8');
  applyCam(ctx, cam, .14); drawCloud(ctx, 220 + t * 6, 300, 110, 1); drawCloud(ctx, 880 + t * 4, 200, 80, 2);
  applyCam(ctx, cam, .35); ctx.beginPath(); ctx.ellipse(300, 1200, 900, 240, 0, Math.PI, 0); fillStroke(ctx, '#7ccf6a', 6);
  applyCam(ctx, cam, 1); ground(ctx, 1200, '#6cc45a');
}
function tree(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -40, -520, 80, 520, 20); fillStroke(ctx, '#8a5a2c', 8);
  for (const [cx, cy, r] of [[-170, -620, 200], [170, -640, 210], [0, -800, 240], [-60, -560, 170], [110, -540, 160]]) { circle(ctx, cx, cy, r); fillStroke(ctx, '#3fa35b', 8); }
  for (const [ax, ay] of [[-200, -600], [120, -720], [220, -560], [-40, -860]]) drawApple(ctx, ax, ay, 28);
  ctx.restore();
}
// a pound price chart on a board; pts in 0..1
function priceBoard(ctx, cam, t, pts, k, col, label) {
  tavernBG(ctx, t, cam, { dark: .15 }); applyCam(ctx, cam, 1);
  drawBoard(ctx, 540, 760, 940, 860);
  text(ctx, 'SOUTH SEA', 540, 410, 60, '#f2e6c4', null, 0, 'Lora', 700);
  const tip = drawChart(ctx, 540, 800, 820, 640, pts, k, col);
  if (label) text(ctx, label, tip[0] + (tip[0] > 600 ? -30 : 30), tip[1] - 70, 66, '#fff', INK, 12, 'Poppins', 700, tip[0] > 600 ? 'right' : 'left');
  return tip;
}
const UP = [[.04, .06], [.2, .1], [.35, .2], [.5, .36], [.65, .55], [.8, .76], [.96, .95]];
const CRASH = [[.04, .06], [.2, .12], [.35, .3], [.5, .6], [.62, .95], [.7, .5], [.8, .22], [.96, .1]];

const SHOTS = [];
const T0b = AT(0, 'pernah'), T1 = LS(1), T1b = AT(1, 'south'), T2 = LS(2), T2b = AT(2, 'padahal'), T3 = LS(3), T4 = LS(4), T5 = LS(5), T5b = AT(5, 'dan');
const T6 = LS(6), T7 = LS(7), T8 = LS(8), T8b = AT(8, 'kalau'), T9 = LS(9), T10 = LS(10), T11 = LS(11), END = WORDS[WORDS.length - 1].e + .6;

// 1 — Newton under the apple tree: bonk, a genius idea
SHOTS.push({ start: 0, end: T0b, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.05 + lt * .05, r: 0 };
  park(ctx, t, cam); applyCam(ctx, cam, 1);
  tree(ctx, 760, 1260, 1.0);
  const hit = .55; const ay = kf(lt, [[0, 520], [hit, 1010, easeIn], [hit + .3, 900, easeOut], [hit + .6, 1250, easeIn]]); const ax = lt < hit ? 560 : 560 + (lt - hit) * 300;
  const o = C(NEWTON, { x: 470, y: 1880, s: 1000, face: lt < hit ? { eyes: 'happy', mouth: 'smile' } : { eyes: 'wide', mouth: 'o', look: [0, -1], browUp: 1 }, arms: { L: [.3, -.1], R: [.3, -.1] }, squash: lt > hit && lt < hit + .15 ? .94 : 1 });
  drawStick(ctx, o); drawApple(ctx, ax, ay, 46, lt * 4);
  if (lt > hit) { const k = clamp((lt - hit) / .25); burst(ctx, 470, 880, 110 * k, 10, '#ffd23a'); for (let i = 0; i < 3; i++) { const a = t * 4 + i * TAU / 3; star5(ctx, 470 + Math.cos(a) * 170, 960 + Math.sin(a) * 40, 26, t * 3); } }
} });
// 2 — "pernah rugi besar main saham": share in hand, chart crashing behind
SHOTS.push({ start: T0b, end: T1, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [2, 1.12]]), r: 0 };
  priceBoard(ctx, cam, t, CRASH, kf(lt, [[0, .45], [1.6, 1]], x => x), '#e0392f');
  const o = C(NEWTON, { x: 300, y: 2050, s: 1150, face: { eyes: 'wide', mouth: 'teeth', browAng: -.3, browUp: 1, look: [.7, -.6] }, arms: { L: [.3, -.1], R: [1.9, -.4] } });
  drawStick(ctx, o); const h = handW(o, 'R'); drawPaper(ctx, h[0] + 60, h[1] - 100, 220, 270, .15, { title: 'SAHAM', lines: 3, seal: true });
  sweat(ctx, 470, 1060, 40, clamp(lt * 3));
} });
// 3 — London 1720: everybody talks about one stock
SHOTS.push({ start: T1, end: T1b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0] + lt * 25, y: 980 + hh[1], z: 1.03 + lt * .04, r: 0 };
  townBG(ctx, t, cam, STREET); ground(ctx, 1150);
  for (let i = 0; i < 5; i++) drawStick(ctx, C(CROWD[i], { x: 90 + i * 225, y: 1760 + (i % 2) * 110, s: 600, flip: i % 2 ? -1 : 1, face: { eyes: 'wide', mouth: 'grin', look: [i % 2 ? -.8 : .8, 0] }, arms: { L: [.4, -.3], R: [1.3 + Math.sin(t * 6 + i) * .3, -.8] } }));
  const lines = ['SAHAM!', 'BELI!', 'NAIK!'];
  for (let i = 0; i < 3; i++) speech(ctx, 220 + i * 320, 560 + (i % 2) * 120, 250, 110, lines[i], clamp((lt - .2 - i * .35) * 4));
} });
// 4 — the certificate: South Sea Company
SHOTS.push({ start: T1b, end: T2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .06, r: 0 };
  applyCam(ctx, cam, .2); const g = ctx.createRadialGradient(540, 860, 50, 540, 960, 1100); g.addColorStop(0, '#2f63c9'); g.addColorStop(1, '#0d1a40'); ctx.fillStyle = g; ctx.fillRect(-800, -800, 2700, 3600);
  applyCam(ctx, cam, 1);
  const p = kf(lt, [[0, .3], [.3, 1, backOut]]);
  burst(ctx, 540, 820, 470 * p, 16, '#ffd23a');
  drawPaper(ctx, 540, 820, 600 * p, 760 * p, -.04, { title: 'SOUTH SEA', lines: 4, seal: true });
  if (p > .9) { drawShip(ctx, 540, 900, .35, t, { flag: '#c0281f', hull: '#9a5428', ph: 1 }); }
} });
// 5 — the dream: ships full of South American gold
SHOTS.push({ start: T2, end: T2b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .04, r: 0 };
  townBG(ctx, t, cam, STREET); ground(ctx, 1150);
  const b = clamp(lt * 3);
  ctx.save(); ctx.globalAlpha = b; cloudShape(ctx, 540, 640, 330, 4); fillStroke(ctx, '#fff', 8); ctx.beginPath(); ctx.arc(440, 1010, 40, 0, TAU); ctx.arc(400, 1090, 24, 0, TAU); fillStroke(ctx, '#fff', 6); ctx.restore();
  if (b > .5) { ctx.save(); cloudShape(ctx, 540, 640, 330, 4); ctx.clip(); drawSky(ctx, '#5ab4ee', '#bfe6f8', 300, 900); drawSea(ctx, 720, t); drawShip(ctx, 540 + Math.sin(t) * 30, 790, .5, t, { flag: '#c0281f', hull: '#9a5428', ph: 2 }); for (let i = 0; i < 6; i++) drawGuilder(ctx, 420 + i * 45, 640 - (i % 2) * 30, 26, t * 5 + i); ctx.restore(); }
  for (const [x, i] of [[260, 0], [800, 3]]) drawStick(ctx, C(CROWD[i], { x, y: 1880, s: 760, flip: i ? -1 : 1, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.9, -2.2], R: [.9, -2.2] }, headTilt: i ? .1 : -.1 }));
} });
// 6 — reality: the ship sits idle in port
SHOTS.push({ start: T2b, end: T3, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.1 - lt * .04, r: 0 };
  applyCam(ctx, cam, .08); drawSky(ctx, '#8a98a8', '#d8dce0');
  applyCam(ctx, cam, .4); drawSea(ctx, 1000, t * .2, 2600, ['#8aa8b0', '#5a7a88', '#3a5a68']);
  applyCam(ctx, cam, 1);
  drawShip(ctx, 560, 1300, 1.3, t * .2, { flag: '#6a6a6a', hull: '#6a4a3a', ph: 0 });
  rrect(ctx, -600, 1450, 2300, 900, 0); fillStroke(ctx, '#8a6a4a', 6);
  for (let x = -100; x < 1200; x += 160) line(ctx, x, 1450, x, 2400, 4, '#6a4a2a');
  ctx.save(); ctx.translate(430, 1720); ctx.rotate(-Math.PI / 2 + .1); drawStick(ctx, C(CROWD[4], { x: 0, y: 0, s: 420, shadow: false, face: { eyes: 'happy', mouth: 'o' }, arms: { L: [1.4, .3], R: [1.6, .2] } })); ctx.restore();
  for (let i = 0; i < 3; i++) { const k = (lt * .8 + i / 3) % 1; text(ctx, 'z', 560 + k * 120, 1500 - k * 200, 50 + k * 40, '#fff', INK, 8, 'Poppins', 700); }
} });
// 7 — price climbs 100 -> ~1000
SHOTS.push({ start: T3, end: T4, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [5, 1.1]]), r: 0 };
  const k = kf(lt, [[AT(3, 'dari') - T3, 0], [T4 - T3 - .2, 1]], x => x);
  const v = Math.round((100 + 900 * k * k) / 10) * 10;
  priceBoard(ctx, cam, t, UP, k, '#ffd23a', '£' + v);
  const up = kf(lt, [[AT(3, 'seribu') - T3, 0], [AT(3, 'seribu') - T3 + .3, 1, backOut]]); if (up > 0) { burst(ctx, 840, 330, 120 * up, 11, '#ffd23a'); text(ctx, 'x10', 840, 335, 80 * up, '#c0281f', null, 0, 'Poppins', 700); }
} });
// 8 — Newton sells early, takes the profit
SHOTS.push({ start: T4, end: T5, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .05, r: 0 };
  tavernBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const tj = AT(4, 'jual') - T4;
  drawTable(ctx, 540, 1480, 1000);
  const o = C(NEWTON, { x: 540, y: 1460, s: 800, face: lt > tj ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'smug', mouth: 'smirk', look: [.4, .3] }, arms: { L: [.9, -2.2], R: lt > tj ? [2.6, .1] : [1.2, -1.0] } });
  drawStick(ctx, o);
  drawPaper(ctx, 330, 1420, 230, 280, -.08, { title: 'SAHAM', lines: 3, stamp: 'JUAL', stampA: clamp((lt - tj) * 6) });
  if (lt > tj) { const R = rng(3); for (let i = 0; i < 14; i++) { const y = ((lt - tj) * 900 + R() * 1500) % 1500 - 100; drawGuilder(ctx, R() * 1080, y, 34, t * 6 + i); } const h = handW(o, 'R'); circle(ctx, h[0], h[1] - 40, 70); fillStroke(ctx, '#c9a14a', 7); text(ctx, '£', h[0], h[1] - 36, 70, '#6b4a1a', null, 0, 'Lora', 700); }
} });
// 9 — the friend still holds, and keeps getting richer
SHOTS.push({ start: T5, end: T5b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0, r: 0 };
  townBG(ctx, t, cam, STREET); ground(ctx, 1150, '#7ccf6a');
  const jump = Math.abs(Math.sin(lt * 7)) * 60;
  const R = rng(4); for (let i = 0; i < 10; i++) { const a = R() * TAU; const y = 760 - ((lt * 500 + R() * 600) % 600); drawGuilder(ctx, 330 + Math.cos(a) * 160, y, 30, t * 8 + i); }
  drawStick(ctx, C(FRIEND, { x: 330, y: 1800 - jump, s: 760, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [2.6 + Math.sin(lt * 14) * .2, .2], R: [2.6 - Math.sin(lt * 14) * .2, .2] }, legs: { L: [.4, -.6], R: [.4, -.6] } }));
  for (let x = -100; x < 1300; x += 90) { rrect(ctx, x, 1420, 50, 300, [20, 20, 0, 0]); fillStroke(ctx, '#f3ead8', 5); }
  rrect(ctx, -100, 1480, 1400, 30, 0); fillStroke(ctx, '#e6dcc6', 5);
  drawStick(ctx, C(NEWTON, { x: 830, y: 1880, s: 900, flip: -1, face: { eyes: 'normal', mouth: 'flat', look: [1, 0], browAng: -.2 }, arms: { L: [.25, -.1], R: [.25, -.1] } }));
} });
// 10 — "...dan makin kaya": push into Newton's jealous face
SHOTS.push({ start: T5b, end: T6, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 600 + hh[0], y: 800 + hh[1], z: kf(lt, [[0, 1.3], [1.6, 1.7]]), r: 0 };
  townBG(ctx, t, cam, STREET); ground(ctx, 1150, '#7ccf6a'); applyCam(ctx, cam, 1);
  drawStick(ctx, C(NEWTON, { x: 640, y: 1500, s: 900, flip: -1, face: { eyes: 'half', mouth: 'frown', look: [1, 0], browAng: -.4 }, arms: { L: [.25, -.1], R: [.25, -.1] }, headTilt: .06 }));
  sweat(ctx, 740, 690, 34, clamp(lt * 3)); darkness(ctx, .12);
} });
// 11 — he can't stand it: buys back at the top
SHOTS.push({ start: T6, end: T7, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.02 + lt * .04, r: 0 };
  tavernBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const tb = AT(6, 'beli') - T6;
  drawTable(ctx, 540, 1480, 1000);
  const x = kf(lt, [[0, 1300], [Math.max(.3, tb - .2), 620, easeOut]]);
  const o = C(NEWTON, { x, y: 1460, s: 800, flip: -1, lean: lt < tb - .2 ? -.15 : 0, legs: lt < tb - .2 ? walkLegs(lt, 20, .7) : POSE.idle.legs, face: { eyes: 'wide', mouth: 'teeth', browAng: .3, look: [1, .3] }, arms: { L: [.4, -.3], R: lt > tb ? [1.3, -.3] : [2.3, -.2] } });
  drawStick(ctx, o);
  if (lt > tb) { const R = rng(6); for (let i = 0; i < 8; i++) drawGuilder(ctx, 330 + R() * 220, 1430 - R() * 60, 34, 0); burst(ctx, 430, 1420, 160 * clamp((lt - tb) * 5) * (1 - clamp((lt - tb - .3) * 3)), 10, '#ffd23a'); }
  drawPaper(ctx, 260, 700, 280, 340, -.1, { title: 'SAHAM', lines: 3, stamp: 'BELI', stampA: clamp((lt - tb) * 6), stampCol: '#3fa35b' });
  text(ctx, '£1.000', 760, 560, 90, '#ffd23a', INK, 14, 'Poppins', 700);
} });
// 12 — weeks later: the crash
SHOTS.push({ start: T7, end: T8, tr: 'cut', draw(ctx, lt, t) {
  const tr = AT(7, 'runtuh') - T7;
  const sh = lt > tr ? shake(t, 18 * Math.exp(-(lt - tr) * 3), 2) : [0, 0];
  const cam = { x: 540 + sh[0], y: 900 + sh[1], z: 1.05, r: 0 };
  const k = kf(lt, [[0, .5], [tr, .62], [tr + .8, 1]], x => x);
  const v = Math.round(1000 * (k < .62 ? 1 : Math.pow(1 - (k - .62) / .38, 1.4) * .85 + .15) / 10) * 10;
  priceBoard(ctx, cam, t, CRASH, k, '#e0392f', '£' + v);
  flash(ctx, kf(lt, [[tr, 0], [tr + .05, .7], [tr + .3, 0]]));
} });
// 13 — about £20,000 gone
SHOTS.push({ start: T8, end: T8b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .05, r: 0 };
  townBG(ctx, t, cam, { street: 1150, skyTop: '#4a5a78', skyBot: '#aab4c2', dark: .35 }); ground(ctx, 1150, '#7a7466');
  const R = rng(9); for (let i = 0; i < 18; i++) { const sp = 400 + R() * 500, a = -Math.PI / 2 + (R() - .5) * 1.8; const age = (lt * 1.2 + R()) % 1.4; drawGuilder(ctx, 540 + Math.cos(a) * sp * age, 1150 + Math.sin(a) * sp * age + age * age * 600, 32, t * 7 + i); }
  drawStick(ctx, C(NEWTON, { x: 540, y: 1900, s: 900, face: { eyes: 'x', mouth: 'frown' }, arms: { L: [2.4, .4], R: [2.4, .4] } }));
  const p = kf(lt, [[AT(8, 'dua') - T8, 0], [AT(8, 'dua') - T8 + .3, 1, backOut]]); if (p > 0) text(ctx, '-£20.000', 540, 420, 150 * p, '#e0392f', '#fff', 16, 'Poppins', 700);
} });
// 14 — in today's money: tens of billions of rupiah
SHOTS.push({ start: T8b, end: T9, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .05, r: 0 };
  applyCam(ctx, cam, .2); const g = ctx.createRadialGradient(540, 860, 50, 540, 960, 1100); g.addColorStop(0, '#3fa35b'); g.addColorStop(1, '#0d3a1a'); ctx.fillStyle = g; ctx.fillRect(-800, -800, 2700, 3600);
  applyCam(ctx, cam, 1);
  const n = Math.floor(clamp(lt / 1.5) * 24);
  for (let i = 0; i < n; i++) { const c = i % 6, r = Math.floor(i / 6); rrect(ctx, 150 + c * 135, 1150 - r * 70, 120, 60, 8); fillStroke(ctx, '#7ccf6a', 5); text(ctx, 'Rp', 210 + c * 135, 1180 - r * 70, 30, '#1f5a2f', null, 0, 'Poppins', 700); }
  const p = kf(lt, [[AT(8, 'puluhan') - T8b, 0], [AT(8, 'puluhan') - T8b + .3, 1, backOut]]);
  if (p > 0) { text(ctx, 'Rp puluhan', 540, 500, 120 * p, '#fff', INK, 16, 'Poppins', 700); text(ctx, 'MILIAR', 540, 650, 160 * p, '#ffd23a', INK, 18, 'Poppins', 700); }
} });
// 15 — the famous quote: Newton under the stars
SHOTS.push({ start: T9, end: T10, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.0], [5, 1.12]]), r: 0 };
  applyCam(ctx, cam, .08); drawSky(ctx, '#0a1030', '#2a3a6a'); applyCam(ctx, cam, .1); starsBG(ctx, t);
  applyCam(ctx, cam, .2); circle(ctx, 860, 260, 80); ctx.fillStyle = '#fff6c4'; ctx.fill();
  applyCam(ctx, cam, 1); ground(ctx, 1300, '#1f3a2a');
  drawTelescope(ctx, 700, 1150, 1.4, -.7);
  drawStick(ctx, C(NEWTON, { x: 430, y: 1750, s: 820, face: { eyes: 'normal', mouth: 'flat', look: [.8, -.7] }, arms: { L: [.3, -.1], R: [1.6, -.3] } }));
  const tk = AT(9, 'kegilaan') - T9; if (lt > tk) { for (let i = 0; i < 5; i++) drawStick(ctx, { x: 100 + i * 220, y: 2050, s: 500, sil: '#05060f', arms: { L: [2.5 + Math.sin(t * 9 + i) * .4, .3], R: [2.5 - Math.sin(t * 9 + i) * .4, .3] }, bob: Math.sin(t * 12 + i) * .02 }); }
} });
// 16 — twist: the quote shows up decades after his death
SHOTS.push({ start: T10, end: T11, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .04, r: 0 };
  park(ctx, t, cam, { top: '#8aa0b8', bot: '#e4ead8' }); applyCam(ctx, cam, 1);
  drawGrave(ctx, 330, 1350, 1.5, 'NEWTON');
  const tp = AT(10, 'puluhan') - T10;
  const spin = clamp((lt - tp) / 1.2); if (spin > 0 && spin < 1) { circle(ctx, 800, 600, 120); fillStroke(ctx, '#fff', 8); line(ctx, 800, 600, 800 + Math.cos(spin * 30) * 90, 600 + Math.sin(spin * 30) * 90, 10); line(ctx, 800, 600, 800 + Math.cos(spin * 3) * 60, 600 + Math.sin(spin * 3) * 60, 10); }
  const b = kf(lt, [[tp + 1.0, 0], [tp + 1.3, 1, backOut]]); if (b > 0) { drawBook(ctx, 790, 900, 340 * b, 440 * b, .08, 'KUTIPAN'); qmark(ctx, 940, 600, 220 * b, b); }
} });
// 17 — payoff: the smartest man alive, beaten by FOMO (bonk again)
SHOTS.push({ start: T11, end: END, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: kf(lt, [[0, 1.12], [5, 1.0]]), r: 0 };
  park(ctx, t, cam, { top: '#e8946a', bot: '#f8dca0' }); applyCam(ctx, cam, 1);
  tree(ctx, 760, 1260, 1.0);
  const tk = AT(11, 'ketinggalan') - T11;
  const hit = tk; const ay = kf(lt, [[hit - .5, 520], [hit, 1010, easeIn], [hit + .3, 900, easeOut], [hit + .6, 1250, easeIn]]); const ax = lt < hit ? 560 : 560 + (lt - hit) * 300;
  drawStick(ctx, C(NEWTON, { x: 470, y: 1880, s: 1000, face: lt < hit ? { eyes: 'half', mouth: 'frown', look: [0, .5] } : { eyes: 'spiral', mouth: 'o', t }, arms: { L: [.15, 0], R: [.15, 0] }, headTilt: .05 }));
  if (lt > hit - .5) drawApple(ctx, ax, ay, 46, lt * 4);
  if (lt > hit) { const k = clamp((lt - hit) / .25); burst(ctx, 470, 880, 110 * k, 10, '#ffd23a'); for (let i = 0; i < 3; i++) { const a = t * 4 + i * TAU / 3; star5(ctx, 470 + Math.cos(a) * 170, 960 + Math.sin(a) * 40, 26, t * 3); } }
} });
