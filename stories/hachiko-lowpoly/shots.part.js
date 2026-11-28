// ================= "Hachiko" reel v2: the skill's station + dog, a walking dog rig, a street, more people and moving cameras =================
GL['!'] = ['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'];
const nw = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const AT = (li, w, k = 0) => WORDS.filter(x => x.line === li && nw(x.w) === w)[k].s;
const LS = li => WORDS.find(x => x.line === li).s;
const END = WORDS[WORDS.length - 1].e + 1.2;
const out = document.getElementById('out'), og = out.getContext('2d'); og.imageSmoothingEnabled = false;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const k01 = (a, b, x) => ease(clamp((x - a) / (b - a), 0, 1));
const M2 = { black: lam({ color: 0x1c1c1e }), red: lam({ color: 0xc0281f }), bronze: lam({ color: 0x8a6a3a, emissive: 0x1a1006 }), stone: lam({ map: T.concrete, color: 0xc8c0b0 }), bark: lam({ color: 0x5a3a24 }), sakura: lam({ color: 0xf0a8b8 }), stick: lam({ color: 0x8a6a3a }), rock: lam({ color: 0x7a7468 }), note: lam({ color: 0xf0eadb }) };
const cyl = (p, rt, rb, h, seg, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); p.add(o); return o; };
// one look for every scene: warm dusk fog like the skill's station
const LOOK = { eve: [0x4a3426, 1.7, 1.35, 5], night: [0x0e1424, .55, .25, 9], grey: [0x46484e, 1.2, .5, 5], day: [0x6a5a48, 2.0, 1.4, 3] };
const SKYT = { eve: T.sky, night: tex(16, 32, g => { for (let y = 0; y < 32; y++) for (let x = 0; x < 16; x++) px(g, x, y, col(0x141a3a, .9 + rnd() * .15)); for (let k = 0; k < 6; k++) px(g, rnd() * 16 | 0, rnd() * 22 | 0, col(0xfff6d0)); }), grey: tex(16, 32, g => noise(g, 0, 0, 16, 32, 0x8a8e96, .05)), day: tex(16, 32, g => { const st = [0xffe2a0, 0xf8d08a, 0xe8b880, 0xc8a080]; for (let y = 0; y < 32; y++) for (let x = 0; x < 16; x++) px(g, x, y, col(st[clamp(3 - (y / 8 | 0), 0, 3)])); }) };
for (const k in SKYT) SKYT[k].colorSpace = THREE.SRGBColorSpace;
// handheld camera: from a to b ([px,py,pz,tx,ty,tz]) with ease, plus a small drift
let CAM_MIN = 0;   // station shots keep the camera at least this far from what it looks at (the dog is ~1.3 m tall)
function camMove(t, a, b, k, shake = 1) { const c = a.map((v, i) => lerp(v, b[i], k)); { const d = Math.hypot(c[0] - c[3], c[1] - c[4], c[2] - c[5]); if (d < CAM_MIN) { const f = CAM_MIN / d; for (let i = 0; i < 3; i++) c[i] = c[i + 3] + (c[i] - c[i + 3]) * f; } } const s = .012 * shake; camera.position.set(c[0] + Math.sin(t * 1.7) * s, c[1] + Math.sin(t * 2.3 + 1) * s, c[2] + Math.sin(t * 1.3 + 2) * s); camera.lookAt(c[3] + Math.sin(t * 1.1) * s * .6, c[4] + Math.sin(t * 1.9) * s * .6, c[5]); }
function orbit(t, cx, cy, cz, r, h, a0, a1, k, ty) { const a = lerp(a0, a1, k); r = Math.max(r, CAM_MIN); camera.position.set(cx + Math.sin(a) * r, h + Math.sin(t * 2) * .01, cz + Math.cos(a) * r); camera.lookAt(cx, ty, cz); }

