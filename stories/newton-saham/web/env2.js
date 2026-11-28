// ---------- Dutch 1630s props for "Demam Tulip 1637" ----------
const TULIP_COLS = ['#e0392f', '#f2b52a', '#d94f9a', '#7a4bc4', '#f37a2a'];
function drawTulip(ctx, x, y, s, col = '#e0392f', sway = 0, open = 1, stripe = null) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(sway);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(8, -90, 0, -180); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#3fa35b'; ctx.stroke();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(sd * 70, -60, sd * 30, -120); ctx.quadraticCurveTo(sd * 22, -50, 0, -20); fillStroke(ctx, '#4cb866', 5); }
  ctx.translate(0, -185);
  const o = 1 + (open - 1) * .5;
  const cup = () => { ctx.beginPath(); ctx.moveTo(-42 * o, -70); ctx.lineTo(-22 * o, -40); ctx.lineTo(0, -78); ctx.lineTo(22 * o, -40); ctx.lineTo(42 * o, -70); ctx.quadraticCurveTo(52 * o, 10, 0, 12); ctx.quadraticCurveTo(-52 * o, 10, -42 * o, -70); ctx.closePath(); };
  cup(); ctx.fillStyle = col; ctx.fill();
  ctx.save(); cup(); ctx.clip();
  if (stripe) { ctx.fillStyle = stripe; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.ellipse(i * 14, -20, 4, 60, i * .08, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = 'rgba(40,0,30,.2)'; ctx.fillRect(10, -90, 60, 110); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-30, -60, 10, 50);
  ctx.restore(); cup(); fillStroke(ctx, null, 6);
  ctx.restore();
}
function drawPot(ctx, x, y, s, col = '#c8623a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-70, -110); ctx.lineTo(70, -110); ctx.lineTo(52, 0); ctx.lineTo(-52, 0); ctx.closePath(); fillStroke(ctx, col, 6);
  ctx.fillStyle = 'rgba(40,10,0,.2)'; ctx.fillRect(15, -105, 45, 100);
  rrect(ctx, -80, -130, 160, 30, 8); fillStroke(ctx, col, 6);
  ellipse(ctx, 0, -128, 66, 10); fillStroke(ctx, '#4a2e1c', 4);
  ctx.restore();
}
// Dutch stepped-gable canal house
function drawHouse(ctx, x, y, w, h, col = '#b8452f', o = {}) {
  const step = w / 6, gh = w * .55;
  const pts = [[x - w / 2, y], [x - w / 2, y - h], [x - w / 2 + step, y - h], [x - w / 2 + step, y - h - gh / 3], [x - w / 2 + 2 * step, y - h - gh / 3], [x - w / 2 + 2 * step, y - h - gh * 2 / 3], [x - step, y - h - gh * 2 / 3], [x - step, y - h - gh], [x + step, y - h - gh], [x + step, y - h - gh * 2 / 3], [x + w / 2 - 2 * step, y - h - gh * 2 / 3], [x + w / 2 - 2 * step, y - h - gh / 3], [x + w / 2 - step, y - h - gh / 3], [x + w / 2 - step, y - h], [x + w / 2, y - h], [x + w / 2, y]];
  path(ctx, pts); fillStroke(ctx, o.dark ? mix(col, '#101018', o.dark) : col, Math.max(3, w * .025));
  ctx.save(); path(ctx, pts); ctx.clip(); ctx.fillStyle = 'rgba(30,10,30,.18)'; ctx.fillRect(x + w * .18, y - h - gh, w, h + gh); ctx.restore();
  const lit = o.lit || 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const wx = x - w * .28 + c * w * .36, wy = y - h + h * .12 + r * h * .27;
    rrect(ctx, wx, wy, w * .2, h * .17, 3); fillStroke(ctx, lit ? mix('#cfe6f2', '#ffd36a', lit) : '#cfe6f2', Math.max(2, w * .018));
    line(ctx, wx + w * .1, wy, wx + w * .1, wy + h * .17, Math.max(2, w * .012));
  }
  rrect(ctx, x - w * .1, y - h * .2, w * .2, h * .2, [w * .1, w * .1, 0, 0]); fillStroke(ctx, '#4a2c1c', Math.max(2, w * .02));
  if (o.sign) { rrect(ctx, x - w * .42, y - h * .55, w * .84, h * .2, 6); fillStroke(ctx, '#fff6dc', 5); text(ctx, o.sign, x, y - h * .45, h * .11, '#c0281f', null, 0, 'Poppins', 700); }
}
function drawCanal(ctx, y, t, x0 = -600, x1 = 1680) {
  const g = ctx.createLinearGradient(0, y, 0, y + 600); g.addColorStop(0, '#3b8fb0'); g.addColorStop(1, '#1f5f80');
  ctx.fillStyle = g; ctx.fillRect(x0, y, x1 - x0, 1400);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4;
  for (let i = 0; i < 14; i++) { const yy = y + 30 + i * 45; const off = (t * 40 + i * 70) % 300; ctx.beginPath(); for (let xx = x0 - 300 + off; xx < x1; xx += 300) { ctx.moveTo(xx, yy); ctx.lineTo(xx + 90, yy); } ctx.stroke(); }
  rrect(ctx, x0, y - 30, x1 - x0, 34, 0); fillStroke(ctx, '#8a8f99', 4);
}
function townBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.skyTop || '#4aaeea', o.skyBot || '#d8f0fb');
  applyCam(ctx, cam, .14); drawCloud(ctx, 200 + t * 6, 260, 110, 1); drawCloud(ctx, 850 + t * 4, 180, 80, 2);
  applyCam(ctx, cam, .4);
  const cols = ['#b8452f', '#2f63c9', '#3fa35b', '#c9862a', '#7a4bc4', '#b8452f', '#2a3f8f'];
  for (let i = 0; i < 7; i++) drawHouse(ctx, -260 + i * 270, o.street || 1000, 250, 420 + (i % 3) * 60, cols[i], { dark: o.dark || 0, lit: o.lit || 0 });
  applyCam(ctx, cam, 1);
}
function drawGuilder(ctx, x, y, r, rot = 0, sym = '£') {
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#f2c230', r * .12); circle(ctx, 0, 0, r * .72); fillStroke(ctx, '#ffd84a', r * .06);
  text(ctx, sym, 0, r * .05, r * 1.1, '#a8761a', null, 0, 'Lora', 700); ctx.restore();
}
// contract / pamphlet paper
function drawPaper(ctx, x, y, w, h, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); fillStroke(ctx, o.col || '#f4e6c4', Math.max(3, w * .02));
  ctx.fillStyle = 'rgba(120,80,30,.15)'; ctx.fillRect(w * .15, -h / 2 + 4, w * .33, h - 8);
  if (o.title) text(ctx, o.title, 0, -h * .33, h * .11, '#5a2e16', null, 0, 'Lora', 700);
  if (o.icon === 'tulip') drawTulip(ctx, 0, h * .3, h * .0022, '#e0392f');
  if (o.icon === 'skull') { circle(ctx, 0, h * .02, w * .2); fillStroke(ctx, '#fff', 4); ctx.fillStyle = INK; circle(ctx, -w * .07, 0, w * .05); ctx.fill(); circle(ctx, w * .07, 0, w * .05); ctx.fill(); rrect(ctx, -w * .06, h * .1, w * .12, h * .03, 4); ctx.fill(); drawTulip(ctx, w * .26, h * .38, h * .0016, '#1b1820'); }
  const lines = o.lines == null ? 4 : o.lines;
  for (let i = 0; i < lines; i++) line(ctx, -w * .35, h * (.0 + i * .08) + (o.icon ? h * .3 : 0), w * (.35 - (i % 2) * .1), h * (.0 + i * .08) + (o.icon ? h * .3 : 0), Math.max(2, h * .012), 'rgba(90,46,22,.55)');
  if (o.seal) { circle(ctx, w * .3, h * .38, w * .09); fillStroke(ctx, '#c0281f', 3); }
  if (o.stamp) { ctx.save(); ctx.rotate(-.25); ctx.globalAlpha = o.stampA == null ? 1 : o.stampA; rrect(ctx, -w * .42, -h * .1, w * .84, h * .2, 8); ctx.lineWidth = 8; ctx.strokeStyle = o.stampCol || '#c0281f'; ctx.stroke(); text(ctx, o.stamp, 0, 0, h * .12, o.stampCol || '#c0281f', null, 0, 'Poppins', 700); ctx.restore(); }
  ctx.restore();
}
function drawBoard(ctx, x, y, w, h) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, 14); fillStroke(ctx, '#2f4a3a', 8);
  rrect(ctx, x - w / 2 + 16, y - h / 2 + 16, w - 32, h - 32, 8); ctx.lineWidth = 6; ctx.strokeStyle = '#8a5a2c'; ctx.stroke();
}
// price line on a board; k = 0..1 drawn amount, pts in board-local 0..1
function drawChart(ctx, x, y, w, h, pts, k, col = '#ffd23a') {
  const P = pts.map(([u, v]) => [x - w / 2 + u * w, y + h / 2 - v * h]);
  const n = (P.length - 1) * clamp(k); const i = Math.floor(n), f = n - i;
  ctx.beginPath(); ctx.moveTo(...P[0]); for (let j = 1; j <= i; j++) ctx.lineTo(...P[j]);
  let tip = P[i]; if (i < P.length - 1) { tip = [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)]; ctx.lineTo(...tip); }
  ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke();
  circle(ctx, tip[0], tip[1], 20); fillStroke(ctx, '#fff', 6);
  return tip;
}
function drawCow(ctx, x, y, s, t = 0, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  for (const lx of [-70, -40, 40, 70]) { line(ctx, lx, -60, lx + Math.sin(t * 9 + lx) * 8, 0, 14); }
  ellipse(ctx, 0, -100, 110, 60); fillStroke(ctx, '#fbfaf6', 6);
  ctx.save(); ellipse(ctx, 0, -100, 110, 60); ctx.clip(); ctx.fillStyle = INK; ellipse(ctx, -30, -120, 30, 22); ctx.fill(); ellipse(ctx, 50, -80, 26, 20); ctx.fill(); ctx.restore();
  ellipse(ctx, 120, -140, 45, 38); fillStroke(ctx, '#fbfaf6', 6); ellipse(ctx, 150, -125, 26, 20); fillStroke(ctx, '#f2a7b0', 5);
  circle(ctx, 112, -152, 7); ctx.fillStyle = INK; ctx.fill();
  line(ctx, 100, -175, 90, -195, 8); line(ctx, 135, -175, 145, -195, 8);
  ctx.restore();
}
function drawTable(ctx, x, y, w) {
  rrect(ctx, x - w / 2, y - 30, w, 40, 8); fillStroke(ctx, '#9a5a2a', 6);
  for (const lx of [x - w * .42, x + w * .42]) { rrect(ctx, lx - 14, y + 10, 28, 220, 4); fillStroke(ctx, '#7a4521', 5); }
}
function drawGavel(ctx, x, y, s, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  rrect(ctx, -8, -10, 16, 150, 6); fillStroke(ctx, '#7a4521', 5);
  rrect(ctx, -55, -40, 110, 50, 12); fillStroke(ctx, '#9a5a2a', 6);
  ctx.restore();
}
function tavernBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .3);
  ctx.fillStyle = mix('#7a4a2c', '#120a0c', o.dark || 0); ctx.fillRect(-600, -600, 2300, 3200);
  for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? 'rgba(0,0,0,.12)' : 'rgba(255,220,170,.05)'; ctx.fillRect(-600 + i * 200, -600, 200, 3200); }
  for (const bx of [-200, 400, 1000]) { rrect(ctx, bx, -600, 70, 3200, 0); fillStroke(ctx, '#4a2c1c', 5); }
  rrect(ctx, 330, 300, 420, 300, 10); fillStroke(ctx, mix('#9fd0ee', '#0a1430', o.dark || 0), 8); line(ctx, 540, 300, 540, 600, 8); line(ctx, 330, 450, 750, 450, 8);
  applyCam(ctx, cam, .6); drawLantern(ctx, 200, 260, 1.2, 1 - (o.dark || 0) * .6, t); drawLantern(ctx, 880, 240, 1.2, 1 - (o.dark || 0) * .6, t);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = mix('#5a3420', '#0a0608', o.dark || 0); ctx.fillRect(-600, 1350, 2300, 1200);
}
function snowfall(ctx, t, n = 70, seed = 4) {
  const R = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff';
  for (let i = 0; i < n; i++) { const x = (R() * 1200 + Math.sin(t * 1.3 + i) * 30) % 1200 - 60, y = (R() * 2100 + t * (90 + R() * 80)) % 2100 - 90; circle(ctx, x, y, 5 + R() * 7); ctx.fill(); }
  ctx.restore();
}
function drawBulb(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = -3; i <= 3; i++) line(ctx, i * 10, 40, i * 16, 80 + (i % 2) * 15, 4, '#d8c9a8');
  ctx.beginPath(); ctx.moveTo(0, -80); ctx.quadraticCurveTo(70, -10, 50, 30); ctx.quadraticCurveTo(0, 60, -50, 30); ctx.quadraticCurveTo(-70, -10, 0, -80); fillStroke(ctx, '#c89a6a', 6);
  ctx.fillStyle = 'rgba(80,40,20,.22)'; ctx.beginPath(); ctx.moveTo(0, -80); ctx.quadraticCurveTo(70, -10, 50, 30); ctx.quadraticCurveTo(25, 45, 10, 45); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawMagnifier(ctx, x, y, r, ang = .7) {
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.rotate(ang); rrect(ctx, -12, r, 24, r * 1.2, 10); fillStroke(ctx, '#4a2c1c', 6); ctx.restore();
  circle(ctx, 0, 0, r); ctx.fillStyle = 'rgba(200,235,255,.25)'; ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a14a'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * .75, 3.6, 4.4); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
  ctx.restore();
}
function checkmark(ctx, x, y, s, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * backOut(clamp(k)), s * backOut(clamp(k)));
  circle(ctx, 0, 0, 40); fillStroke(ctx, '#3fa35b', 6); ctx.beginPath(); ctx.moveTo(-18, 2); ctx.lineTo(-4, 16); ctx.lineTo(20, -14); ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore();
}
function qmark(ctx, x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; text(ctx, '?', x, y, s, '#ffd23a', INK, s * .12, 'Poppins', 700); ctx.restore(); }
function flash(ctx, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ---------- Newton / London 1720 props ----------
function drawApple(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(0, -r * .7); ctx.bezierCurveTo(r * 1.2, -r * 1.3, r * 1.4, r * .6, 0, r); ctx.bezierCurveTo(-r * 1.4, r * .6, -r * 1.2, -r * 1.3, 0, -r * .7); fillStroke(ctx, '#e0392f', r * .12);
  line(ctx, 0, -r * .7, r * .15, -r * 1.2, r * .12, '#5a3a1a'); ellipse(ctx, r * .45, -r * 1.05, r * .35, r * .15, -.4); fillStroke(ctx, '#4cb866', r * .08);
  ellipse(ctx, -r * .4, -r * .2, r * .18, r * .3, .3); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); ctx.restore();
}
function drawTelescope(ctx, x, y, s, ang = -.6) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, 0, 0, -60, 160, 10); line(ctx, 0, 0, 60, 160, 10); line(ctx, 0, 0, 0, 170, 10);
  ctx.rotate(ang); rrect(ctx, -140, -24, 300, 48, 10); fillStroke(ctx, '#c9a14a', 7); rrect(ctx, 150, -32, 40, 64, 8); fillStroke(ctx, '#8a6a2a', 7); rrect(ctx, -170, -16, 40, 32, 6); fillStroke(ctx, '#8a6a2a', 6);
  ctx.restore();
}
function starsBG(ctx, t, n = 80, seed = 5) {
  const R = rng(seed); for (let i = 0; i < n; i++) { const x = R() * 1400 - 160, y = R() * 1300 - 200, r = 2 + R() * 4, tw = .5 + .5 * Math.sin(t * 3 + i); circle(ctx, x, y, r * (.7 + tw * .5)); ctx.fillStyle = `rgba(255,250,220,${.5 + tw * .5})`; ctx.fill(); }
}
function drawGrave(ctx, x, y, s, label) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-120, -220); ctx.arc(0, -220, 120, Math.PI, 0); ctx.lineTo(120, 0); ctx.closePath(); fillStroke(ctx, '#a8acb4', 8);
  ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(40, -330, 80, 330);
  if (label) text(ctx, label, 0, -230, 50, '#4a4e56', null, 0, 'Lora', 700);
  ctx.restore();
}
function drawBook(ctx, x, y, w, h, rot = 0, title = '') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, 10); fillStroke(ctx, '#7a2a2a', 7); rrect(ctx, -w / 2, -h / 2, w * .12, h, [10, 0, 0, 10]); fillStroke(ctx, '#5a1a1a', 6);
  if (title) text(ctx, title, w * .06, -h * .2, h * .1, '#f2c230', null, 0, 'Lora', 700);
  ctx.restore();
}
function speech(ctx, x, y, w, h, str, a = 1, size = 44) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(.6 + .4 * backOut(clamp(a)), .6 + .4 * backOut(clamp(a)));
  rrect(ctx, -w / 2, -h / 2, w, h, 26); ctx.moveTo(-20, h / 2 - 2); ctx.lineTo(-50, h / 2 + 45); ctx.lineTo(20, h / 2 - 2); fillStroke(ctx, '#fff', 6);
  text(ctx, str, 0, 0, size, INK, null, 0, 'Poppins', 700); ctx.restore();
}
