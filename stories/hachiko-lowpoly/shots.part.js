// ================= "Hachiko" reel: the skill's station + dog, plus extra scenes, driven by the voice timings =================
GL['!'] = ['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'];
const nw = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const AT = (li, w, k = 0) => WORDS.filter(x => x.line === li && nw(x.w) === w)[k].s;
const LS = li => WORDS.find(x => x.line === li).s;
const END = WORDS[WORDS.length - 1].e + 1.2;
const out = document.getElementById('out'), og = out.getContext('2d'); og.imageSmoothingEnabled = false;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const M2 = { black: lam({ color: 0x1c1c1e }), red: lam({ color: 0xc0281f }), bronze: lam({ color: 0x8a6a3a, emissive: 0x1a1006 }), stone: lam({ map: T.concrete, color: 0xc8c0b0 }), grass: lam({ color: 0x4a7a3a }), bark: lam({ color: 0x5a3a24 }), sakura: lam({ color: 0xf4b8c8 }), path: lam({ map: T.concrete, color: 0xd8cfb8 }) };
const cyl = (p, rt, rb, h, seg, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); p.add(o); return o; };

// ---- people: box legs, torso, arms on shoulder pivots, a box head with a pixel face
function faceTex(kind) {
  return tex(16, 16, g => {
    noise(g, 0, 0, 16, 16, 0xf2c8a0, .03); const E = 0x1a1210, eyes = (y, h = 2) => { px(g, 4, y, col(E), 2, h); px(g, 10, y, col(E), 2, h); };
    if (kind === 'ueno') { px(g, 2, 5, col(E), 6, 1); px(g, 9, 5, col(E), 6, 1); px(g, 2, 5, col(E), 1, 3); px(g, 7, 5, col(E), 1, 3); px(g, 9, 5, col(E), 1, 3); px(g, 14, 5, col(E), 1, 3); px(g, 2, 8, col(E), 6, 1); px(g, 9, 8, col(E), 6, 1); px(g, 4, 6, col(E), 2, 2); px(g, 11, 6, col(E), 2, 2); px(g, 5, 11, col(E), 6, 1); px(g, 4, 10, col(E)); px(g, 11, 10, col(E)); px(g, 5, 13, col(0x8a8a8a), 6, 1); }
    else if (kind === 'angry') { eyes(6); px(g, 3, 4, col(E), 3, 1); px(g, 10, 4, col(E), 3, 1); px(g, 5, 4, col(E)); px(g, 10, 5, col(E)); px(g, 6, 11, col(0x5a1e24), 4, 2); }
    else { eyes(6); px(g, 6, 11, col(E), 4, 1); }
  });
}
const FACE = { ueno: lam({ map: faceTex('ueno') }), angry: lam({ map: faceTex('angry') }), plain: lam({ map: faceTex('plain') }) };
function person(p, o = {}) {
  const g = new THREE.Group(); p.add(g);
  const shirt = o.mat || lam({ color: o.shirt || 0x3a3a44 }), pants = o.mat || lam({ color: o.pants || 0x2a2a30 }), skin = o.mat || lam({ color: 0xf2c8a0 }), shoe = o.mat || M2.black;
  const L = {}, A = {};
  for (const s of [-1, 1]) { const lg = new THREE.Group(); lg.position.set(s * .1, .62, 0); g.add(lg); box(lg, .15, .62, .17, pants, 0, -.31, 0); box(lg, .16, .07, .26, shoe, 0, -.6, .04); L[s] = lg; }
  box(g, .44, .55, .26, shirt, 0, .9, 0);
  if (o.tie && !o.mat) box(g, .06, .3, .01, M2.red, 0, .98, .135);
  for (const s of [-1, 1]) { const ar = new THREE.Group(); ar.position.set(s * .29, 1.13, 0); g.add(ar); box(ar, .13, .5, .14, shirt, 0, -.24, 0); box(ar, .11, .1, .12, skin, 0, -.53, 0); A[s] = ar; }
  const head = new THREE.Group(); head.position.set(0, 1.42, 0); g.add(head);
  const fm = o.mat ? o.mat : [skin, skin, skin, skin, FACE[o.face || 'plain'], skin];
  head.add(new THREE.Mesh(new THREE.BoxGeometry(.34, .36, .32), fm));
  const hc = o.mat || lam({ color: o.hatCol || 0x3a2a20 });
  if (o.hat === 'fedora') { box(head, .5, .03, .48, hc, 0, .19, 0); box(head, .32, .14, .3, hc, 0, .27, 0); }
  else if (o.hat === 'cap') { box(head, .36, .1, .34, hc, 0, .22, 0); box(head, .3, .03, .16, hc, 0, .17, .22); }
  else box(head, .36, .08, .34, o.mat || lam({ color: 0x2a1a12 }), 0, .2, -.01);
  return { g, L, A, head };
}
function idle(P, t) { P.L[-1].rotation.x = P.L[1].rotation.x = 0; P.A[-1].rotation.set(0, 0, -.06); P.A[1].rotation.set(0, 0, .06); P.g.position.y = 0; }
function walk(P, t, sp = 7) { const s = Math.sin(t * sp); P.L[-1].rotation.x = s * .5; P.L[1].rotation.x = -s * .5; P.A[-1].rotation.set(-s * .5, 0, -.06); P.A[1].rotation.set(s * .5, 0, .06); P.g.position.y = Math.abs(Math.cos(t * sp)) * .03; }