// ---- people
function faceTex(kind) {
  return tex(16, 16, g => {
    noise(g, 0, 0, 16, 16, 0xf2c8a0, .03); const E = 0x1a1210, eyes = (y, h = 2) => { px(g, 4, y, col(E), 2, h); px(g, 10, y, col(E), 2, h); };
    if (kind === 'ueno') { px(g, 2, 5, col(E), 6, 1); px(g, 9, 5, col(E), 6, 1); px(g, 2, 5, col(E), 1, 3); px(g, 7, 5, col(E), 1, 3); px(g, 9, 5, col(E), 1, 3); px(g, 14, 5, col(E), 1, 3); px(g, 2, 8, col(E), 6, 1); px(g, 9, 8, col(E), 6, 1); px(g, 4, 6, col(E), 2, 2); px(g, 11, 6, col(E), 2, 2); px(g, 5, 11, col(E), 6, 1); px(g, 4, 10, col(E)); px(g, 11, 10, col(E)); px(g, 5, 13, col(0x8a8a8a), 6, 1); }
    else if (kind === 'angry') { eyes(6); px(g, 3, 4, col(E), 3, 1); px(g, 10, 4, col(E), 3, 1); px(g, 5, 4, col(E)); px(g, 10, 5, col(E)); px(g, 6, 11, col(0x5a1e24), 4, 2); }
    else if (kind === 'grin') { eyes(6); px(g, 4, 10, col(0x5a1e24), 8, 2); px(g, 4, 10, col(0xffffff), 8, 1); }
    else { eyes(6); px(g, 6, 11, col(E), 4, 1); }
  });
}
const FACE = { ueno: lam({ map: faceTex('ueno') }), angry: lam({ map: faceTex('angry') }), plain: lam({ map: faceTex('plain') }), grin: lam({ map: faceTex('grin') }) };
function person(p, o = {}) {
  const g = new THREE.Group(); p.add(g); g.visible = false;
  const shirt = o.mat || lam({ color: o.shirt || 0x3a3a44 }), pants = o.mat || lam({ color: o.pants || 0x2a2a30 }), skin = o.mat || lam({ color: 0xf2c8a0 }), shoe = o.mat || M2.black;
  const L_ = {}, A = {};
  for (const s of [-1, 1]) { const lg = new THREE.Group(); lg.position.set(s * .1, .62, 0); g.add(lg); box(lg, .15, .62, .17, pants, 0, -.31, 0); box(lg, .16, .07, .26, shoe, 0, -.6, .04); L_[s] = lg; }
  box(g, .44, .55, .26, shirt, 0, .9, 0);
  if (o.tie && !o.mat) box(g, .06, .3, .01, M2.red, 0, .98, .135);
  for (const s of [-1, 1]) { const ar = new THREE.Group(); ar.position.set(s * .29, 1.13, 0); g.add(ar); box(ar, .13, .5, .14, shirt, 0, -.24, 0); box(ar, .11, .1, .12, skin, 0, -.53, 0); A[s] = ar; }
  const hd = new THREE.Group(); hd.position.set(0, 1.42, 0); g.add(hd);
  hd.add(new THREE.Mesh(new THREE.BoxGeometry(.34, .36, .32), o.mat ? o.mat : [skin, skin, skin, skin, FACE[o.face || 'plain'], skin]));
  const hc = o.mat || lam({ color: o.hatCol || 0x3a2a20 });
  if (o.hat === 'fedora') { box(hd, .5, .03, .48, hc, 0, .19, 0); box(hd, .32, .14, .3, hc, 0, .27, 0); }
  else if (o.hat === 'cap') { box(hd, .36, .1, .34, hc, 0, .22, 0); box(hd, .3, .03, .16, hc, 0, .17, .22); }
  else box(hd, .36, .08, .34, o.mat || lam({ color: o.hair || 0x2a1a12 }), 0, .2, -.01);
  if (o.prop === 'broom') { cyl(A[1], .025, .025, 1.3, 5, M2.stick, 0, -.55, .35, Math.PI / 2 - .3); box(A[1], .3, .18, .06, lam({ color: 0xc8a860 }), 0, -.75, .95, -.3); }
  if (o.prop === 'stick') cyl(A[1], .03, .03, .9, 5, M2.stick, 0, -.55, .3, Math.PI / 2 - .4);
  if (o.prop === 'note') box(A[-1], .16, .02, .22, M2.note, 0, -.58, .1);
  if (o.scale) g.scale.setScalar(o.scale);
  return { g, L: L_, A, head: hd };
}
function pose(P, t, kind, ph = 0) {
  P.L[-1].rotation.set(0, 0, 0); P.L[1].rotation.set(0, 0, 0); P.A[-1].rotation.set(0, 0, -.06); P.A[1].rotation.set(0, 0, .06); P.g.position.y = 0; P.head.rotation.set(0, 0, 0);
  const s = Math.sin(t * 7 + ph);
  if (kind === 'walk') { P.L[-1].rotation.x = s * .5; P.L[1].rotation.x = -s * .5; P.A[-1].rotation.x = -s * .5; P.A[1].rotation.x = s * .5; P.g.position.y = Math.abs(Math.cos(t * 7 + ph)) * .03; }
  if (kind === 'pat') { P.A[-1].rotation.set(-.8 - .12 * Math.sin(t * 6), 0, -.1); P.head.rotation.x = .35; }
  if (kind === 'broom') { const w = Math.sin(t * 9); P.A[1].rotation.set(-.9 + w * .6, 0, .2); P.A[-1].rotation.set(-.9 + w * .6, 0, -.2); P.head.rotation.x = .25; P.L[1].rotation.x = -.3; }
  if (kind === 'throw') { const c = (t * 1.25 + ph) % 1; P.A[1].rotation.set(c < .6 ? lerp(-.3, -2.8, c / .6) : lerp(-2.8, -.6, (c - .6) / .4), 0, .1); P.L[-1].rotation.x = -.3; }
  if (kind === 'hit') { const c = (t * 1.6 + ph) % 1; P.A[1].rotation.set(c < .7 ? lerp(-1.0, -2.9, c / .7) : lerp(-2.9, -.7, (c - .7) / .3), 0, .1); P.head.rotation.x = .3; }
  if (kind === 'write') { P.A[-1].rotation.set(-1.2, 0, .2); P.A[1].rotation.set(-1.1 + Math.sin(t * 14) * .08, 0, -.2); P.head.rotation.x = .45; P.L[-1].rotation.x = -1.3; P.L[1].rotation.x = -.2; P.g.position.y = -.25; }
  if (kind === 'point') { P.A[1].rotation.set(-1.6, 0, .1); P.A[-1].rotation.set(-2.6, 0, -.2); }
}
// ---- a standing, walking Akita in the same style (the skill's dog only sits)
function walkDog(parent) {
  const g = new THREE.Group(); parent.add(g); g.visible = false;
  const body = new THREE.Group(); body.position.y = .55; g.add(body);
  box(body, .34, .32, .78, F.cream, 0, 0, 0); box(body, .3, .06, .72, F.tan, 0, .17, -.02); box(body, .26, .2, .5, F.white, 0, -.1, .05);
  const legs = [];
  for (const [x, z] of [[-.11, .28], [.11, .28], [-.11, -.28], [.11, -.28]]) { const lg = new THREE.Group(); lg.position.set(x, -.08, z); body.add(lg); box(lg, .11, .44, .12, F.cream, 0, -.22, 0); box(lg, .12, .07, .16, F.white, 0, -.44, .03); legs.push(lg); }
  const neck = new THREE.Group(); neck.position.set(0, .12, .38); body.add(neck); frustum(neck, .26, .3, .26, .9, F.cream, 0, .1, 0, -.5);
  const hd = head.clone(true); hd.position.set(0, .18, .12); hd.rotation.set(0, 0, 0); hd.traverse(o => { if (o.isMesh && o.material === snowMat) o.visible = false; }); hd.scale.setScalar(.85); neck.add(hd);
  const tl = tail.clone(true); tl.position.set(0, .2, -.42); body.add(tl);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.45, 8), basic({ color: 0, transparent: true, opacity: .3, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .006; sh.scale.set(.7, 1.3, 1); g.add(sh);
  const snowCap = box(body, .3, .04, .6, snowMat, 0, .2, 0); snowCap.visible = false;
  const earG = hd.children.filter(c => c.userData.s);
  return { g, body, legs, neck, head: hd, tail: tl, snowCap,
    set(t, o) { // o: {x,z,ry,speed (0 = stand), cower, lookUp, yaw, snow}
      g.visible = true; g.position.set(o.x, 0, o.z); g.rotation.y = o.ry || 0;
      const sp = o.speed || 0, ph = t * (6 + sp * 4);
      legs.forEach((l, i) => l.rotation.x = sp ? Math.sin(ph + (i === 0 || i === 3 ? 0 : Math.PI)) * .55 : 0);
      body.position.y = .55 - (o.cower ? .14 : 0) + (sp ? Math.abs(Math.sin(ph)) * .025 : 0); body.rotation.x = o.cower ? .12 : 0;
      neck.rotation.x = (o.cower ? .5 : 0) - (o.lookUp || 0); hd.rotation.y = o.yaw || 0;
      for (const e of earG) e.rotation.set(o.cower ? .6 : 0, 0, e.userData.s * -.12);
      tl.rotation.set(0, 0, o.cower ? -.6 : .3 + .15 * Math.sin(t * 9)); snowCap.visible = !!o.snow;
    } };
}

// ---- station extras
const SP = { ueno: person(scene, { shirt: 0x4a4a52, pants: 0x3a3a40, face: 'ueno', hat: 'fedora', hatCol: 0x2a2420, tie: true }),
  worker: person(scene, { shirt: 0x2a3a6a, pants: 0x1f2a4a, face: 'angry', hat: 'cap', hatCol: 0x1f2a4a, prop: 'broom' }),
  man: person(scene, { shirt: 0x6a4a2a, pants: 0x3a2a20, face: 'angry', hat: 'fedora', hatCol: 0x3a2a1a, prop: 'stick' }),
  kid: person(scene, { shirt: 0xc0281f, pants: 0x2a2a3a, face: 'grin', hair: 0x1a1a1a, scale: .72 }),
  kid2: person(scene, { shirt: 0x3f7a3a, pants: 0x2a2a3a, face: 'grin', hair: 0x1a1a1a, scale: .68 }),
  jour: person(scene, { shirt: 0x8a7a5a, pants: 0x4a3a2a, face: 'plain', hat: 'cap', hatCol: 0x5a4a3a, prop: 'note' }),
  pax1: person(scene, { shirt: 0x5a6a7a, pants: 0x2a2a30, face: 'plain', hat: 'fedora', hatCol: 0x4a4a4a }),
  pax2: person(scene, { shirt: 0x7a4a5a, pants: 0x2a2a30, face: 'plain', hair: 0x1a1a1a }) };
const SWD = walkDog(scene);
const stones = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.06, 0), M2.rock); m.visible = false; scene.add(m); stones.push(m); }
const rain = []; { const rm = basic({ color: 0xa8b8d0, transparent: true, opacity: .55, depthWrite: false }); const rg = new THREE.PlaneGeometry(.012, .35); for (let i = 0; i < 140; i++) { const m = new THREE.Mesh(rg, rm); m.visible = false; scene.add(m); rain.push({ m, x: -2.8 + rnd() * 6.4, z: -3.4 + rnd() * 5.5, ph: rnd() }); } }
const hemi = scene.children.find(o => o.isHemisphereLight);
const DOOR = -.65;
const arrive = (lt, t0, dur = 1.6) => lerp(30, DOOR, 1 - Math.pow(1 - clamp((lt - t0) / dur, 0, 1), 3));
const depart = (t0, lt) => DOOR - Math.pow(Math.max(0, lt - t0), 2) * 6;
// one station frame. o: {look, train, petals, snow, snowDog, rain, sit (sitting dog shown, default true), yaw, pitch, perk, wag, flinch, wd, people:{name:{x,z,ry,pose,ph}}, stones:[{from,to,k}]}
function station(t, o) {
  const Lk = LOOK[o.look || 'eve']; scene.fog.color.setHex(Lk[0]); scene.background.setHex(Lk[0]); hemi.intensity = Lk[1]; key.intensity = Lk[2]; lampLight.intensity = Lk[3]; M.sky.map = SKYT[o.look || 'eve'];
  const xh = o.train == null ? 60 : o.train; train.position.x = xh; for (const w of wheels) w.rotation.y = -xh / .3;
  dog.visible = o.sit !== false; dog.position.set(o.dogX || 0, 0, -1);
  const fl = o.flinch || 0; dog.scale.set(1, 1 - .08 * fl, 1); dog.position.x += -.08 * fl;
  head.rotation.set((o.pitch || 0) + .25 * fl + .012 * Math.sin(t * 5.1), o.yaw || 0, 0);
  const perk = o.perk == null ? 1 : o.perk;
  for (const e of ears) e.rotation.set(.12 - .12 * perk + (o.earsDown || fl ? .55 : 0), 0, e.userData.s * (-.16 + .06 * perk));
  torso.scale.y = 1 + .014 * Math.sin(t * 2 * Math.PI * 1.1);
  tail.rotation.set(0, 0, fl ? -.4 : .3 + (o.wag || .02) * Math.sin(t * 2 * Math.PI * 2.3));
  for (const p of petals) { const y = 3.1 - (((t * p.sp + p.ph * 3.1) % 3.1) + 3.1) % 3.1; p.m.position.set(p.x + .18 * Math.sin(t * 1.3 + p.w), y, p.z + .1 * Math.cos(t * 1.1 + p.w)); p.m.rotation.set(t * 2.1 + p.w, t * 1.7 + p.w * 2, p.w); p.m.visible = !!o.petals; }
  for (const f of flakes) { const y = 3.5 - (((t * f.sp + f.ph * 4.6) % 4.6) + 4.6) % 4.6; f.m.position.set(f.x - 2 + .12 * Math.sin(t * .9 + f.w), y, f.z - 1.2); f.m.lookAt(camera.position); f.m.visible = !!o.snow && y > -.95; }
  for (const r of rain) { const y = 3.4 - ((t * 7 + r.ph * 4.4) % 4.4); r.m.position.set(r.x, y, r.z); r.m.lookAt(camera.position.x, y, camera.position.z); r.m.visible = !!o.rain && y > -.9; }
  for (const m of snowOn) m.visible = !!o.snowDog && o.sit !== false;
  M.ballast.map = o.snow ? T.ballastSnow : T.ballast;
  for (const [n, P] of Object.entries(SP)) { const q = o.people && o.people[n]; P.g.visible = !!q; if (q) { P.g.position.set(q.x, 0, q.z); P.g.rotation.y = q.ry || 0; pose(P, t, q.pose || 'idle', q.ph || 0); } }
  if (o.wd) SWD.set(t, o.wd); else SWD.g.visible = false;
  stones.forEach((s, i) => { const q = o.stones && o.stones[i]; s.visible = !!q && q.k > 0 && q.k < 1; if (q) { s.position.set(lerp(q.from[0], q.to[0], q.k), lerp(q.from[1], q.to[1], q.k) + Math.sin(q.k * Math.PI) * .5, lerp(q.from[2], q.to[2], q.k)); s.rotation.set(t * 9, t * 7, 0); } });
  camera.updateMatrixWorld(); renderer.render(scene, camera);
}

