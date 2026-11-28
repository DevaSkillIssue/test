// ---------- "Demam Tulip 1637" shot list (seconds of the ElevenLabs take) ----------
const nw = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const AT = (li, w, k = 0) => WORDS.filter(x => x.line === li && nw(x.w) === w)[k].s;
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
// world position of a hand for drawStick options o (ignores lean/bob)
function handW(o, k) { const side = k === 'L' ? -1 : 1, a = o.arms[k], al = o.armLen || 1; const p = limbPts(side * .1, -.535, side, a[0], a[1], .14 * al, .13 * al)[2]; return [o.x + (o.flip || 1) * o.s * p[0], o.y + o.s * p[1]]; }
const tulipIn = (col, sway = 0, stripe = null, sc = .0016) => (c, k, h) => { if (k === 'R') drawTulip(c, h[0], h[1] + .02, sc, col, sway, 1, stripe); };

const MERCH = { cols: PAL.navy, hat: 'tall', vest: '#1b1820' };
const RICH2 = { cols: PAL.purple, hat: 'tall', hatCol: '#3a2a20' };
const BAKER = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'baker', vest: '#d8d0c0' };
const CARP = { cols: PAL.green, hat: 'cap', hatCol: '#8a5a2c' };
const FARMER = { cols: PAL.yellow, hat: 'cap', hatCol: '#3a5a8a' };
const OWNER = { cols: PAL.red, hat: 'tall', hatCol: '#4a2c1c' };
const HIST = { cols: PAL.blue, hat: 'none', belt: false };
const CROWD = [{ cols: PAL.red, hat: 'tall' }, { cols: PAL.blue, hat: 'cap', hatCol: '#6c43c0' }, { cols: PAL.green, hat: 'tall', hatCol: '#3a2a20' }, { cols: PAL.yellow, hat: 'cap' }, { cols: PAL.purple, hat: 'tall' }];

const SHOTS = [];
const T0 = AT(0, 'satu'), T1 = AT(1, 'waktu'), T1b = AT(1, 'tulip'), T2 = AT(2, 'harganya'), T3 = AT(3, 'tukang'), T3b = AT(3, 'tukang', 1), T3c = AT(3, 'ada'), T3d = AT(3, 'ada', 1);
const T4 = AT(4, 'alasannya'), T5 = AT(5, 'tapi'), T6 = AT(6, 'bunganya'), T7 = AT(7, 'tulip'), T7b = AT(7, 'yang'), T8 = AT(8, 'februari'), T8b = AT(8, 'lelang');
const T9 = AT(9, 'nggak'), T10 = AT(10, 'kabarnya'), T10b = AT(10, 'kertas'), T11 = AT(11, 'katanya'), T11b = AT(11, 'tapi'), T12 = AT(12, 'sejarawan'), T12b = AT(12, 'dan'), T12c = AT(12, 'banyak');
const T13 = AT(13, 'cerita'), T14 = AT(14, 'jadi'), END = WORDS[WORDS.length - 1].e + .6;