// ---- extra station props: Ueno, a station worker, rain
const UENO = person(scene, { shirt: 0x4a4a52, pants: 0x3a3a40, face: 'ueno', hat: 'fedora', hatCol: 0x2a2420, tie: true }); UENO.g.visible = false;
const WORKER = person(scene, { shirt: 0x2a3a6a, pants: 0x1f2a4a, face: 'angry', hat: 'cap', hatCol: 0x1f2a4a }); WORKER.g.visible = false;
const rain = []; { const rm = basic({ color: 0xa8b8d0, transparent: true, opacity: .55, depthWrite: false }); const rg = new THREE.PlaneGeometry(.012, .35); for (let i = 0; i < 140; i++) { const m = new THREE.Mesh(rg, rm); m.visible = false; scene.add(m); rain.push({ m, x: -2.8 + rnd() * 6.4, z: -3.4 + rnd() * 5.5, ph: rnd() }); } }
const hemi = scene.children.find(o => o.isHemisphereLight);
const LOOK = { eve: [0x4a3426, 1.7, 1.35, 5], night: [0x0e1424, .55, .25, 9], grey: [0x46484e, 1.2, .5, 5], day: [0x8a7a62, 2.0, 1.4, 3] };
const ST_SKY = { eve: T.sky, night: tex(16, 32, g => { for (let y = 0; y < 32; y++) for (let x = 0; x < 16; x++) px(g, x, y, col(0x141a3a, .9 + rnd() * .15)); for (let k = 0; k < 6; k++) px(g, rnd() * 16 | 0, rnd() * 22 | 0, col(0xfff6d0)); }), grey: tex(16, 32, g => noise(g, 0, 0, 16, 32, 0x8a8e96, .05)), day: tex(16, 32, g => noise(g, 0, 0, 16, 32, 0xa8d0ec, .03)) };
ST_SKY.grey.colorSpace = ST_SKY.night.colorSpace = ST_SKY.day.colorSpace = THREE.SRGBColorSpace;
const lerpV = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const CW = [2.1, 1.42, 4.65, 0, .45, -1], CM = [1.35, 1.12, 4.3, 0, .5, -1], CC = [.95, .98, 2.85, -.12, .36, -1], CLOW = [-1.6, .45, 2.2, 0, .5, -1], CUEN = [3.4, 1.45, -.15, .3, .75, -.85], CDOG = [1.3, .95, -.25, 0, .5, -1];
// one station frame: o = {cam:[px,py,pz,tx,ty,tz], train, look, petals, snow, snowDog, rain, yaw, pitch, perk, wag, dogX, ueno, worker}
function station(t, o) {
  const L = LOOK[o.look || 'eve']; scene.fog.color.setHex(L[0]); scene.background.setHex(L[0]); hemi.intensity = L[1]; key.intensity = L[2]; lampLight.intensity = L[3];
  M.sky.map = ST_SKY[o.look || 'eve'];
  const c = o.cam || CW; camera.position.set(c[0], c[1], c[2]); camera.lookAt(c[3], c[4], c[5]);
  const xh = o.train == null ? 60 : o.train; train.position.x = xh; for (const w of wheels) w.rotation.y = -xh / .3;
  headLight.intensity = o.look === 'night' ? 30 : 22;
  dog.position.x = o.dogX || 0; dog.position.y = o.dogBob || 0;
  head.rotation.set((o.pitch || 0) + .012 * Math.sin(t * 5.1), o.yaw || 0, 0);
  const perk = o.perk == null ? 1 : o.perk;
  for (const e of ears) e.rotation.set(.12 - .12 * perk + (o.earsDown ? .5 : 0), 0, e.userData.s * (-.16 + .06 * perk));
  torso.scale.y = 1 + .014 * Math.sin(t * 2 * Math.PI * 1.1);
  tail.rotation.set(0, 0, .3 + (o.wag || .02) * Math.sin(t * 2 * Math.PI * 2.3));
  for (const p of petals) { const y = 3.1 - (((t * p.sp + p.ph * 3.1) % 3.1) + 3.1) % 3.1; p.m.position.set(p.x + .18 * Math.sin(t * 1.3 + p.w), y, p.z + .1 * Math.cos(t * 1.1 + p.w)); p.m.rotation.set(t * 2.1 + p.w, t * 1.7 + p.w * 2, p.w); p.m.visible = !!o.petals; }
  for (const f of flakes) { const y = 3.5 - (((t * f.sp + f.ph * 4.6) % 4.6) + 4.6) % 4.6; f.m.position.set(f.x - 2 + .12 * Math.sin(t * .9 + f.w), y, f.z - 1.2); f.m.lookAt(camera.position); f.m.visible = !!o.snow && y > -.95; }
  for (const r of rain) { const y = 3.4 - ((t * 7 + r.ph * 4.4) % 4.4); r.m.position.set(r.x, y, r.z); r.m.lookAt(camera.position.x, y, camera.position.z); r.m.visible = !!o.rain && y > -.9; }
  for (const m of snowOn) m.visible = !!o.snowDog;
  M.ballast.map = o.snow ? T.ballastSnow : T.ballast;
  UENO.g.visible = !!o.ueno; if (o.ueno) { UENO.g.position.set(o.ueno.x, 0, o.ueno.z); UENO.g.rotation.y = o.ueno.ry || 0; if (o.ueno.walk) walk(UENO, t); else idle(UENO, t); if (o.ueno.pat) { UENO.A[-1].rotation.set(-.9 - .15 * Math.sin(t * 6), 0, -.1); UENO.head.rotation.x = .35; } }
  WORKER.g.visible = !!o.worker; if (o.worker) { WORKER.g.position.set(o.worker.x, 0, o.worker.z); WORKER.g.rotation.y = o.worker.ry || 0; idle(WORKER, t); WORKER.A[-1].rotation.set(-2.4 + Math.sin(t * 12) * .5, 0, -.3); WORKER.A[1].rotation.set(-1.8 - Math.sin(t * 12) * .5, 0, .3); WORKER.head.rotation.x = .3; }
  camera.updateMatrixWorld(); renderer.render(scene, camera);
}
const DOOR = -.65;   // train head x where its first door sits beside the dog
const arrive = (lt, t0, dur = 1.6) => lerp(30, DOOR, 1 - Math.pow(1 - clamp((lt - t0) / dur, 0, 1), 3));
const depart = (t0, lt) => DOOR - Math.pow(Math.max(0, lt - t0), 2) * 6;