// ---- other scenes, all in the station's warm dusk palette
const extra = {};
function mkScene(lookName, build) { const S = new THREE.Scene(); const Lk = LOOK[lookName]; S.background = new THREE.Color(Lk[0]); S.fog = new THREE.Fog(Lk[0], 10, 30); S.add(new THREE.HemisphereLight(0xffe2bc, 0x5c3f2c, Lk[1])); const k = new THREE.DirectionalLight(0xffc285, Lk[2]); k.position.set(4, 6, 7); S.add(k); const u = build(S); return { S, u }; }
const roofTex = tex(16, 16, g => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(g, x, y, col(0x3a3a44, (y % 4 === 3 ? .7 : 1) * (.9 + rnd() * .15))); });
const M3 = { roof: lam({ map: roofTex }), road: lam({ map: T.concrete, color: 0xb8ae9c }) };
function streetScene(S) {   // a Tokyo side street on the way to the station: plaster houses, tiled roofs, fences, lamps
  plane(S, 6, 80, M3.road, 0, 0, 0, -Math.PI / 2, 0, 3, 40);
  for (const sd of [-1, 1]) for (let i = 0; i < 9; i++) {
    const z = 6 - i * 4.5, x = sd * 4.2; box(S, 3, 2.2, 3.6, M.plaster, x, 1.1, z); const r = new THREE.Mesh(new THREE.CylinderGeometry(.01, 2.6, 1.2, 4, 1), M3.roof); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 1.15); r.position.set(x, 2.8, z); S.add(r);
    box(S, .1, .9, 3.6, M.wood, sd * 2.6, .45, z); for (const dz of [-1, 1]) box(S, .06, 1.0, .9, M.panel, x - sd * 1.52, 1.0, z + dz);
    if (i % 2 === 0) { cyl(S, .04, .05, 2.6, 5, M.frame, sd * 2.35, 1.3, z + 2); const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.1, 0), M.bulb); b.position.set(sd * 2.35, 2.6, z + 2); S.add(b); const pl = new THREE.PointLight(0xffc77a, 2.5, 0, 2); pl.position.set(sd * 2.35, 2.5, z + 2); S.add(pl); }
  }
  plane(S, 40, 14, basic({ map: T.sky, fog: false }), 0, 6, -34);
  const ueno = person(S, { shirt: 0x4a4a52, pants: 0x3a3a40, face: 'ueno', hat: 'fedora', hatCol: 0x2a2420, tie: true }); const wd = walkDog(S);
  const pts = []; const pm = basic({ color: 0xf4b8c8, side: THREE.DoubleSide }); for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.07, .05), pm); S.add(m); pts.push({ m, x: -2.5 + rnd() * 5, z: -6 + rnd() * 10, ph: rnd(), w: rnd() * 6 }); }
  const rr = []; { const rm = basic({ color: 0xa8b8d0, transparent: true, opacity: .55, depthWrite: false }); for (let i = 0; i < 160; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.012, .35), rm); S.add(m); rr.push({ m, x: -3 + rnd() * 6, z: -8 + rnd() * 12, ph: rnd() }); } }
  return { ueno, wd, pts, rr, hemi: S.children[0], key: S.children[1] };
}
extra.street = mkScene('eve', S => {
  const st = streetScene(S);
  return (t, lt, o) => {   // o: {look, ueno:{z,walk}, dog:{x,z,speed,yaw,snow}, petals, rain, cam:fn}
    const Lk = LOOK[o.look || 'eve']; S.fog.color.setHex(Lk[0]); S.background.setHex(Lk[0]); st.hemi.intensity = Lk[1]; st.key.intensity = Lk[2];
    st.ueno.g.visible = !!o.ueno; if (o.ueno) { st.ueno.g.position.set(o.ueno.x || -.4, 0, o.ueno.z); st.ueno.g.rotation.y = Math.PI; pose(st.ueno, t, o.ueno.walk === false ? 'idle' : 'walk'); }
    if (o.dog) st.wd.set(t, { x: o.dog.x, z: o.dog.z, ry: Math.PI, speed: o.dog.speed, yaw: o.dog.yaw || 0, lookUp: o.dog.lookUp || 0, snow: o.dog.snow }); else st.wd.g.visible = false;
    for (const p of st.pts) { const y = 3 - ((t * .3 + p.ph * 3) % 3); p.m.position.set(p.x + .2 * Math.sin(t + p.w), y, p.z); p.m.rotation.set(t + p.w, t * 1.3, 0); p.m.visible = !!o.petals; }
    for (const r of st.rr) { const y = 3.4 - ((t * 7 + r.ph * 4.4) % 4.4); r.m.position.set(r.x, y, r.z); r.m.lookAt(camera.position.x, y, camera.position.z); r.m.visible = !!o.rain && y > 0; }
    o.cam(t, lt);
  };
});
// calendar pages flipping to Mei 1925
const calPage = (m, red) => tex(48, 64, g => { noise(g, 0, 0, 48, 64, 0xf4efe2, .02); px(g, 0, 0, col(red ? 0xc0281f : 0x5a6a7a), 48, 18); bitText(g, m, Math.round((48 - (m.length * 12 - 2)) / 2), 2, 2, col(0xffffff)); bitText(g, '1925', Math.round((48 - 23) / 2), 22, 1, col(0x2a2a2a)); for (let d = 0; d < 30; d++) { const c = d % 7, r = (d / 7) | 0; px(g, 3 + c * 6, 33 + r * 6, col(red && d === 20 ? 0xc0281f : 0x6a6a6a), 4, 4); } });
extra.calendar = mkScene('eve', S => {
  plane(S, 8, 6, M.plaster, 0, 1.5, -1, 0, 0, 4, 3);
  const mk = tx => { const m = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.2, .01), [M.white, M.white, M.white, M.white, lam({ map: tx }), M.white]); m.geometry.translate(0, -.6, 0); m.position.set(0, 2.1, -.96); S.add(m); return m; };
  const may = mk(calPage('MEI', true)); may.position.z = -.975; const apr = mk(calPage('APR', false)); apr.position.z = -.965; const mar = mk(calPage('MAR', false)); mar.position.z = -.955;
  box(S, .04, .04, .06, M2.black, 0, 2.12, -.95);
  return (t, lt) => { const f1 = k01(.2, .55, lt), f2 = k01(.6, .95, lt); mar.rotation.x = -f1 * 2.6; mar.visible = f1 < .98; apr.rotation.x = -f2 * 2.6; apr.visible = f2 < .98; camMove(t, [.3, 1.5, 1.8, 0, 1.45, -1], [0, 1.48, .95, 0, 1.45, -1], k01(0, 3.5, lt)); };
});
// Ueno's empty desk
extra.office = mkScene('eve', S => {
  plane(S, 8, 6, M.wood, 0, 0, 0, -Math.PI / 2, 0, 4, 3); plane(S, 8, 3.4, M.plaster, 0, 1.7, -2, 0, 0, 4, 2);
  plane(S, 1.2, 1.1, M.sky, 1.4, 1.9, -1.98); box(S, 2.0, .08, 1.0, M.wood, 0, .8, -1.2); for (const dx of [-.9, .9]) box(S, .08, .8, .9, M.wood, dx, .4, -1.2);
  box(S, .6, .06, .45, M.white, -.3, .85, -1.1, 0, .2); box(S, .5, .9, .1, M.woodDark, .3, .45, -.4); box(S, .5, .08, .5, M.woodDark, .3, .5, -.6);
  const hat = new THREE.Group(); hat.position.set(.4, .84, -1.2); S.add(hat); const hm = lam({ color: 0x2a2420 }); box(hat, .4, .02, .38, hm, 0, 0, 0); box(hat, .26, .12, .24, hm, 0, .07, 0);
  const lamp = new THREE.PointLight(0xffc070, 4, 0, 1.6); lamp.position.set(-.6, 1.4, -1.2); S.add(lamp); cyl(S, .02, .02, .5, 5, M2.black, -.6, 1.1, -1.3); cyl(S, .05, .18, .16, 6, lam({ color: 0x3e5a3c, side: THREE.DoubleSide }), -.6, 1.38, -1.3);
  return (t, lt) => { lamp.intensity = lerp(4, .8, k01(0, 3, lt)) + (Math.sin(t * 23) > .85 ? -.6 : 0); camMove(t, [-1.2, 1.3, 1.2, 0, .9, -1.2], [.8, 1.45, .7, .2, .88, -1.2], k01(0, 3.2, lt)); };
});
// the newspaper
const newsTex = tex(96, 128, g => {
  noise(g, 0, 0, 96, 128, 0xf0ead8, .03); bitText(g, 'TOKYO NEWS', Math.round((96 - 59) / 2), 5, 1, col(0x2a2a2a)); px(g, 5, 15, col(0x2a2a2a), 86, 1);
  bitText(g, 'HACHIKO', Math.round((96 - 82) / 2), 21, 2, col(0x2a2a2a)); bitText(g, 'ANJING SETIA', Math.round((96 - 71) / 2), 41, 1, col(0x6a2a2a));
  px(g, 8, 54, col(0x9a8a6a), 40, 44); px(g, 18, 70, col(0xf2dcaa), 20, 20); px(g, 20, 64, col(0xf2dcaa), 6, 8); px(g, 30, 64, col(0xf2dcaa), 6, 8); px(g, 23, 76, col(0x1a1a1a), 2, 2); px(g, 31, 76, col(0x1a1a1a), 2, 2);
  for (let i = 0; i < 14; i++) px(g, 52, 56 + i * 3, col(0x6a6a6a), 36, 1); for (let i = 0; i < 8; i++) px(g, 8, 104 + i * 3, col(0x6a6a6a), 80, 1);
});
extra.news = mkScene('eve', S => {
  plane(S, 6, 6, M.wood, 0, 0, 0, -Math.PI / 2, 0, 3, 3);
  const nm = lam({ map: newsTex });
  const N = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.2, .01), [M.white, M.white, M.white, M.white, nm, M.white]); N.rotation.x = -Math.PI / 2; S.add(N);
  const more = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.2, .01), [M.white, M.white, M.white, M.white, nm, M.white]); m.rotation.x = -Math.PI / 2; S.add(m); more.push(m); }
  return (t, lt) => { const a = k01(0, .5, lt); N.position.y = lerp(1.0, .03, a); N.rotation.z = (1 - a) * 3;
    more.forEach((m, i) => { const k = k01(1.6 + i * .2, 2.0 + i * .2, lt); m.visible = k > 0; m.position.set(Math.sin(i * 2.3) * 1.3 * k, .01 + i * .002, Math.cos(i * 2.3) * 1.1 * k); m.rotation.z = i * .7; });
    camMove(t, [0, 1.6, .3, 0, 0, 0], [0, 3.2, .6, 0, 0, 0], k01(1.4, 3.6, lt)); };
});
// the 2015 statue
extra.statue = mkScene('day', S => {
  plane(S, 40, 40, lam({ map: T.concrete, color: 0x9aa88a }), 0, 0, 0, -Math.PI / 2, 0, 20, 20); plane(S, 6, 6, M3.road, 0, .01, 0, -Math.PI / 2, 0, 3, 3);
  plane(S, 60, 20, basic({ map: SKYT.day, fog: false }), 0, 8, -26);
  box(S, 1.6, .5, 1.2, M2.stone, 0, .25, 0);
  const U = person(S, { mat: M2.bronze }); U.g.visible = true; U.g.position.set(.3, .5, -.15); U.g.rotation.y = -.6; U.A[-1].rotation.set(-1.3, 0, -.35); U.A[1].rotation.set(-1.6, 0, .25); U.head.rotation.set(.25, -.2, 0);
  const DG = walkDog(S); DG.set(0, { x: -.2, z: .15, ry: Math.PI * .35, speed: 0, lookUp: .6 }); DG.g.traverse(o => { if (o.isMesh) o.material = o.geometry.type === 'CircleGeometry' ? new THREE.MeshBasicMaterial({ visible: false }) : M2.bronze; });
  DG.body.rotation.x = -.7; DG.legs[0].rotation.x = -1.1; DG.legs[1].rotation.x = -1.0; DG.legs[2].rotation.x = .3; DG.legs[3].rotation.x = .3; DG.g.position.y = .62;
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const x = sd * (3 + i % 2), z = -3 - i * 2; cyl(S, .1, .14, 1.4, 5, M2.bark, x, .7, z); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), M2.sakura); c.position.set(x, 2, z); S.add(c); }
  const pts = []; const pm = basic({ color: 0xf4b8c8, side: THREE.DoubleSide }); for (let i = 0; i < 50; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.06, .045), pm); S.add(m); pts.push({ m, x: -2 + rnd() * 4, z: -2 + rnd() * 4, ph: rnd(), w: rnd() * 6 }); }
  return (t, lt, mode) => {
    for (const p of pts) { const y = 3 - ((t * .3 + p.ph * 3) % 3); p.m.position.set(p.x + .2 * Math.sin(t + p.w), y, p.z); p.m.rotation.set(t + p.w, t * 1.3, 0); }
    if (mode === 'wide') camMove(t, [-3.4, 3.4, 6.5, 0, 1.0, 0], [-1.2, 1.7, 3.6, 0, 1.1, 0], k01(0, 4.5, lt));
    else if (mode === 'dog') camMove(t, [-2.6, 1.3, 2.4, 0, 1.1, 0], [-2.1, 1.45, 2.0, 0, 1.15, 0], k01(0, 2.2, lt));
    else orbit(t, 0, 1.2, 0, 3.4, 1.8, -.7, .4, k01(0, 4.5, lt), 1.1);
  };
});
function renderExtra(name, t, lt, arg) { CAM_MIN = 0; const e = extra[name]; e.u(t, lt, arg); camera.updateMatrixWorld(); renderer.render(e.S, camera); }