// 1 — "Tahun 1637": a single tulip shoots up out of its pot, spotlit
SHOTS.push({ start: 0, end: T0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.25 - lt * .05, r: 0 };
  applyCam(ctx, cam, .2); const g = ctx.createRadialGradient(540, 800, 50, 540, 900, 1100); g.addColorStop(0, '#2c5a8a'); g.addColorStop(1, '#0d1630'); ctx.fillStyle = g; ctx.fillRect(-800, -800, 2700, 3600);
  applyCam(ctx, cam, 1);
  ellipse(ctx, 540, 1180, 300, 40); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fill();
  const grow = kf(lt, [[0, .25], [.45, 1.05, backOut], [.6, 1]]);
  drawTulip(ctx, 540, 1050, 2.2 * grow, '#e0392f', Math.sin(t * 2) * .03, 1, '#fff2c4');
  drawPot(ctx, 540, 1180, 1.6, '#c8623a');
  const sa = kf(lt, [[.4, 0], [.6, 1], [1.4, 0]]); sparkle(ctx, 640, 430, 80 * sa, sa); sparkle(ctx, 420, 560, 50 * sa, sa);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; lightShaft(ctx, 540, -100, 200, 700, 1300, .7); ctx.restore();
} });
// 2 — balance: one tulip weighs the same as a whole house
SHOTS.push({ start: T0, end: T1, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.08], [3.6, 1.0]]), r: 0 };
  townBG(ctx, t, cam, { street: 1250 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#c9b48a'; ctx.fillRect(-600, 1250, 2300, 1200);
  const tHouse = AT(0, 'rumah') - T0;
  const drop = kf(lt, [[tHouse - .35, -900], [tHouse, 0, easeIn]]);
  const tilt = lt < tHouse ? -.32 : kf(lt, [[tHouse, -.32], [tHouse + .6, 0, elastic]]);
  rrect(ctx, 520, 600, 40, 1000, 8); fillStroke(ctx, '#c9a14a', 6); circle(ctx, 540, 600, 30); fillStroke(ctx, '#e8c04a', 6);
  ctx.save(); ctx.translate(540, 600); ctx.rotate(tilt);
  rrect(ctx, -420, -14, 840, 28, 14); fillStroke(ctx, '#e8c04a', 6); ctx.restore();
  const L = [540 - Math.cos(tilt) * 400, 600 - Math.sin(tilt) * 400], R = [540 + Math.cos(tilt) * 400, 600 + Math.sin(tilt) * 400];
  for (const [px, py] of [L, R]) { line(ctx, px, py, px - 130, py + 330, 4); line(ctx, px, py, px + 130, py + 330, 4); ctx.beginPath(); ctx.ellipse(px, py + 330, 160, 40, 0, 0, Math.PI); fillStroke(ctx, '#e8c04a', 6); }
  drawTulip(ctx, L[0], L[1] + 330, 1.25, '#e0392f', Math.sin(t * 2) * .04, 1, '#fff2c4');
  if (drop > -900) drawHouse(ctx, R[0], R[1] + 330 + drop, 230, 300, '#b8452f');
  if (lt > tHouse && lt < tHouse + .4) { const k = (lt - tHouse) / .4; puff(ctx, R[0] - 140, R[1] + 320, 60 * (1 + k), t, '#f3efe6', 3, 1 - k); puff(ctx, R[0] + 140, R[1] + 320, 60 * (1 + k), t, '#f3efe6', 5, 1 - k); }
  const eq = kf(lt, [[tHouse + .5, 0], [tHouse + .8, 1, backOut]]); if (eq > 0) text(ctx, '=', 540, 1060, 220 * eq, '#fff', INK, 26, 'Poppins', 700);
} });
// 3 — rich Amsterdam: merchant strolls the canal, coins raining
SHOTS.push({ start: T1, end: T1b, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0] + lt * 30, y: 980 + hh[1], z: 1.02 + lt * .04, r: 0 };
  townBG(ctx, t, cam, { street: 1080 });
  applyCam(ctx, cam, .7); drawCanal(ctx, 1110, t);
  applyCam(ctx, cam, 1);
  const R = rng(9); for (let i = 0; i < 16; i++) { const x = R() * 1100, y = ((lt * 900 + R() * 1900) % 1900) - 100; drawGuilder(ctx, x, y, 34, t * 6 + i); }
  const x = 300 + lt * 120;
  drawStick(ctx, C(MERCH, { x, y: 1900, s: 1000, legs: walkLegs(lt, 8, .35), arms: { L: [.3 - Math.sin(lt * 8) * .3, -.3], R: [2.2, -.4] }, face: { eyes: 'smug', mouth: 'smirk', look: [.6, 0] }, headTilt: -.05,
    prop: (c, k, h) => { if (k === 'R') { circle(c, h[0], h[1] - .06, .07); fillStroke(c, '#c9a14a', .012); text(c, 'ƒ', h[0], h[1] - .05, .07, '#6b4a1a', null, 0, 'Lora', 700); } } }));
} });
// 4 — tulip as a status symbol: everyone gawks
SHOTS.push({ start: T1b, end: T2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.0], [3.3, 1.12]]), r: 0 };
  townBG(ctx, t, cam, { street: 1150 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#c9b48a'; ctx.fillRect(-600, 1150, 2300, 1200);
  for (const [x, i] of [[110, 0], [960, 1]]) drawStick(ctx, C(CROWD[i + 1], { x, y: 1700, s: 640, flip: i ? -1 : 1, face: { eyes: 'wide', mouth: 'o', look: [i ? -.7 : .7, -.5], browUp: 1 }, arms: { L: [.5, -.4], R: [.6, -1.2] } }));
  drawStick(ctx, C(RICH2, { x: 540, y: 1760, s: 860, face: { eyes: 'smug', mouth: 'smirk', look: [0, -.6], browAng: .2 }, arms: { L: [.9, -2.2], R: [2.75, .1] }, headTilt: -.06, prop: tulipIn('#d94f9a', Math.sin(t * 3) * .05, '#fff') }));
  const sa = .6 + Math.sin(t * 9) * .4; sparkle(ctx, 680, 520, 60 * sa, 1); sparkle(ctx, 440, 640, 40 * (1 - sa * .5), 1);
  const bag = kf(lt, [[AT(1, 'tas') - T1b, 0], [AT(1, 'tas') - T1b + .3, 1, backOut]]);
  if (bag > 0) { ctx.save(); ctx.translate(860, 560); ctx.scale(bag, bag); ctx.rotate(.12); rrect(ctx, -90, -60, 180, 130, 22); fillStroke(ctx, '#c0281f', 8); ctx.beginPath(); ctx.arc(0, -60, 55, Math.PI, 0); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); rrect(ctx, -18, -20, 36, 26, 6); fillStroke(ctx, '#e8c04a', 5); ctx.restore(); text(ctx, '=', 760, 560, 110 * bag, '#fff', INK, 14, 'Poppins', 700); }
} });
// 5 — price chart climbs, doubling
SHOTS.push({ start: T2, end: T3, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [4.6, 1.1]]), r: 0 };
  tavernBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawBoard(ctx, 540, 700, 940, 760);
  const pts = [[.05, .05], [.25, .12], [.4, .22], [.55, .4], [.7, .58], [.85, .78], [.97, .96]];
  const tDua = AT(2, 'dua') - T2, tLagi = AT(2, 'naik', 2) - T2;
  const k = kf(lt, [[0, 0], [tDua, .55], [tLagi, .72], [tLagi + .8, 1]], x => x);
  const tip = drawChart(ctx, 540, 700, 820, 620, pts, k);
  const v = Math.round(100 * Math.pow(52, k) / 10) * 10;
  text(ctx, 'ƒ ' + v.toLocaleString('id-ID'), tip[0] - 40, tip[1] - 70, 66, '#fff', INK, 12, 'Poppins', 700, 'right');
  const x2 = kf(lt, [[tDua, 0], [tDua + .3, 1, backOut]]); if (x2 > 0) burst(ctx, 280, 520, 110 * x2, 11, '#ffd23a'), text(ctx, 'x2', 280, 525, 90 * x2, '#c0281f', null, 0, 'Poppins', 700);
  const up = kf(lt, [[tLagi, 0], [tLagi + .3, 1, backOut]]); if (up > 0) { ctx.save(); ctx.translate(820, 330); ctx.scale(up, up); path(ctx, [[0, -90], [70, 0], [28, 0], [28, 80], [-28, 80], [-28, 0], [-70, 0]]); fillStroke(ctx, '#3fa35b', 8); ctx.restore(); }
  drawStick(ctx, C(MERCH, { x: 230, y: 1900, s: 820, face: { eyes: 'wide', mouth: 'grin', look: [.8, -.6], browUp: 1 }, arms: { L: [.3, -.1], R: [2.3, .1] } }));
} });
// 6 — the baker joins in
SHOTS.push({ start: T3, end: T3b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.05 + lt * .06, r: 0 };
  townBG(ctx, t, cam, { street: 1100 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#c9b48a'; ctx.fillRect(-600, 1100, 2300, 1200);
  for (let i = 0; i < 3; i++) { ellipse(ctx, 160 + i * 110, 1180, 60, 34); fillStroke(ctx, '#d89a4a', 6); }
  const x = kf(lt, [[0, -200], [.6, 560, easeOut]]);
  drawStick(ctx, C(BAKER, { x, y: 1880, s: 950, lean: lt < .6 ? .15 : 0, legs: lt < .6 ? walkLegs(lt, 20, .7) : POSE.idle.legs, arms: { L: [.4, -.4], R: [2.7, .05] }, face: { eyes: 'wide', mouth: 'grin', look: [0, -.6] }, prop: tulipIn('#f2b52a', Math.sin(t * 5) * .08) }));
} });
// 7 — the carpenter too
SHOTS.push({ start: T3b, end: T3c, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.1 - lt * .05, r: 0 };
  townBG(ctx, t, cam, { street: 1100, skyTop: '#3f9de0' });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#c9b48a'; ctx.fillRect(-600, 1100, 2300, 1200);
  for (let i = 0; i < 4; i++) { rrect(ctx, 700, 1060 - i * 34, 360, 30, 6); fillStroke(ctx, '#d8a466', 5); }
  const x = kf(lt, [[0, 1300], [.6, 520, easeOut]]);
  drawStick(ctx, C(CARP, { x, y: 1880, s: 950, flip: -1, lean: lt < .6 ? -.15 : 0, legs: lt < .6 ? walkLegs(lt, 20, .7) : POSE.idle.legs, arms: { L: [.5, -.6], R: [2.7, .05] }, face: { eyes: 'wide', mouth: 'grin', look: [0, -.6] }, prop: (c, k, h) => {
    if (k === 'R') drawTulip(c, h[0], h[1] + .02, .0016, '#d94f9a', Math.sin(t * 5) * .08);
    if (k === 'L') { c.save(); c.translate(h[0], h[1]); c.rotate(.5); path(c, [[0, 0], [.32, .02], [.32, .09], [0, .06]]); fillStroke(c, '#d8dde6', .01); rrect(c, -.09, -.01, .1, .08, .02); fillStroke(c, '#9a5a2a', .01); c.restore(); } } }));
} });
// 8 — someone sells the cow
SHOTS.push({ start: T3c, end: T3d, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0] + lt * 40, y: 1000 + hh[1], z: 1.0, r: 0 };
  applyCam(ctx, cam, .08); drawSky(ctx, '#4aaeea', '#e9f6d8');
  applyCam(ctx, cam, .3); ctx.beginPath(); ctx.ellipse(300, 1250, 900, 260, 0, Math.PI, 0); fillStroke(ctx, '#6cc46a', 6); ctx.beginPath(); ctx.ellipse(1000, 1300, 700, 240, 0, Math.PI, 0); fillStroke(ctx, '#58b25a', 6);
  for (let i = 0; i < 5; i++) drawTulip(ctx, 80 + i * 230, 1250, .8, TULIP_COLS[i], Math.sin(t * 2 + i) * .06);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#7ccf6a'; ctx.fillRect(-600, 1250, 2300, 1200);
  const cx = 760 - lt * 260;
  drawCow(ctx, cx, 1560, 1.6, lt, -1);
  rrect(ctx, cx - 120, 1080, 240, 90, 10); fillStroke(ctx, '#fff6dc', 6); text(ctx, 'DIJUAL', cx, 1125, 54, '#c0281f', null, 0, 'Poppins', 700); line(ctx, cx, 1170, cx, 1330, 8);
  drawStick(ctx, C(FARMER, { x: cx - 380, y: 1860, s: 820, flip: -1, legs: walkLegs(lt, 9, .4), arms: { L: [.3, -.2], R: [2.6, .1] }, face: { eyes: 'normal', mouth: 'grin', look: [0, -.5] }, prop: tulipIn('#7a4bc4', Math.sin(t * 4) * .06) }));
} });
// 9 — someone pawns the house
SHOTS.push({ start: T3d, end: T4, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.12], [1.2, 1.0]]), r: 0 };
  applyCam(ctx, cam, .08); drawSky(ctx, '#4aaeea', '#d8f0fb');
  applyCam(ctx, cam, 1); ctx.fillStyle = '#c9b48a'; ctx.fillRect(-600, 1300, 2300, 1200);
  const ts = AT(3, 'gadai') - T3d; const s = kf(lt, [[ts, 3], [ts + .15, 1, easeIn]]);
  drawHouse(ctx, 540, 1300, 640, 700, '#2f63c9', { sign: lt > ts ? '' : '' });
  if (lt > ts && lt < ts + .3) { const k = (lt - ts) / .3; ctx.save(); ctx.globalAlpha = 1 - k; burst(ctx, 540, 950, 380 * (1 + k * .3), 14, '#ffd23a'); ctx.restore(); }
  if (lt > ts) { ctx.save(); ctx.translate(540, 950); ctx.scale(s, s); ctx.rotate(-.18); rrect(ctx, -260, -70, 520, 140, 16); ctx.fillStyle = 'rgba(255,246,220,.92)'; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = '#c0281f'; ctx.stroke(); text(ctx, 'GADAI', 0, 4, 100, '#c0281f', null, 0, 'Poppins', 700); ctx.restore(); }
  drawStick(ctx, C(OWNER, { x: 860, y: 1900, s: 760, flip: -1, face: { eyes: 'normal', mouth: 'grin', look: [.5, -.6] }, arms: { L: [.3, -.1], R: [2.6, .1] }, prop: tulipIn('#f37a2a', Math.sin(t * 4) * .06) }));
} });
// 10 — the neighbour: "masa aku nggak?"
SHOTS.push({ start: T4, end: T5, tr: 'whip', draw(ctx, lt, t) {
  const tMasa = AT(4, 'masa') - T4;
  const hh = handheld(t, 3); const cam = { x: kf(lt, [[tMasa - .3, 540], [tMasa + .2, 740]]) + hh[0], y: kf(lt, [[tMasa - .3, 1000], [tMasa + .2, 800]]) + hh[1], z: kf(lt, [[tMasa - .3, 1.0], [tMasa + .2, 1.6]]), r: 0 };
  townBG(ctx, t, cam, { street: 1150 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#7ccf6a'; ctx.fillRect(-600, 1150, 2300, 1200);
  const jump = Math.abs(Math.sin(lt * 7)) * 60;
  const R = rng(4); for (let i = 0; i < 8; i++) { const a = R() * TAU; const y = 700 - ((lt * 500 + R() * 600) % 600); drawGuilder(ctx, 280 + Math.cos(a) * 140, y, 28, t * 8 + i); }
  drawStick(ctx, C(MERCH, { x: 280, y: 1800 - jump, s: 760, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [2.6 + Math.sin(lt * 14) * .2, .2], R: [2.6 - Math.sin(lt * 14) * .2, .2] }, legs: { L: [.4, -.6], R: [.4, -.6] } }));
  for (let x = -100; x < 1300; x += 90) { rrect(ctx, x, 1420, 50, 300, [20, 20, 0, 0]); fillStroke(ctx, '#f3ead8', 5); }
  rrect(ctx, -100, 1480, 1400, 30, 0); fillStroke(ctx, '#e6dcc6', 5);
  drawStick(ctx, C(CARP, { x: 800, y: 1880, s: 900, flip: -1, face: { eyes: lt > tMasa ? 'half' : 'normal', mouth: 'frown', look: [1, 0], browAng: -.35 }, arms: { L: [.25, -.1], R: [.25, -.1] }, headTilt: .05 }));
  if (lt > tMasa) sweat(ctx, 950, 1060, 40, clamp((lt - tMasa) * 4));
} });
// 11 — "tapi ada satu hal..." — colour drains, the crowd waves paper, not flowers
SHOTS.push({ start: T5, end: T6, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .07, r: 0 };
  townBG(ctx, t, cam, { street: 1150, skyTop: '#3a4f78', skyBot: '#9fb0c4', dark: .35 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#8f8670'; ctx.fillRect(-600, 1150, 2300, 1200);
  for (let i = 0; i < 5; i++) { const o = C(CROWD[i], { x: 90 + i * 225, y: 1750 + (i % 2) * 90, s: 600, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.3, -.1], R: [2.7 + Math.sin(t * 6 + i) * .15, .1] } }); drawStick(ctx, o); const h = handW(o, 'R'); drawPaper(ctx, h[0], h[1] - 60, 120, 150, Math.sin(t * 6 + i) * .15, { lines: 3 }); }
  darkness(ctx, kf(lt, [[0, 0], [2.4, .4]]));
} });
// 12 — "bunganya belum ada": the pot is just dirt
SHOTS.push({ start: T6, end: T7, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.3 + lt * .08, r: 0 };
  applyCam(ctx, cam, .2); ctx.fillStyle = '#141824'; ctx.fillRect(-800, -800, 2700, 3600);
  applyCam(ctx, cam, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; lightShaft(ctx, 540, 0, 200, 700, 1200, .5); ctx.restore();
  ellipse(ctx, 540, 1180, 300, 40); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill();
  drawPot(ctx, 540, 1180, 2.0, '#9a4a2a');
  const q = kf(lt, [[AT(6, 'belum') - T6, 0], [AT(6, 'belum') - T6 + .25, 1, backOut]]);
  qmark(ctx, 540, 720, 300 * q, q);
} });
// 13 — winter: the bulb is still underground
SHOTS.push({ start: T7, end: T7b, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: kf(lt, [[0, 800], [2.6, 1150]]) + hh[1], z: 1.0, r: 0 };
  applyCam(ctx, cam, .1); drawSky(ctx, '#7f9cbf', '#dfe8f2');
  applyCam(ctx, cam, .4); for (let i = 0; i < 6; i++) drawHouse(ctx, -150 + i * 270, 900, 240, 360, '#8a5a50', { dark: .3, lit: .8 });
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#fbfdff'; ctx.fillRect(-600, 900, 2300, 120); ctx.fillStyle = '#5a3a24'; ctx.fillRect(-600, 1020, 2300, 1500);
  const R = rng(2); for (let i = 0; i < 40; i++) { circle(ctx, R() * 1200, 1060 + R() * 1000, 8 + R() * 10); ctx.fillStyle = 'rgba(30,15,8,.35)'; ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.setLineDash([16, 16]); ctx.lineWidth = 5; line(ctx, 540, 1020, 540, 1300, 5, 'rgba(255,255,255,.3)'); ctx.setLineDash([]);
  drawBulb(ctx, 540, 1440, 2.4);
  const ring = .5 + .5 * Math.sin(t * 4); circle(ctx, 540, 1430, 260 + ring * 20); ctx.lineWidth = 8; ctx.strokeStyle = `rgba(255,210,58,${.5 + ring * .3})`; ctx.stroke();
  snowfall(ctx, t);
} });
// 14 — all they hold is a paper promise
SHOTS.push({ start: T7b, end: T8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [2.7, 1.15]]), r: 0 };
  tavernBG(ctx, t, cam, { dark: .2 });
  applyCam(ctx, cam, 1);
  const o = C(MERCH, { x: 300, y: 2050, s: 1250, face: { eyes: 'normal', mouth: 'smile', look: [.8, -.4] }, arms: { L: [.3, -.1], R: [1.7, -.6] } });
  drawStick(ctx, o);
  const h = handW(o, 'R'); const pop = kf(lt, [[0, .6], [.3, 1, backOut]]);
  drawPaper(ctx, h[0] + 20, h[1] - 220, 420 * pop, 540 * pop, .08 + Math.sin(t * 2) * .03, { title: 'JANJI', icon: 'tulip', lines: 2, seal: true });
} });
// 15 — Haarlem tavern, February 1637: the auction opens
SHOTS.push({ start: T8, end: T8b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.0], [3.8, 1.08]]), r: 0 };
  applyCam(ctx, cam, .1); drawSky(ctx, '#5a78a8', '#cfdcea');
  applyCam(ctx, cam, .4); for (let i = 0; i < 6; i++) drawHouse(ctx, -150 + i * 270, 1150, 240, 380, ['#8a4a3a', '#3a5a8a', '#4a7a4a'][i % 3], { dark: .2, lit: .7 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#e8eef6'; ctx.fillRect(-600, 1150, 2300, 1200);
  drawHouse(ctx, 540, 1500, 700, 760, '#7a3a2a', { lit: 1 });
  rrect(ctx, 280, 820, 480, 120, 12); fillStroke(ctx, '#2a1a12', 6); text(ctx, 'HAARLEM', 540, 882, 76, '#f2c230', null, 0, 'Lora', 700);
  snowfall(ctx, t, 50, 7);
} });
// 16 — the auctioneer raises a contract
SHOTS.push({ start: T8b, end: T9, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.05 + lt * .05, r: 0 };
  tavernBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const o = C(OWNER, { x: 540, y: 1500, s: 760, face: { eyes: 'normal', mouth: 'grin', look: [0, .3], browUp: 1 }, arms: { L: [2.6, .1], R: [2.2, -.5] } });
  drawStick(ctx, o); drawTable(ctx, 540, 1380, 900);
  const hl = handW(o, 'L'); drawPaper(ctx, hl[0], hl[1] - 90, 170, 210, -.1, { title: 'TULIP', lines: 3 });
  const hr = handW(o, 'R'); drawGavel(ctx, hr[0], hr[1], 1.1, -.6 + Math.sin(t * 3) * .08);
  for (let i = 0; i < 4; i++) drawStick(ctx, C(CROWD[i], { x: 60 + i * 320, y: 2180, s: 900, face: { eyes: 'normal', mouth: 'flat', look: [0, -.8] }, shadow: false }));
} });
// 17 — nobody bids
SHOTS.push({ start: T9, end: T10, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 1.5); const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1000], [2, 860]]) + hh[1], z: kf(lt, [[0, 1.05], [2, 1.35]]), r: 0 };
  tavernBG(ctx, t, cam, { dark: .35 });
  applyCam(ctx, cam, 1);
  const o = C(OWNER, { x: 540, y: 1500, s: 760, face: { eyes: 'wide', mouth: 'flat', look: [Math.sin(lt * 3) * .8, .3], pupil: .3 }, arms: { L: [2.6, .1], R: [2.2, -.5] } });
  drawStick(ctx, o); drawTable(ctx, 540, 1380, 900);
  const hl = handW(o, 'L'); drawPaper(ctx, hl[0], hl[1] - 90, 170, 210, -.1, { title: 'TULIP', lines: 3 });
  const hr = handW(o, 'R'); drawGavel(ctx, hr[0], hr[1], 1.1, -.6);
  sweat(ctx, 700, 830, 40, clamp(lt * 2)); sweat(ctx, 380, 880, 30, clamp(lt * 2 - 1));
  for (let i = 0; i < 4; i++) drawStick(ctx, C(CROWD[i], { x: 60 + i * 320, y: 2180, s: 900, face: { eyes: 'normal', mouth: 'flat', look: [0, -.8] }, arms: { L: [.1, 0], R: [.1, 0] }, shadow: false }));
  darkness(ctx, .2);
} });
// 18 — the price line crashes
SHOTS.push({ start: T10, end: T10b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 5); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.05, r: Math.sin(t * 2) * .01 };
  tavernBG(ctx, t, cam, { dark: .45 });
  applyCam(ctx, cam, 1);
  drawBoard(ctx, 540, 800, 940, 900);
  const pts = [[.05, .3], [.2, .5], [.35, .75], [.45, .95], [.52, .55], [.62, .3], [.75, .12], [.97, .03]];
  const k = kf(lt, [[0, .4], [2.2, 1]], x => x);
  const tip = drawChart(ctx, 540, 800, 820, 760, pts, k, '#e0392f');
  text(ctx, 'ƒ ' + Math.max(0, Math.round(5200 * (1 - clamp((k - .4) / .6)) ** 3)).toLocaleString('id-ID'), tip[0] + 30, tip[1] - 70, 64, '#fff', INK, 12, 'Poppins', 700, 'left');
  if (k > .45) { const s = clamp((k - .45) * 6); ctx.save(); ctx.translate(820, 360); ctx.scale(s, s); path(ctx, [[0, 90], [70, 0], [28, 0], [28, -80], [-28, -80], [-28, 0], [-70, 0]]); fillStroke(ctx, '#e0392f', 8); ctx.restore(); }
} });
// 19 — worthless paper blows down the street
SHOTS.push({ start: T10b, end: T11, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0] - lt * 30, y: 1000 + hh[1], z: 1.0, r: 0 };
  townBG(ctx, t, cam, { street: 1150, skyTop: '#4a5a78', skyBot: '#aab4c2', dark: .4 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#7a7466'; ctx.fillRect(-600, 1150, 2300, 1200);
  const R = rng(12); for (let i = 0; i < 14; i++) { const sp = 500 + R() * 600; const x = 1300 - ((lt * sp + R() * 1600) % 1700), y = 300 + R() * 1400 + Math.sin(t * 3 + i) * 60; drawPaper(ctx, x, y, 90, 110, t * (2 + R() * 3) + i, { lines: 3 }); }
  for (const [x, i] of [[230, 2], [850, 3]]) drawStick(ctx, C(CROWD[i], { x, y: 1850, s: 700, flip: i === 2 ? 1 : -1, face: { eyes: 'normal', mouth: 'frown', look: [i === 2 ? 1 : -1, 0], browAng: -.3 }, arms: { L: [.6, -.3], R: [1.2, -.2] } }));
  const o = C(MERCH, { x: 540, y: 1980, s: 900, face: { eyes: 'wide', mouth: 'o', browUp: 1, look: [0, -.4] }, arms: { L: [1.5, -.2], R: [1.7, -.4] } });
  drawStick(ctx, o); const h = handW(o, 'R'); drawPaper(ctx, h[0] + 40, h[1] - 80, 190, 230, .2, { title: 'TULIP', lines: 3, stamp: 'NGGAK LAKU', stampA: clamp((lt - .8) * 4) });
} });
// 20 — "katanya ribuan bangkrut" — grey, heads down (told as rumour)
SHOTS.push({ start: T11, end: T11b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.15 - lt * .04, r: 0 };
  townBG(ctx, t, cam, { street: 1150, skyTop: '#2a3040', skyBot: '#5a6070', dark: .65 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#3a3836'; ctx.fillRect(-600, 1150, 2300, 1200);
  for (let i = 0; i < 6; i++) drawStick(ctx, { x: 40 + i * 200, y: 1700 + (i % 2) * 120, s: 600, sil: '#14121a', headTilt: .3, lean: .06, arms: { L: [.1, 0], R: [.1, 0] } });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(200,210,230,.35)'; ctx.lineWidth = 3; const R = rng(8); for (let i = 0; i < 60; i++) { const x = R() * 1200, y = (R() * 2000 + t * 1400) % 2000; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12, y + 50); ctx.stroke(); } ctx.restore();
  const q = kf(lt, [[.3, 0], [.6, 1]]); rrect(ctx, 140, 330, 800, 130, 20); ctx.globalAlpha = q; fillStroke(ctx, 'rgba(255,255,255,.9)', 6); text(ctx, '"katanya..."', 540, 395, 70, '#3a3836', null, 0, 'Lora', 700); ctx.globalAlpha = 1;
} });
// 21 — "tapi di sini bagian anehnya": freeze, colour snaps back, a raised eyebrow
SHOTS.push({ start: T11b, end: T12, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [.3, 1.25, backOut]]), r: 0 };
  applyCam(ctx, cam, .2); const g = ctx.createRadialGradient(540, 800, 50, 540, 900, 1100); g.addColorStop(0, '#f2c230'); g.addColorStop(1, '#e0702a'); ctx.fillStyle = g; ctx.fillRect(-800, -800, 2700, 3600);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(HIST, { x: 540, y: 1900, s: 1250, face: { eyes: 'normal', mouth: 'smirk', browOne: -1, look: [.5, -.2] }, arms: { L: [.9, -2.2], R: [.5, -.2] }, headTilt: -.08 }));
  qmark(ctx, 860, 520, 220, kf(lt, [[.2, 0], [.4, 1]])); flash(ctx, kf(lt, [[0, .8], [.25, 0]]));
} });
// 22 — the historian digs through court records
SHOTS.push({ start: T12, end: T12b, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .05, r: 0 };
  applyCam(ctx, cam, .3); ctx.fillStyle = '#6a4a3a'; ctx.fillRect(-800, -800, 2700, 3600);
  for (let s = 0; s < 4; s++) { rrect(ctx, -100, 300 + s * 300, 1300, 30, 4); fillStroke(ctx, '#4a2c1c', 5); for (let b = 0; b < 14; b++) { rrect(ctx, -80 + b * 90, 300 + s * 300 - 190 - (b % 3) * 20, 70, 190 + (b % 3) * 20, 6); fillStroke(ctx, ['#8a3a2a', '#3a5a8a', '#4a6a3a', '#8a6a2a'][(b + s) % 4], 5); } }
  applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1450, 1100);
  const R = rng(3); for (let i = 0; i < 6; i++) drawPaper(ctx, 200 + i * 130, 1400 - (i % 2) * 20, 160, 200, (R() - .5) * .5, { lines: 4 });
  const o = C(HIST, { x: 540, y: 1430, s: 700, face: { eyes: 'normal', mouth: 'flat', look: [Math.sin(lt * 4) * .7, .6], browAng: -.15 }, arms: { L: [1.0, -.8], R: [1.0, -.8] } });
  drawStick(ctx, o);
} });
// 23 — almost nobody ruined: magnifier sweeps, ticks pop
SHOTS.push({ start: T12b, end: T12c, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(-600, -600, 2300, 3200);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? 'rgba(0,0,0,.08)' : 'rgba(255,220,170,.06)'; ctx.fillRect(-600, i * 330, 2300, 330); }
  const cells = [[300, 560], [780, 560], [300, 1000], [780, 1000], [300, 1500], [780, 1500]];
  cells.forEach(([x, y], i) => { drawPaper(ctx, x, y, 360, 400, (i % 2 ? .04 : -.04), { lines: 5 }); checkmark(ctx, x + 120, y + 130, 1.4, (lt - .3 - i * .35) * 4); });
  const k = clamp(lt / 2.6); const mx = 300 + Math.sin(k * Math.PI * 3) * 240 + 240, my = 500 + k * 1000;
  drawMagnifier(ctx, mx, my, 150);
} });
// 24 — contract cancelled for a small fine
SHOTS.push({ start: T12c, end: T13, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .04, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(-600, -600, 2300, 3200);
  const ts = AT(12, 'dibatalkan') - T12c, tc = AT(12, 'denda') - T12c;
  const s = kf(lt, [[ts, 2.5], [ts + .15, 1, easeIn]]);
  drawPaper(ctx, 540, 780, 640, 820, -.03, { title: 'KONTRAK', icon: 'tulip', lines: 3, seal: true });
  if (lt > ts) { ctx.save(); ctx.translate(540, 1020); ctx.scale(s, s); ctx.rotate(-.2); rrect(ctx, -250, -75, 500, 150, 16); ctx.lineWidth = 16; ctx.strokeStyle = '#c0281f'; ctx.stroke(); text(ctx, 'BATAL', 0, 5, 110, '#c0281f', null, 0, 'Poppins', 700); ctx.restore(); }
  const cy = kf(lt, [[tc, -100], [tc + .35, 1180, easeIn], [tc + .55, 1130, easeOut], [tc + .7, 1180, easeIn]]);
  if (lt > tc) drawGuilder(ctx, 820, cy, 46, lt * 14);
} });
// 25 — the scary pamphlet: a crier frightens the crowd
SHOTS.push({ start: T13, end: T14, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: kf(lt, [[0, 1.0], [4.8, 1.18]]), r: 0 };
  townBG(ctx, t, cam, { street: 1150, skyTop: '#4a3a5a', skyBot: '#c8a8a0', dark: .25 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#9a8a70'; ctx.fillRect(-600, 1150, 2300, 1200);
  rrect(ctx, 340, 1350, 400, 200, 8); fillStroke(ctx, '#9a5a2a', 6);
  const o = C(OWNER, { x: 540, y: 1360, s: 640, face: { eyes: 'wide', mouth: 'teeth', browAng: .3, look: [0, .4] }, arms: { L: [2.7, .05], R: [1.6, -.6] }, hatCol: '#1b1820' });
  drawStick(ctx, o); const h = handW(o, 'L'); drawPaper(ctx, h[0] - 10, h[1] - 170, 300, 380, -.06 + Math.sin(t * 5) * .04, { title: 'AWAS!', icon: 'skull', lines: 0 });
  for (let i = 0; i < 4; i++) { const x = [80, 280, 800, 1000][i]; drawStick(ctx, C(CROWD[i], { x, y: 1950, s: 700, flip: i < 2 ? 1 : -1, face: { eyes: 'wide', mouth: 'o', browUp: 1, look: [i < 2 ? .6 : -.6, -.6] }, arms: { L: [.7, -1.6], R: [.7, -1.6] }, bob: Math.sin(t * 30 + i) * .004 })); sweat(ctx, x + (i < 2 ? 130 : -130), 1350, 28, 1); }
} });
// 26 — "yang paling cepat menyebar... ceritanya": pamphlets fly over every roof
SHOTS.push({ start: T14, end: END, tr: 'cut', draw(ctx, lt, t) {
  const tc = AT(14, 'ceritanya') - T14;
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1000], [tc, 760]]) + hh[1], z: kf(lt, [[0, 1.0], [tc, .9], [tc + .3, 1.15, backOut]]), r: 0 };
  townBG(ctx, t, cam, { street: 1200, skyTop: '#3a5a9a', skyBot: '#f0c8a0', lit: .8 });
  applyCam(ctx, cam, 1); ctx.fillStyle = '#c9b48a'; ctx.fillRect(-600, 1200, 2300, 1200);
  const n = Math.floor(clamp(lt / tc) * 30) + 2; const R = rng(21);
  for (let i = 0; i < n; i++) { const a = R() * TAU, sp = 300 + R() * 500; const age = lt - i * tc / 30; const x = 540 + Math.cos(a) * sp * age * .9, y = 1100 + Math.sin(a) * sp * age * .6 - age * 200; drawPaper(ctx, x, y, 110, 140, t * 3 + i, { icon: 'skull', lines: 0 }); }
  const s = kf(lt, [[tc, 0], [tc + .25, 1, backOut]]);
  if (s > 0) { burst(ctx, 540, 700, 360 * s, 14, '#ffd23a'); drawPaper(ctx, 540, 700, 360 * s, 440 * s, -.05, { title: 'CERITA', icon: 'skull', lines: 0 }); }
} });