// ---- other scenes
const extra = {};
function mkScene(fog, build) { const S = new THREE.Scene(); S.background = new THREE.Color(fog); S.fog = new THREE.Fog(fog, 8, 30); const u = build(S); return { S, u }; }
// campus: Ueno walks to work under cherry trees
extra.campus = mkScene(0xd8c8a8, S => {
  S.add(new THREE.HemisphereLight(0xfff0d8, 0x6a5a40, 1.8)); const k = new THREE.DirectionalLight(0xffe0b0, 1.0); k.position.set(4, 6, 5); S.add(k);
  plane(S, 40, 40, M2.grass, 0, 0, 0, -Math.PI / 2); plane(S, 2, 40, M2.path, 0, .01, 0, -Math.PI / 2, 0, 1, 20);
  const bld = lam({ map: T.plaster, color: 0xd8b088 }); box(S, 10, 4, 3, bld, 0, 2, -9); for (let i = -4; i <= 4; i++) box(S, .7, 1, .05, lam({ color: 0x3a4a5a }), i * 1.1, 2.4, -7.48);
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const x = sd * 2.2, z = 2 - i * 2.5; cyl(S, .1, .14, 1.4, 5, M2.bark, x, .7, z); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.9, 0), M2.sakura); c.position.set(x, 1.9, z); S.add(c); }
  const U = person(S, { shirt: 0x4a4a52, pants: 0x3a3a40, face: 'ueno', hat: 'fedora', hatCol: 0x2a2420, tie: true });
  const pts = []; const pm = basic({ color: 0xf4b8c8, side: THREE.DoubleSide }); for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.07, .05), pm); S.add(m); pts.push({ m, x: -2 + rnd() * 4, z: -3 + rnd() * 5, ph: rnd(), w: rnd() * 6 }); }
  return (t, lt) => { U.g.position.set(0, 0, -3 + lt * 1.0); U.g.rotation.y = 0; walk(U, t); for (const p of pts) { const y = 3 - ((t * .3 + p.ph * 3) % 3); p.m.position.set(p.x + .2 * Math.sin(t + p.w), y, p.z); p.m.rotation.set(t + p.w, t * 1.3, 0); } camera.position.set(.5, 1.45, 1.2 + lt * .7); camera.lookAt(0, 1.2, -3 + lt * 1.0); };
});
// calendar on a wall: Mei 1925
const calTex = tex(48, 64, g => { noise(g, 0, 0, 48, 64, 0xf4efe2, .02); px(g, 0, 0, col(0xc0281f), 48, 18); bitText(g, 'MEI', Math.round((48 - 34) / 2), 2, 2, col(0xffffff)); bitText(g, '1925', Math.round((48 - 23) / 2), 22, 1, col(0x2a2a2a)); for (let d = 0; d < 31; d++) { const c = d % 7, r = (d / 7) | 0; px(g, 3 + c * 6, 33 + r * 6, col(d === 20 ? 0xc0281f : 0x6a6a6a), 4, 4); } });
extra.calendar = mkScene(0x3a2a1f, S => {
  S.add(new THREE.HemisphereLight(0xffe2bc, 0x5c3f2c, 1.5)); plane(S, 8, 6, M.plaster, 0, 1.5, -1, 0, 0, 4, 3);
  const c = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.2, .03), [M.white, M.white, M.white, M.white, lam({ map: calTex }), M.white]); c.position.set(0, 1.5, -.97); S.add(c); box(S, .04, .04, .06, M2.black, 0, 2.12, -.95);
  return (t, lt) => { c.rotation.z = Math.sin(t * 1.5) * .01; camera.position.set(0, 1.5, lerp(1.6, .9, ease(clamp(lt / 3, 0, 1)))); camera.lookAt(0, 1.45, -1); };
});
// Ueno's empty desk: hat and coat, a lamp dimming
extra.office = mkScene(0x241a14, S => {
  S.add(new THREE.HemisphereLight(0x8a7a6a, 0x1a0c08, .7)); plane(S, 8, 6, M.wood, 0, 0, 0, -Math.PI / 2, 0, 4, 3); plane(S, 8, 3.4, M.plaster, 0, 1.7, -2, 0, 0, 4, 2);
  plane(S, 1.2, 1.1, M.sky, 1.4, 1.9, -1.98); box(S, 2.0, .08, 1.0, M.wood, 0, .8, -1.2); for (const dx of [-.9, .9]) box(S, .08, .8, .9, M.wood, dx, .4, -1.2);
  box(S, .6, .06, .45, M.white, -.3, .85, -1.1, 0, .2); box(S, .5, .9, .1, M.woodDark, .3, .45, -.4); box(S, .5, .08, .5, M.woodDark, .3, .5, -.6);
  const hat = new THREE.Group(); hat.position.set(.4, .84, -1.2); S.add(hat); const hm = lam({ color: 0x2a2420 }); box(hat, .4, .02, .38, hm, 0, 0, 0); box(hat, .26, .12, .24, hm, 0, .07, 0);
  const lamp = new THREE.PointLight(0xffc070, 4, 0, 1.6); lamp.position.set(-.6, 1.4, -1.2); S.add(lamp); cyl(S, .02, .02, .5, 5, M2.black, -.6, 1.1, -1.3); cyl(S, .05, .18, .16, 6, lam({ color: 0x3e5a3c, side: THREE.DoubleSide }), -.6, 1.38, -1.3);
  return (t, lt) => { lamp.intensity = lerp(4, 1.2, clamp(lt / 3, 0, 1)) + (Math.sin(t * 23) > .85 ? -.6 : 0); camera.position.set(.6, 1.45, lerp(1.3, .8, clamp(lt / 3, 0, 1))); camera.lookAt(0, .9, -1.2); };
});
// the newspaper story
const newsTex = tex(96, 128, g => {
  noise(g, 0, 0, 96, 128, 0xf0ead8, .03); bitText(g, 'TOKYO NEWS', Math.round((96 - 59) / 2), 5, 1, col(0x2a2a2a)); px(g, 5, 15, col(0x2a2a2a), 86, 1);
  bitText(g, 'HACHIKO', Math.round((96 - 82) / 2), 21, 2, col(0x2a2a2a)); bitText(g, 'ANJING SETIA', Math.round((96 - 71) / 2), 41, 1, col(0x6a2a2a));
  px(g, 8, 54, col(0x9a8a6a), 40, 44); px(g, 18, 70, col(0xf2dcaa), 20, 20); px(g, 20, 64, col(0xf2dcaa), 6, 8); px(g, 30, 64, col(0xf2dcaa), 6, 8); px(g, 23, 76, col(0x1a1a1a), 2, 2); px(g, 31, 76, col(0x1a1a1a), 2, 2);
  for (let i = 0; i < 14; i++) px(g, 52, 56 + i * 3, col(0x6a6a6a), 36, 1); for (let i = 0; i < 8; i++) px(g, 8, 104 + i * 3, col(0x6a6a6a), 80, 1);
});
extra.news = mkScene(0x3a2a1f, S => {
  S.add(new THREE.HemisphereLight(0xffe2bc, 0x5c3f2c, 1.6)); const k = new THREE.DirectionalLight(0xffc285, 1); k.position.set(2, 5, 3); S.add(k); plane(S, 6, 6, M.wood, 0, 0, 0, -Math.PI / 2, 0, 3, 3);
  const N = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.2, .01), [M.white, M.white, M.white, M.white, lam({ map: newsTex }), M.white]); N.rotation.x = -Math.PI / 2; S.add(N);
  return (t, lt) => { const a = smooth(0, .5, lt); N.position.y = lerp(1.0, .02, a); N.rotation.z = (1 - a) * 3; camera.position.set(0, lerp(1.9, 1.3, clamp(lt / 4, 0, 1)), .35); camera.lookAt(0, 0, 0); };
});
// the 2015 statue: Hachiko leaps into Ueno's arms
extra.statue = mkScene(0xe8c8a0, S => {
  S.add(new THREE.HemisphereLight(0xfff0d8, 0x6a5a40, 1.7)); const k = new THREE.DirectionalLight(0xffd8a0, 1.3); k.position.set(3, 5, 4); S.add(k);
  plane(S, 40, 40, M2.grass, 0, 0, 0, -Math.PI / 2); plane(S, 6, 6, M2.path, 0, .01, 0, -Math.PI / 2, 0, 3, 3);
  box(S, 1.6, .5, 1.2, M2.stone, 0, .25, 0);
  const U = person(S, { mat: M2.bronze }); U.g.position.set(.25, .5, -.15); U.g.rotation.y = -.5; U.A[-1].rotation.set(-1.2, 0, -.3); U.A[1].rotation.set(-1.5, 0, .2); U.head.rotation.set(.25, 0, 0);
  const D = dog.clone(true); D.traverse(o => { if (o.isMesh) o.material = o.geometry.type === 'CircleGeometry' ? new THREE.MeshBasicMaterial({ visible: false }) : M2.bronze; }); D.position.set(-.25, .75, .15); D.rotation.set(-.55, .6, 0); D.scale.setScalar(.8); S.add(D);
  for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) { const x = sd * (3 + i % 2), z = -3 - i * 2; cyl(S, .1, .14, 1.4, 5, M2.bark, x, .7, z); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), M2.sakura); c.position.set(x, 2, z); S.add(c); }
  const pts = []; const pm = basic({ color: 0xf4b8c8, side: THREE.DoubleSide }); for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.06, .045), pm); S.add(m); pts.push({ m, x: -2 + rnd() * 4, z: -2 + rnd() * 4, ph: rnd(), w: rnd() * 6 }); }
  return (t, lt, close) => {
    for (const p of pts) { const y = 3 - ((t * .3 + p.ph * 3) % 3); p.m.position.set(p.x + .2 * Math.sin(t + p.w), y, p.z); p.m.rotation.set(t + p.w, t * 1.3, 0); }
    if (close) { camera.position.set(lerp(1.9, 1.4, clamp(lt / 5, 0, 1)), 1.6, lerp(3.0, 2.5, clamp(lt / 5, 0, 1))); camera.lookAt(0, 1.2, 0); }
    else { const a = ease(clamp(lt / 4.5, 0, 1)); camera.position.set(lerp(-3, -1.2, a), lerp(3.2, 1.6, a), lerp(6, 3.6, a)); camera.lookAt(0, 1.1, 0); }
  };
});
function renderExtra(name, t, lt, arg) { const e = extra[name]; e.u(t, lt, arg); camera.updateMatrixWorld(); renderer.render(e.S, camera); }