// ---- the shot list
const SHOTS = [];
const add = (s, e, fn) => SHOTS.push({ s, e, fn });
// 0 hook: low dolly along the tactile strip to the waiting dog, then a crane to the sign
add(0, AT(0, 'seekor'), (t, lt) => { camMove(t, [4.8, .4, -.45, 0, .55, -1], [2.3, .55, -.5, 0, .6, -1], k01(0, 1.5, lt)); station(t, { petals: true, yaw: .42, wag: .1 }); });
add(AT(0, 'seekor'), LS(1), (t, lt) => { const k = k01(0, 3.6, lt); orbit(t, 0, 0, -1, 3.3, lerp(.9, 1.9, k), .55, -.15, k, lerp(.5, 1.3, k)); station(t, { petals: true, yaw: .42 * Math.sin(lt * .8), wag: .1 }); });
// 1 "Namanya Hachiko" close; he looks down the tracks; flashback: Ueno and Hachiko walk to the station
add(LS(1), AT(1, 'dia'), (t, lt) => { camMove(t, [2.2, 1.2, .5, 0, .95, -1], [1.5, 1.1, -.1, 0, .95, -1], k01(0, 1.4, lt)); station(t, { petals: true, yaw: lerp(.42, 0, k01(.2, .8, lt)), wag: .2 }); });
add(AT(1, 'dia'), AT(1, 'profesor'), (t, lt) => { camMove(t, [-3.0, 1.45, -2.3, 3, .6, .4], [-2.7, 1.4, -2.1, 3, .6, .4], k01(0, 1.6, lt)); station(t, { petals: true, yaw: .45, wag: .05 }); });
add(AT(1, 'profesor'), LS(2), (t, lt) => renderExtra('street', t, lt, { look: 'day', petals: true, ueno: { z: 4 - lt * 1.15 }, dog: { x: .5, z: 4.2 - lt * 1.15, speed: .4, yaw: -.2 + Math.sin(lt * 2) * .2, lookUp: .3 }, cam: (t, lt) => camMove(t, [2.0, .9, 4.8, 0, .8, 2.5], [1.6, 1.0, 1.9, 0, .8, -.5], k01(0, 3, lt)) }));
// 2 every day the same: walk, train, door, the pat
add(LS(2), AT(2, 'kereta'), (t, lt) => renderExtra('street', t, lt, { look: 'day', petals: true, ueno: { z: 1 - lt * 1.15 }, dog: { x: .5, z: 1.3 - lt * 1.15, speed: .4, lookUp: .35, yaw: -.3 }, cam: (t, lt) => camMove(t, [0, 1.1, -2.6 - lt * .8, 0, .9, 1 - lt * 1.15], [0, 1.0, -3.2 - lt * .8, 0, .9, 1 - lt * 1.15], k01(0, 1.6, lt)) }));
add(AT(2, 'kereta'), AT(2, 'pintu'), (t, lt) => { camMove(t, [5.5, 1.3, -.4, 0, .9, .6], [4.2, 1.3, -.5, 0, .8, .2], k01(0, 1.3, lt)); station(t, { petals: true, train: arrive(lt, -.6, 1.7), yaw: lerp(.9, .3, k01(0, 1.3, lt)), wag: .2 }); });
add(AT(2, 'pintu'), AT(2, 'ueno'), (t, lt) => { const k = k01(.1, 1.3, lt); camMove(t, [3.2, 1.35, -2.9, .7, .95, -.2], [2.9, 1.3, -2.8, .6, .9, -.4], k01(0, 1.6, lt)); station(t, { petals: true, train: DOOR, yaw: .3, wag: .5, people: { ueno: { x: lerp(1.0, .55, k), z: lerp(.35, -.45, k), ry: lerp(-Math.PI * .5, -Math.PI * .85, k), pose: k < 1 ? 'walk' : 'idle' } } }); });
add(AT(2, 'ueno'), LS(3), (t, lt) => { orbit(t, .25, 0, -.75, 2.9, 1.45, 2.3, 3.1, k01(0, 2.8, lt), .8); station(t, { petals: true, train: DOOR, yaw: -.25, pitch: -.25, wag: .7, people: { ueno: { x: .55, z: -.45, ry: -Math.PI * .85, pose: 'pat' } } }); });
// 3 Mei 1925
add(LS(3), LS(4), (t, lt) => renderExtra('calendar', t, lt));
// 4 the train comes, the door opens, strangers get off, Ueno doesn't
add(LS(4), AT(4, 'pintu'), (t, lt) => { camMove(t, [5.5, 1.3, -.4, 0, .9, .6], [4.0, 1.25, -.5, 0, .8, .2], k01(0, 1.4, lt)); station(t, { petals: true, train: arrive(lt, -.6, 1.7), yaw: lerp(.9, .3, k01(0, 1.3, lt)), wag: .3 }); });
add(AT(4, 'pintu'), AT(4, 'tapi'), (t, lt) => { const k1 = k01(0, 1.2, lt), k2 = k01(.35, 1.5, lt); camMove(t, [3.2, 1.35, -2.9, .7, .95, -.2], [3.0, 1.3, -3.0, .6, .9, -.4], k01(0, 1.5, lt)); station(t, { petals: true, train: DOOR, yaw: .3, wag: .25, people: { pax1: { x: lerp(1.0, 3.0, k1), z: lerp(.35, -1.8, k1), ry: -.9, pose: 'walk' }, pax2: { x: lerp(1.0, -2.5, k2), z: lerp(.35, -2.2, k2), ry: -Math.PI + .9, pose: 'walk', ph: 1 } } }); });
add(AT(4, 'tapi'), LS(5), (t, lt) => { const d = LS(5) - AT(4, 'tapi'); camMove(t, [2.6, 1.1, -.2, 0, .7, -1], [1.55, 1.0, -.3, 0, .85, -1], k01(0, d, lt)); station(t, { petals: true, train: lt < .6 ? DOOR : depart(.6, lt), yaw: lerp(.3, -.6, k01(.6, 1.4, lt)), pitch: .12 * k01(.6, 1.4, lt), perk: 1 - .7 * k01(.3, 1.2, lt), wag: .02 }); });
// 5 the empty desk
add(LS(5), LS(6), (t, lt) => renderExtra('office', t, lt));
// 6 he doesn't know; next evening he walks to the station again
add(LS(6), AT(6, 'jadi'), (t, lt) => { camMove(t, [1.9, 1.05, -.15, 0, .9, -1], [1.6, 1.0, -.3, 0, .92, -1], k01(0, 1.5, lt)); station(t, { look: 'night', yaw: .2 * Math.sin(lt * 2), pitch: -.1, perk: .9 }); });
add(AT(6, 'jadi'), LS(7), (t, lt) => renderExtra('street', t, lt, { look: 'eve', dog: { x: 0, z: 2 - lt * 1.5, speed: .6, yaw: Math.sin(lt * 1.5) * .25 }, cam: (t, lt) => camMove(t, [1.9, .6, 4.2 - lt * 1.5, 0, .55, 1.5 - lt * 1.5], [1.7, .65, 3.8 - lt * 1.5, 0, .55, 1.4 - lt * 1.5], .5) }));
// 7 "dan besoknya lagi": he trots along the platform and sits in his spot
add(LS(7), LS(8), (t, lt) => { const d = LS(8) - LS(7), k = k01(0, d - .3, lt); { const dx = lerp(-4, 0, k); camMove(t, [dx + 1.2, 1.0, 1.7, dx, .5, -1], [dx + 1.2, 1.0, 1.7, dx, .5, -1], 0); } station(t, { look: 'grey', sit: k >= 1, yaw: .42, wd: k < 1 ? { x: lerp(-4, 0, k), z: -1, ry: Math.PI / 2, speed: .6 } : null }); });
// 8 chased off: a broom, thrown stones, a stick
add(LS(8), AT(8, 'ada'), (t, lt) => { const d = AT(8, 'ada') - LS(8), k = k01(1.2, d, lt); camMove(t, [-.2, 1.3, 1.0, .5, .7, -1.1], [-.8, 1.2, 1.0, -.6, .6, -1.1], k01(0, d, lt), 2.5);
  station(t, { sit: false, people: { worker: { x: lerp(1.3, .3, k01(0, d, lt)), z: -1.1, ry: -Math.PI / 2, pose: 'broom' } }, wd: { x: lerp(-.1, -2.2, k), z: -1.1, ry: -Math.PI / 2, speed: k > 0 && k < 1 ? 1 : 0, cower: true } }); });
