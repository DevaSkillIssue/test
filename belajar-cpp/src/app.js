/* ---------- penyimpanan progres (per browser) ---------- */
const KEY = "bengkel-cpp-v1";
let S = { done: [], ch: [], req: {}, quiz: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const has = (arr, v) => arr.includes(v);
const toggle = (arr, v, on) => { const i = arr.indexOf(v); if (on && i < 0) arr.push(v); if (!on && i >= 0) arr.splice(i, 1); };

/* ---------- util ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LVL = { 1: ["-O1", "Pemula"], 2: ["-O2", "Menengah"], 3: ["-O3", "Mahir"] };
const lvlChip = n => `<span class="lvl l${n}" title="Tingkat kesulitan">${LVL[n][0]} · ${LVL[n][1]}</span>`;
const modName = id => MODUL.find(m => m.id === id).nama;
const lessonById = id => PELAJARAN.find(l => l.id === id);

const KW = new Set("alignas alignof auto bool break case catch char char8_t char16_t char32_t class concept const consteval constexpr constinit const_cast continue co_await co_return co_yield decltype default delete do double dynamic_cast else enum explicit export extern false final float for friend goto if import inline int long module mutable namespace new noexcept nullptr operator override private protected public reinterpret_cast requires return short signed sizeof static static_assert static_cast struct switch template this throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while".split(" "));
function hl(src) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(^[ \t]*#[^\n]*)|(\b\d[\d.']*[a-zA-Z]*)|([A-Za-z_]\w*)/gm;
  let out = "", last = 0, m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = esc(m[0]);
    if (m[1]) out += m[0].startsWith("// =====") ? `<span class="t-f">${t}</span>` : `<span class="t-c">${t}</span>`;
    else if (m[2]) out += `<span class="t-s">${t}</span>`;
    else if (m[3]) out += `<span class="t-p">${t}</span>`;
    else if (m[4]) out += `<span class="t-n">${t}</span>`;
    else if (KW.has(m[0])) out += `<span class="t-k">${t}</span>`;
    else out += t;
    last = re.lastIndex;
  }
  return out + esc(src.slice(last));
}

// Compiler Explorer membaca state dari URL /clientstate/<base64 JSON>
function godbolt(src, compiler) {
  const c = { id: compiler || "g132", libs: [], options: "-std=c++23 -O1" };
  const st = { sessions: [{ id: 1, language: "c++", source: src, compilers: [],
    executors: [{ arguments: "", compiler: c, stdin: "", stdinVisible: true, compilerVisible: false, compilerOutputVisible: true, wrap: true }] }] };
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(st))));
  return "https://godbolt.org/clientstate/" + encodeURIComponent(b64);
}

const CODES = [];
function codeBlock(b) {
  const src = b.c.replace(/^\n+|\s+$/g, "");
  const i = CODES.push(src) - 1;
  const sh = b.lang === "sh";
  const runnable = !sh && !b.multi && /int main\s*\(/.test(src);
  return `<div class="code">
    <div class="code-h"><span>${sh ? "Terminal" : b.multi ? "C++ · beberapa file" : "C++"}</span>
      <button type="button" data-copy="${i}">Salin</button>
      ${runnable ? `<a href="${godbolt(src, b.gcc)}" target="_blank" rel="noopener" title="Buka & jalankan di Compiler Explorer">Jalankan ↗</a>` : ""}
    </div>
    <pre><code style="background:none;padding:0;font-size:1em">${sh ? esc(src) : hl(src)}</code></pre>
    ${b.out ? `<div class="out"><small>Output</small><pre>${esc(b.out)}</pre></div>` : ""}
  </div>`;
}
const safe = s => s.replace(/<(?!\/?(code|b|i|br)\b)/g, "&lt;");
const block = b => typeof b === "string" ? b.replace(/<table class="tbl">/g, '<div class="tblw"><table class="tbl">').replace(/<\/table>/g, "</table></div>") : codeBlock(b);

function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg; t.setAttribute("role", "status");
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}

/* ---------- progres ---------- */
function updateBuild() {
  const n = S.done.length, tot = PELAJARAN.length;
  $("#buildBar").style.width = (n / tot * 100) + "%";
  $("#buildLbl").textContent = `${n}/${tot} pelajaran`;
  $("#buildPct").textContent = Math.round(n / tot * 100) + "%";
}

function renderSide(active) {
  let h = `<a href="#beranda" class="${active === "beranda" ? "on" : ""}"><span class="ck">⌂</span>Beranda</a>`;
  for (const m of MODUL) {
    h += `<div class="grp">${m.nama}</div>`;
    for (const l of PELAJARAN.filter(x => x.mod === m.id)) {
      const d = has(S.done, l.id);
      h += `<a href="#l-${l.id}" class="${active === l.id ? "on" : ""} ${d ? "done" : ""}"><span class="ck">${d ? "✓" : "·"}</span>${l.judul}</a>`;
    }
  }
  h += `<div class="grp">Praktik</div><a href="#proyek" class="${active === "proyek" ? "on" : ""}"><span class="ck">▶</span>Semua Proyek (${PROYEK.length})</a>`;
  $("#side").innerHTML = h;
}

/* ---------- halaman ---------- */
function home() {
  const totalKuis = PELAJARAN.reduce((a, l) => a + l.kuis.length, 0);
  const totalCh = PELAJARAN.reduce((a, l) => a + l.tantangan.length, 0);
  const next = PELAJARAN.find(l => !has(S.done, l.id)) || PELAJARAN[0];
  const started = S.done.length > 0;
  return `<div class="page">
    <section class="hero">
      <div class="eyebrow"><span>Belajar C++ dari nol · C++11 sampai C++23</span></div>
      <h1>Halo, Deva. Ayo bikin program C++ pertamamu.</h1>
      <p>Materinya dipecah jadi pelajaran pendek. Setiap pelajaran punya penjelasan sederhana, contoh kode yang bisa langsung dijalankan, kuis cepat, dan tantangan. Setelah itu, terapkan semuanya di proyek.</p>
      <div class="term">$ g++ -std=c++23 belajar.cpp -o deva
$ ./deva
Progres: ${S.done.length} dari ${PELAJARAN.length} pelajaran selesai</div>
      <div class="stats"><span><b>${PELAJARAN.length}</b> pelajaran</span><span><b>${totalKuis}</b> soal kuis</span><span><b>${totalCh}</b> tantangan</span><span><b>${PROYEK.length}</b> proyek</span></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#l-${next.id}">${started ? "Lanjutkan: " + next.judul : "Mulai pelajaran 1"} →</a><a class="btn ghost" href="#proyek">Lihat proyek</a></div>
    </section>
    <h2>Cara belajar di sini</h2>
    <ul class="steps">
      <li><b>Baca, lalu jalankan.</b> Tombol <i>Jalankan ↗</i> membuka kode di Compiler Explorer. Ubah sedikit, lalu lihat apa yang terjadi.</li>
      <li><b>Jawab kuis</b> untuk memastikan konsepnya sudah nempel. Salah tidak apa-apa; setiap jawaban ada penjelasannya.</li>
      <li><b>Kerjakan tantangan sebelum membuka solusi.</b> Pakai petunjuk dulu. Tingkatnya ditandai seperti flag optimasi compiler: <span class="lvl l1">-O1</span> <span class="lvl l2">-O2</span> <span class="lvl l3">-O3</span>.</li>
      <li><b>Tandai selesai</b> di akhir pelajaran. Progresmu tersimpan di browser ini.</li>
    </ul>
    <h2>Peta materi</h2>
    <div class="mods">${MODUL.map(m => {
      const ls = PELAJARAN.filter(l => l.mod === m.id);
      const d = ls.filter(l => has(S.done, l.id)).length;
      return `<div class="mod"><h3>${m.nama}<small>${d}/${ls.length}</small></h3><div class="mini"><i style="width:${d / ls.length * 100}%"></i></div>
        <ol>${ls.map(l => `<li class="${has(S.done, l.id) ? "done" : ""}"><a href="#l-${l.id}">${l.judul}</a></li>`).join("")}</ol></div>`;
    }).join("")}</div>
    <p class="credit">Urutan dan cakupan materi mengikuti buku <i>Modern C++ for Absolute Beginners</i> (edisi ke-2, Apress 2023) karya Slobodan Dmitrović. Penjelasan, kuis, tantangan, dan proyek tambahan di sini ditulis ulang dalam Bahasa Indonesia sebagai pendamping buku.</p>
  </div>`;
}

function lesson(l) {
  const idx = PELAJARAN.indexOf(l), prev = PELAJARAN[idx - 1], next = PELAJARAN[idx + 1];
  const d = has(S.done, l.id);
  const best = S.quiz[l.id];
  return `<article class="page">
    <div class="eyebrow"><span>${modName(l.mod)}</span><span>·</span><span>Pelajaran ${idx + 1} dari ${PELAJARAN.length}</span><span>·</span><span>Buku: ${l.bab}</span></div>
    <h1>${l.judul}</h1>
    <div class="lead"><b>Intinya</b>${l.ringkas}</div>
    ${l.isi.map(block).join("\n")}

    <div class="sec"><h2>Kuis cepat</h2><small id="qscore">${best != null ? `skor terbaik ${best}/${l.kuis.length}` : `${l.kuis.length} soal`}</small></div>
    ${l.kuis.map((q, qi) => `<div class="q" data-q="${qi}"><p>${qi + 1}. ${esc(q.q)}</p><div class="opts">${q.o.map((o, oi) => `<button type="button" class="opt" data-o="${oi}">${esc(o)}</button>`).join("")}</div></div>`).join("")}

    <div class="sec"><h2>Tantangan</h2><small>coba sendiri dulu sebelum membuka solusi</small></div>
    ${l.tantangan.map((c, ci) => {
      const key = l.id + ":" + ci, ok = has(S.ch, key);
      return `<div class="ch ${ok ? "solved" : ""}">
        <div class="ch-h"><h3>${c.t}</h3>${lvlChip(c.lvl)}</div>
        <p>${safe(c.d)}</p>
        <details><summary>Petunjuk</summary><div><p>${safe(c.hint)}</p></div></details>
        <details><summary>Lihat solusi</summary><div>${codeBlock({ c: c.sol, multi: /\/\/ =====/.test(c.sol) })}</div></details>
        <label class="chk"><input type="checkbox" data-ch="${key}" ${ok ? "checked" : ""}> Sudah kuselesaikan sendiri</label>
      </div>`;
    }).join("")}

    <div class="pager">
      ${prev ? `<a class="btn ghost" href="#l-${prev.id}">← ${prev.judul}</a>` : `<span></span>`}
      <button type="button" class="btn ${d ? "okb" : ""}" id="doneBtn">${d ? "✓ Selesai" : "Tandai selesai"}</button>
      ${next ? `<a class="btn ghost" href="#l-${next.id}">${next.judul} →</a>` : `<a class="btn ghost" href="#proyek">Lanjut ke proyek →</a>`}
    </div>
  </article>`;
}

function projects() {
  return `<div class="page" style="max-width:1000px">
    <div class="eyebrow"><span>Praktik</span></div>
    <h1>Proyek</h1>
    <p>Proyek menggabungkan banyak pelajaran sekaligus. Kerjakan berurutan: tiga yang pertama untuk pemanasan, enam berikutnya diadaptasi dari Bab 41 buku (Project I–VI), dan sisanya proyek tambahan untuk latihan.</p>
    <div class="pgrid">${PROYEK.map(p => {
      const r = S.req[p.id] || [], pct = r.length / p.syarat.length * 100;
      return `<a class="pcard" href="#p-${p.id}">
        <div class="ch-h" style="gap:6px">${lvlChip(p.lvl)}${p.buku ? `<span class="lvl" style="background:var(--bg);color:var(--muted)">Buku: ${p.buku}</span>` : ""}</div>
        <h3>${p.judul}</h3><p>${p.desk}</p>
        <div class="meta"><span>${r.length}/${p.syarat.length} syarat</span></div><div class="mini"><i style="width:${pct}%"></i></div>
      </a>`;
    }).join("")}</div>
  </div>`;
}

function project(p) {
  const r = S.req[p.id] || [];
  const idx = PROYEK.indexOf(p), next = PROYEK[idx + 1];
  return `<article class="page">
    <div class="eyebrow"><a href="#proyek">← Semua proyek</a><span>·</span><span>Proyek ${idx + 1} dari ${PROYEK.length}</span>${p.buku ? `<span>·</span><span>Bab 41, ${p.buku}</span>` : ""}</div>
    <h1>${p.judul}</h1>
    <div class="ch-h">${lvlChip(p.lvl)}</div>
    <div class="lead"><b>Misi</b>${p.desk}</div>
    <h3>Pelajaran yang dipakai</h3>
    <div class="tags">${p.pakai.map(id => `<a href="#l-${id}">${lessonById(id).judul}</a>`).join("")}</div>
    <h3>Syarat <small style="font-family:var(--f-mono);font-weight:400;color:var(--muted);font-size:.8rem" id="reqCount">${r.length}/${p.syarat.length}</small></h3>
    <div class="ch">${p.syarat.map((s, i) => `<label class="chk"><input type="checkbox" data-req="${i}" ${r.includes(i) ? "checked" : ""}> <span>${safe(s)}</span></label>`).join("")}</div>
    <h3>Langkah yang disarankan</h3>
    <ol class="steps">${p.langkah.map(s => `<li>${safe(s)}</li>`).join("")}</ol>
    ${p.multi ? `<div class="tip">Proyek ini terdiri dari beberapa file. Simpan setiap bagian <code>// ===== nama =====</code> sebagai file terpisah, lalu compile semuanya bersama.</div>` : ""}
    <details><summary>Lihat contoh solusi (coba dulu sendiri!)</summary><div>${codeBlock({ c: p.sol, multi: p.multi })}</div></details>
    <div class="pager"><a class="btn ghost" href="#proyek">← Semua proyek</a>${next ? `<a class="btn ghost" href="#p-${next.id}">${next.judul} →</a>` : ""}</div>
  </article>`;
}

/* ---------- router ---------- */
let current = null;
function route() {
  const h = location.hash.slice(1) || "beranda";
  let html, active = h;
  if (h.startsWith("l-") && lessonById(h.slice(2))) { current = lessonById(h.slice(2)); html = lesson(current); active = current.id; }
  else if (h.startsWith("p-") && PROYEK.find(p => p.id === h.slice(2))) { current = PROYEK.find(p => p.id === h.slice(2)); html = project(current); active = "proyek"; }
  else if (h === "proyek") { current = null; html = projects(); }
  else { current = null; html = home(); active = "beranda"; }
  CODES.length = 0;
  $("#main").innerHTML = html;
  renderSide(active);
  updateBuild();
  $("#side").classList.remove("open");
  $("#menuBtn").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
}

/* ---------- interaksi ---------- */
document.addEventListener("click", e => {
  const cp = e.target.closest("[data-copy]");
  if (cp) {
    const txt = CODES[+cp.dataset.copy];
    const fallback = () => { const pre = cp.closest(".code").querySelector("pre"); const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast("Kode terpilih, tekan Ctrl+C"); };
    try { navigator.clipboard.writeText(txt).then(() => toast("Kode disalin"), fallback); } catch (err) { fallback(); }
    return;
  }
  const opt = e.target.closest(".opt");
  if (opt && current && current.kuis) {
    const qEl = opt.closest(".q"), qi = +qEl.dataset.q, q = current.kuis[qi], oi = +opt.dataset.o;
    qEl.querySelectorAll(".opt").forEach((b, i) => { b.disabled = true; if (i === q.a) b.classList.add("right"); });
    if (oi !== q.a) opt.classList.add("wrong");
    qEl.dataset.ok = oi === q.a ? "1" : "0";
    qEl.insertAdjacentHTML("beforeend", `<div class="expl"><b>${oi === q.a ? "Benar!" : "Belum tepat."}</b> ${esc(q.e)}</div>`);
    const all = [...document.querySelectorAll(".q")];
    if (all.every(x => x.dataset.ok)) {
      const score = all.filter(x => x.dataset.ok === "1").length;
      S.quiz[current.id] = Math.max(S.quiz[current.id] || 0, score); save();
      $("#qscore").textContent = `skor ${score}/${all.length}` + (score === all.length ? " · sempurna!" : "");
    }
    return;
  }
  if (e.target.id === "doneBtn" && current) {
    const on = !has(S.done, current.id);
    toggle(S.done, current.id, on); save();
    e.target.textContent = on ? "✓ Selesai" : "Tandai selesai";
    e.target.classList.toggle("okb", on);
    renderSide(current.id); updateBuild();
    if (on) toast(`"${current.judul}" selesai`);
    return;
  }
  if (e.target.id === "menuBtn") {
    const open = $("#side").classList.toggle("open");
    e.target.setAttribute("aria-expanded", String(open));
  }
});

document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.ch) { toggle(S.ch, t.dataset.ch, t.checked); save(); t.closest(".ch").classList.toggle("solved", t.checked); }
  if (t.dataset.req != null && current) {
    const r = S.req[current.id] = S.req[current.id] || [];
    toggle(r, +t.dataset.req, t.checked); save();
    $("#reqCount").textContent = `${r.length}/${current.syarat.length}`;
  }
});

addEventListener("hashchange", route);
route();