// ---- the shot list
const SHOTS = [];
const add = (s, e, fn) => SHOTS.push({ s, e, fn });
add(0, AT(1, 'namanya'), (t, lt) => station(t, { cam: lerpV(CW, CM, smooth(0, 4, lt)), petals: true, yaw: .42 * smooth(.3, .8, lt), wag: .1 }));
add(AT(1, 'namanya'), AT(1, 'profesor'), (t, lt) => station(t, { cam: CC, petals: true, yaw: .42, perk: 1, wag: .2 }));
add(AT(1, 'profesor'), LS(2), (t, lt) => renderExtra('campus', t, lt));
add(LS(2), LS(3), (t, lt) => { const tk = AT(2, 'kereta') - LS(2), tp = AT(2, 'pintu') - LS(2), tu = AT(2, 'ueno') - LS(2); const k = clamp((lt - tp - .2) / 1.0, 0, 1);
  station(t, { cam: CUEN, petals: true, train: arrive(lt, tk - .6), yaw: .42 + (lt > tu ? -.3 : 0), pitch: lt > tu ? -.2 : 0, wag: lt > tp ? .5 : .15, ueno: lt > tp ? { x: lerp(1.0, .45, k), z: lerp(.25, -.55, k), ry: lerp(-Math.PI * .5, -Math.PI * .8, k), walk: k < 1, pat: lt > tu } : null }); });