add(AT(8, 'ada'), AT(8, 'ada', 1), (t, lt) => { const d = AT(8, 'ada', 1) - AT(8, 'ada'); camMove(t, [-2.3, 1.15, .5, 1.0, .7, -1.5], [-2.0, 1.15, .4, 1.0, .7, -1.5], k01(0, d, lt), 2);
  const st = [0, 1, 2].map(i => ({ from: [2.4, 1.3, -1.9], to: [.1, .25, -1.0], k: clamp(((lt * 1.25 + i * .33) % 1) * 1.4, 0, 1) }));
  const hit = st.some(s => s.k > .85 && s.k < 1);
  station(t, { yaw: -.5, flinch: hit ? 1 : .5, perk: 0, earsDown: true, stones: st, people: { kid: { x: 2.4, z: -2.0, ry: -2.2, pose: 'throw' }, kid2: { x: 2.9, z: -2.5, ry: -2.3, pose: 'point' } } }); });
add(AT(8, 'ada', 1), LS(9), (t, lt) => { const d = LS(9) - AT(8, 'ada', 1), c = (lt * 1.6) % 1, hit = c > .62 && c < .8; const sh = hit ? 2.8 : 1.2;
  camMove(t, [2.3, 1.35, .7, .4, .8, -1.1], [2.0, 1.3, .6, .4, .8, -1.1], k01(0, d, lt), sh * 2);
  station(t, { yaw: .9, flinch: hit ? 1 : .6, perk: 0, earsDown: true, people: { man: { x: .75, z: -1.35, ry: -Math.PI / 2, pose: 'hit' } } }); });
