# builds index.html: the low-poly skill's station + dog (template.html) + this reel's shots.part.js
import re, pathlib
here = pathlib.Path(__file__).parent
tpl = (here / '../../.claude/skills/low-poly/template.html').read_text().splitlines(keepends=True)
a = next(i for i, l in enumerate(tpl) if 'PS1 shader patch' in l)
b = next(i for i, l in enumerate(tpl) if l.startswith('const cap1 = '))
body = ''.join(tpl[a:b])
head = '''<!doctype html>
<html><head><meta charset="utf-8">
<style>@font-face{font-family:'Inter';font-weight:700;src:url(vendor/inter-700-normal.woff2) format('woff2')}html,body{margin:0;background:#000}#c{display:none}</style>
<script type="importmap">{"imports":{"three":"./vendor/three.module.js"}}</script>
</head><body><canvas id="c" width="360" height="640"></canvas><canvas id="out" width="720" height="1280"></canvas>
<script src="words.js"></script>
<script type="module">
import * as THREE from "three";
const SPEC = {"sign": "SHIBUYA", "prev": "EBISU", "next": "HARAJUKU", "snow": true};
const RW = 360, RH = 640;
let seed = 1925;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, k) => a + (b - a) * k;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
const scene = new THREE.Scene();
const FOG = 0x4a3426;
scene.background = new THREE.Color(FOG);
scene.fog = new THREE.Fog(FOG, 10, 30);
const camera = new THREE.PerspectiveCamera(52, RW / RH, 0.08, 80);
'''
(here / 'index.html').write_text(head + body + (here / 'shots.part.js').read_text() + '\n</script></body></html>\n')
print('index.html written')