add(LS(3), LS(4), (t, lt) => renderExtra('calendar', t, lt));
add(LS(4), LS(5), (t, lt) => { const tk = AT(4, 'kereta') - LS(4), tt = AT(4, 'tapi') - LS(4), dur = LS(5) - LS(4);
  station(t, { cam: lerpV(CUEN, CDOG, smooth(tt, dur, lt)), petals: true, train: lt < dur - 1.4 ? arrive(lt, tk - .6) : depart(dur - 1.4, lt), yaw: .42 - .9 * smooth(tt + .4, tt + 1.0, lt), pitch: .1 * smooth(tt + .4, tt + 1.0, lt), perk: 1 - .6 * smooth(tt, tt + 1, lt), wag: lt < tt ? .3 : .02 }); });
add(LS(5), LS(6), (t, lt) => renderExtra('office', t, lt));
add(LS(6), LS(7), (t, lt) => { const a = smooth(0, 1.6, lt); station(t, { cam: CW, look: 'eve', petals: true, dogX: lerp(-3.2, 0, a), dogBob: a < 1 ? Math.abs(Math.sin(lt * 14)) * .04 : 0, yaw: a < 1 ? 1.2 : .42, wag: .1 }); });
add(LS(7), LS(8), (t, lt) => station(t, { cam: CLOW, look: 'day', yaw: .42, wag: .05, perk: .7 }));
add(LS(8), LS(9), (t, lt) => station(t, { cam: [2.2, 1.6, 3.4, .5, .7, -1], look: 'eve', yaw: .9 * smooth(.3, .8, lt), pitch: .15, perk: 0, earsDown: true, wag: .01, worker: { x: 1.3, z: -1.2, ry: -Math.PI / 2 } }));
add(LS(9), LS(10), (t, lt) => { const th = AT(9, 'hujan') - LS(9), ts = AT(9, 'salju') - LS(9); const ph = lt < th ? 'eve' : lt < ts ? 'grey' : 'night';
  station(t, { cam: ph === 'eve' ? CM : ph === 'grey' ? [-1.2, 1.2, 3.8, 0, .5, -1] : [1.7, 1.25, 3.8, 0, .5, -1], look: ph, petals: ph === 'eve', rain: ph === 'grey', snow: ph === 'night', snowDog: ph === 'night' && lt > ts + .6, yaw: .42, perk: .8, wag: .02 }); });