// 9 he keeps coming back: summer, rain, snow
add(LS(9), AT(9, 'musim'), (t, lt) => { const d = AT(9, 'musim') - LS(9), k = k01(0, d - .3, lt); { const dx = lerp(4, 0, k); camMove(t, [dx - 1.2, 1.0, 1.7, dx, .5, -1], [dx - 1.2, 1.0, 1.7, dx, .5, -1], 0); } station(t, { look: 'eve', petals: true, sit: k >= 1, yaw: .42, wd: k < 1 ? { x: lerp(4, 0, k), z: -1, ry: -Math.PI / 2, speed: .6 } : null }); });
add(AT(9, 'musim'), AT(9, 'musim', 1), (t, lt) => renderExtra('street', t, lt, { look: 'day', petals: true, dog: { x: .3, z: 3 - lt * 1.5, speed: .6 }, cam: (t, lt) => camMove(t, [-1.8, .6, 4.5 - lt * 1.5, 0, .55, 2 - lt * 1.5], [-1.4, .7, 4.0 - lt * 1.5, 0, .6, 2 - lt * 1.5], .5) }));
add(AT(9, 'musim', 1), AT(9, 'musim', 2), (t, lt) => renderExtra('street', t, lt, { look: 'grey', rain: true, dog: { x: -.2, z: 3 - lt * 1.3, speed: .5, yaw: -.2 }, cam: (t, lt) => camMove(t, [1.5, .45, 1.2 - lt * 1.3, 0, .6, 3 - lt * 1.3], [1.3, .5, .8 - lt * 1.3, 0, .6, 3 - lt * 1.3], .5) }));
add(AT(9, 'musim', 2), LS(10), (t, lt) => { orbit(t, 0, 0, -1, 3.0, 1.2, -.5, -.1, k01(0, 1.4, lt), .6); station(t, { look: 'night', snow: true, snowDog: lt > .6, yaw: .42, perk: .8 }); });
// 10 a journalist writes his story; the paper spreads
add(LS(10), AT(10, 'dan'), (t, lt) => { orbit(t, 0, 0, -1, 2.4, 1.3, .9, 1.6, k01(0, 2.7, lt), .7); station(t, { look: 'eve', yaw: .9, perk: 1, wag: .2, people: { jour: { x: 1.0, z: -1.3, ry: -Math.PI / 2, pose: 'write' } } }); });
add(AT(10, 'dan'), LS(11), (t, lt) => renderExtra('news', t, lt));
// 11 nearly ten years, then the empty spot
add(LS(11), AT(11, 'sampai'), (t, lt) => { const d = AT(11, 'sampai') - LS(11); camMove(t, [2.8, 1.4, .4, 0, .6, -1], [1.6, 1.05, -.2, 0, .75, -1], k01(0, d, lt)); station(t, { look: 'night', snow: true, snowDog: true, yaw: .42 + .25 * Math.sin(lt * .6), pitch: .15, perk: .5 }); });
add(AT(11, 'sampai'), LS(12), (t, lt) => { const d = LS(12) - AT(11, 'sampai'), gone = lt > AT(11, 'meninggal') - AT(11, 'sampai') + .3; camMove(t, [1.6, 1.0, -.25, 0, .6, -1], [3.4, 1.7, .4, 0, .5, -1.2], k01(gone ? .3 : 0, d, lt), .5); station(t, { look: 'night', snow: true, sit: !gone, snowDog: true, pitch: .3, perk: .2 }); });
// 12–13 the 2015 statue: wide crane, the dog leaping, an orbit, fade
add(LS(12), LS(13), (t, lt) => renderExtra('statue', t, lt, 'wide'));
add(LS(13), AT(13, 'akhirnya'), (t, lt) => renderExtra('statue', t, lt, 'dog'));
add(AT(13, 'akhirnya'), END, (t, lt) => renderExtra('statue', t, lt, 'orbit'));

// ---- captions (1–2 words, small yellow) and the frame entry point
const CH = (() => { const ch = []; let cur = null; WORDS.forEach((w, i) => { const p = WORDS[i - 1]; const brk = !cur || cur.n >= 2 || (cur.text + ' ' + w.w).length > 14 || /[.,?!:]$/.test(p ? p.w : '') || (p && p.line !== w.line); if (brk) { cur = { n: 1, text: w.w, s: w.s, e: w.e }; ch.push(cur); } else { cur.n++; cur.text += ' ' + w.w; cur.e = w.e; } }); ch.forEach((c, i) => { const n = ch[i + 1]; c.e = n && n.s - c.e < .5 ? n.s : c.e + .25; }); return ch; })();
const capText = s => s.toLowerCase().replace(/[-–—]/g, ' ').replace(/[^\p{L}\p{N}% ]/gu, '').replace(/\s+/g, ' ').trim();
function caption(t) {
  const c = CH.find(c => t >= c.s && t < c.e); if (!c) return;
  const s = capText(c.text); og.font = '700 34px Inter'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.fillStyle = '#000';
  for (const [dx, dy] of [[-2, -2], [2, -2], [-2, 2], [2, 2], [0, -2], [0, 3], [-2, 0], [2, 0]]) og.fillText(s, 360 + dx, 848 + dy);
  og.fillStyle = '#fff21a'; og.fillText(s, 360, 848);
}
window.TOTAL_FRAMES = Math.round(END * 30);
window.SHOT_STARTS = SHOTS.map(s => s.s);
window.renderFrame = (f) => {
  const t = f / 30; const sh = SHOTS.find(s => t >= s.s && t < s.e) || SHOTS[SHOTS.length - 1];
  CAM_MIN = 2.9; sh.fn(t, t - sh.s); og.drawImage(renderer.domElement, 0, 0, 720, 1280); caption(t);
  const fade = clamp((t - (END - .8)) / .8, 0, 1); if (fade > 0) { og.fillStyle = `rgba(0,0,0,${fade})`; og.fillRect(0, 0, 720, 1280); }
};
window.grab = (q = .92) => out.toDataURL('image/jpeg', q);
await document.fonts.load('700 34px Inter');
for (const s of SHOTS) { CAM_MIN = 2.9; s.fn(s.s, 0); }
window.READY = true;