add(LS(10), LS(11), (t, lt) => renderExtra('news', t, lt));
add(LS(11), LS(12), (t, lt) => { const d = LS(12) - LS(11); station(t, { cam: lerpV(CM, CC, smooth(0, d, lt)), look: 'night', snow: true, snowDog: true, yaw: .42 + .3 * Math.sin(lt * .5), pitch: .12, perk: .5, wag: .01 }); });
add(LS(12), LS(13), (t, lt) => renderExtra('statue', t, lt, false));
add(LS(13), END, (t, lt) => renderExtra('statue', t, lt, true));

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
window.renderFrame = (f) => {
  const t = f / 30; const sh = SHOTS.find(s => t >= s.s && t < s.e) || SHOTS[SHOTS.length - 1];
  sh.fn(t, t - sh.s); og.drawImage(renderer.domElement, 0, 0, 720, 1280); caption(t);
  const fade = clamp((t - (END - .8)) / .8, 0, 1); if (fade > 0) { og.fillStyle = `rgba(0,0,0,${fade})`; og.fillRect(0, 0, 720, 1280); }
};
window.grab = (q = .92) => out.toDataURL('image/jpeg', q);
await document.fonts.load('700 34px Inter');
for (const s of SHOTS) s.fn(s.s, 0);
window.READY = true;
