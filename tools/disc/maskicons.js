#!/usr/bin/env node
// Cha-Cha's Masks as pictures -> data/maskicons.json (SVG data URIs, by mask index; the build writes them to app/img)
//   The game has no 2D art of the Masks alone (its Cha-Cha menu shows the 3D model; the one 2D drawing, in 00/ec.tpl, is Cha-Cha wearing the Acorn Mask), so each Mask is drawn here from its own
//   model on the disc: files/12/maskNN.brres (NN = the mask index of chacha.json: 00 Acorn ... 06 False Felyne), its
//   MDL0 in bind pose with its base (_BM) texture, seen from the front and a little from the side, lit from the upper
//   left, on a transparent ground, as flat-coloured triangles (see draw).
//   icon: the same Acorn Mask (Cha-Cha's own, the one he starts with); the Cha-Cha menu entry uses it only when
//   data/menuicons.json lacks the game's 2D drawing of Cha-Cha (menuicons.js, from 00/ec.tpl).
// MDL0 v11 layout as in ~/Progetti/mhtri-hitzone/mesh.py: section offsets at +0x10 (0 defs, 1 bones, 2 positions, 5 uvs,
//   8 materials, 10 polygons, 11 textures), polygon display lists with indexed attributes.
// Usage: node tools/disc/maskicons.js --disc <extracted disc DATA dir>
'use strict';
const path = require('path');
const { discDir, writeJson } = require('./lib');
const { readBrres, texInfo, pltColors, decode } = require('./brres');

const disc = discDir();
const u8 = (d, o) => d[o], u16 = (d, o) => d.readUInt16BE(o), s16 = (d, o) => d.readInt16BE(o), u32 = (d, o) => d.readUInt32BE(o), s32 = (d, o) => d.readInt32BE(o);
const cstr = (d, o) => d.toString('latin1', o, d.indexOf(0, o));
const group = (d, g) => { const n = u32(d, g + 4), out = []; for (let k = 1; k <= n; k++) { const e = g + 8 + 16 * k; out.push([cstr(d, g + u32(d, e + 8)), g + u32(d, e + 12)]); } return out; };
const sec = (d, m, i) => u32(d, m + 0x10 + 4 * i);

function readModel(file) {
  const br = readBrres(file), d = br.b, m = d.indexOf('MDL0');
  const arrays = (i, full) => {
    const out = {}; if (!sec(d, m, i)) return out;
    for (const [, o] of group(d, m + sec(d, m, i))) {
      const idx = u32(d, o + 0x10), comp = u32(d, o + 0x14), fmt = u32(d, o + 0x18), div = d[o + 0x1C], stride = d[o + 0x1D], n = u16(d, o + 0x1E), base = o + u32(d, o + 8);
      const k = i === 2 ? (comp === 1 ? 3 : 2) : (comp === 1 ? 2 : 1), sz = [1, 1, 2, 2, 4][fmt], pts = [];
      const rd = [(p) => d[p], (p) => d.readInt8(p), (p) => u16(d, p), (p) => s16(d, p), (p) => d.readFloatBE(p)][fmt];
      for (let j = 0; j < n; j++) { const v = []; for (let c = 0; c < k; c++) { const x = rd(base + j * stride + c * sz); v.push(fmt === 4 ? x : x / (1 << div)); } while (v.length < full) v.push(0); pts.push(v); }
      out[idx] = pts;
    }
    return out;
  };
  const pos = arrays(2, 3), uvs = arrays(5, 2);
  // bones: matrix id -> bind world 3x4 (single-bone vertices are stored in bone space)
  const M = {};
  for (const [, o] of group(d, m + sec(d, m, 1))) { const w = []; for (let k = 0; k < 12; k++) w.push(d.readFloatBE(o + 0x70 + 4 * k)); M[s32(d, o + 0x10)] = w; }
  // materials -> base texture: the texture groups list (material, layer) references; take the _BM one
  const matIdx = {}; for (const [, o] of group(d, m + sec(d, m, 8))) matIdx[o] = u32(d, o + 0xC);
  const base = {};
  if (sec(d, m, 11)) for (const [tn, o] of group(d, m + sec(d, m, 11))) {
    const n = u32(d, o);
    for (let k = 0; k < n; k++) { const mo = s32(d, o + 4 + 8 * k), mi = matIdx[o + mo]; if (mi == null) continue; if (base[mi] == null || (/_BM/.test(tn) && !/_BM/.test(base[mi]))) base[mi] = tn; }
  }
  const polyTex = {}, defs = Object.fromEntries(group(d, m + sec(d, m, 0)));
  for (const key of ['DrawOpa', 'DrawXlu']) { let o = defs[key]; if (o == null) continue; while (d[o] === 4) { polyTex[u16(d, o + 3)] = base[u16(d, o + 1)]; o += 8; } }
  const tex = {}, getTex = n => n && (tex[n] || (tex[n] = br.tex[n] != null ? decode(d, texInfo(d, br.tex[n]), br.plt[n] != null ? pltColors(d, br.plt[n]) : null) : null));
  const xf = (w, v) => [w[0] * v[0] + w[1] * v[1] + w[2] * v[2] + w[3], w[4] * v[0] + w[5] * v[1] + w[6] * v[2] + w[7], w[8] * v[0] + w[9] * v[1] + w[10] * v[2] + w[11]];
  const tris = [];
  group(d, m + sec(d, m, 10)).forEach(([, o], pi) => {
    const node = s32(d, o + 8), lo = u32(d, o + 0xC), hi = u32(d, o + 0x10), dlLen = u32(d, o + 0x28), dl = o + 0x24 + u32(d, o + 0x2C);
    const vid = s16(d, o + 0x48), uvid = s16(d, o + 0x50), pidx = u32(d, o + 0x3C);
    const attrs = [];
    if (lo & 1) attrs.push(['pnm', 1]);
    for (let t = 0; t < 8; t++) if (lo >> (1 + t) & 1) attrs.push(['tm', 1]);
    ['pos', 'nrm', 'c0', 'c1'].forEach((nm, k) => { const t = lo >> (9 + 2 * k) & 3; if (t) attrs.push([nm, t === 3 ? 2 : 1]); });
    for (let t = 0; t < 8; t++) { const ty = hi >> (2 * t) & 3; if (ty) attrs.push(['uv' + t, ty === 3 ? 2 : 1]); }
    const P = pos[vid], UV = uvs[uvid], T = getTex(polyTex[pidx]);
    let p = dl; const end = dl + dlLen, slots = {};
    while (p < end) {
      const c = d[p];
      if (c === 0) { p++; continue; }
      if (c === 0x08) { p += 6; continue; }
      if (c === 0x10) { p += 5 + 4 * (u16(d, p + 1) + 1); continue; }
      if (c === 0x20 || c === 0x28 || c === 0x30 || c === 0x38) { const v = u32(d, p + 1); if (c === 0x20) slots[(v & 0xFFF) / 12] = v >>> 16; p += 5; continue; }
      if (!(c & 0x80)) break;
      const prim = c & 0xF8, n = u16(d, p + 1); p += 3; const vs = [];
      for (let i = 0; i < n; i++) {
        const r = {}; for (const [a, sz] of attrs) { r[a] = sz === 1 ? d[p] : u16(d, p); p += sz; }
        const mid = node >= 0 ? node : slots[(r.pnm ?? 0) / 3], w = M[mid];
        vs.push({ v: w ? xf(w, P[r.pos]) : P[r.pos], uv: UV && r.uv0 != null ? UV[r.uv0] : null });
      }
      const add = (a, b, c2) => tris.push({ p: [a, b, c2], tex: T });
      if (prim === 0x90) for (let i = 0; i + 2 < n; i += 3) add(vs[i], vs[i + 1], vs[i + 2]);
      else if (prim === 0x98) for (let i = 0; i + 2 < n; i++) i % 2 ? add(vs[i + 1], vs[i], vs[i + 2]) : add(vs[i], vs[i + 1], vs[i + 2]);
      else if (prim === 0xA0) for (let i = 1; i + 1 < n; i++) add(vs[0], vs[i], vs[i + 1]);
      else if (prim === 0x80) for (let i = 0; i + 3 < n; i += 4) { add(vs[i], vs[i + 1], vs[i + 2]); add(vs[i], vs[i + 2], vs[i + 3]); }
    }
  });
  return tris;
}

// the Mask as an SVG: the model's triangles, projected and split until each is about E units across, each filled with
// its texels' average colour times a light term; only the pieces that own a pixel of a depth buffer are kept (the rest
// are hidden), painted far to near, in paths grouped by colour (each stroked in its fill to close the seams)
function draw(tris, { yaw = 0.35, pitch = -0.12, V = 64, E = 4, Z = 12 } = {}) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const rot = ([x, y, z]) => { [x, z] = [cy * x + sy * z, -sy * x + cy * z]; [y, z] = [cp * y - sp * z, sp * y + cp * z]; return [x, y, z]; };
  const R = tris.map(t => t.p.map(q => rot(q.v)));
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const t of R) for (const [x, y] of t) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const sc = V * 0.94 / Math.max(x1 - x0, y1 - y0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const L = [0.3, 0.5, 0.8].map(a => a / Math.hypot(0.3, 0.5, 0.8));
  const texel = (T, u, v) => { const tx = ((Math.floor(u * T.w) % T.w) + T.w) % T.w, ty = ((Math.floor(v * T.h) % T.h) + T.h) % T.h, o = (ty * T.w + tx) * 4; return T.px.subarray(o, o + 4); };
  // split into small pieces: vertex = [x, y, z, u, v]
  const pieces = [];
  const split = (a, b, c, T, sh) => {
    const e = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(b[0] - c[0], b[1] - c[1]), Math.hypot(c[0] - a[0], c[1] - a[1]));
    if (e > E) { const m = (p, q) => p.map((x, k) => (x + q[k]) / 2), ab = m(a, b), bc = m(b, c), ca = m(c, a); split(a, ab, ca, T, sh); split(ab, b, bc, T, sh); split(ca, bc, c, T, sh); split(ab, bc, ca, T, sh); return; }
    let col = [170, 150, 120];
    if (T && a[3] != null) {
      const pts = [[1 / 3, 1 / 3], [2 / 3, 1 / 6], [1 / 6, 2 / 3], [1 / 6, 1 / 6]], acc = [0, 0, 0]; let n = 0;
      if (texel(T, (a[3] + b[3] + c[3]) / 3, (a[4] + b[4] + c[4]) / 3)[3] < 100) return;      // a cut-out texel
      for (const [w1, w2] of pts) { const w0 = 1 - w1 - w2, t = texel(T, w0 * a[3] + w1 * b[3] + w2 * c[3], w0 * a[4] + w1 * b[4] + w2 * c[4]); if (t[3] >= 100) { acc[0] += t[0]; acc[1] += t[1]; acc[2] += t[2]; n++; } }
      col = acc.map(x => x / n);
    }
    pieces.push({ p: [a, b, c], z: (a[2] + b[2] + c[2]) / 3, col: col.map(x => Math.min(255, Math.round(x * sh / Z) * Z)) });
  };
  tris.forEach((t, ti) => {
    const p = R[ti], uv = t.p.map(q => q.uv);
    const a = [0, 1, 2].map(k => p[1][k] - p[0][k]), b = [0, 1, 2].map(k => p[2][k] - p[0][k]);
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nl = Math.hypot(...n) || 1;
    const sh = 0.45 + 0.55 * Math.abs((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / nl);
    const v = p.map(([x, y, z], k) => [(x - mx) * sc + V / 2, V / 2 - (y - my) * sc, z * sc, uv[k] ? uv[k][0] : null, uv[k] ? uv[k][1] : null]);
    split(v[0], v[1], v[2], t.tex, sh);
  });
  // visibility: a depth buffer at 8 pixels a unit, each pixel keeping the nearest piece
  const S = V * 8, k8 = 8, zb = new Float64Array(S * S).fill(-Infinity), id = new Int32Array(S * S).fill(-1);
  pieces.forEach((q, qi) => {
    const s = q.p.map(v => [v[0] * k8, v[1] * k8, v[2]]), [[X0, Y0, Z0], [X1, Y1, Z1], [X2, Y2, Z2]] = s, den = (Y1 - Y2) * (X0 - X2) + (X2 - X1) * (Y0 - Y2);
    if (Math.abs(den) < 1e-9) return;
    for (let y = Math.max(0, Math.floor(Math.min(Y0, Y1, Y2))); y <= Math.min(S - 1, Math.ceil(Math.max(Y0, Y1, Y2))); y++)
      for (let x = Math.max(0, Math.floor(Math.min(X0, X1, X2))); x <= Math.min(S - 1, Math.ceil(Math.max(X0, X1, X2))); x++) {
        const X = x + 0.5, Y = y + 0.5, w0 = ((Y1 - Y2) * (X - X2) + (X2 - X1) * (Y - Y2)) / den, w1 = ((Y2 - Y0) * (X - X2) + (X0 - X2) * (Y - Y2)) / den, w2 = 1 - w0 - w1;
        if (w0 < 0 || w1 < 0 || w2 < 0) continue;
        const z = w0 * Z0 + w1 * Z1 + w2 * Z2, i = y * S + x;
        if (z > zb[i]) { zb[i] = z; id[i] = qi; }
      }
  });
  const seen = new Set(id); seen.delete(-1);
  const vis = [...seen].map(i => pieces[i]).sort((a, b) => a.z - b.z);
  // paths by colour, in the order each colour is first needed far to near
  const groups = new Map(), f = x => (Math.round(x * 10) / 10).toString().replace(/^0\./, '.').replace(/^-0\./, '-.');
  for (const q of vis) { const c = '#' + q.col.map(x => x.toString(16).padStart(2, '0')).join(''); if (!groups.has(c)) groups.set(c, []); groups.get(c).push('M' + q.p.map(v => f(v[0]) + ' ' + f(v[1])).join('L') + 'z'); }
  const body = [...groups].map(([c, d]) => `<path fill="${c}" stroke="${c}" d="${d.join('')}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${V} ${V}"><g stroke-width=".25" stroke-linejoin="round">${body}</g></svg>`;
  return { svg, n: vis.length };
}

const masks = [];
for (let i = 0; i < 7; i++) {
  const tris = readModel(path.join(disc, 'files/12/mask' + String(i).padStart(2, '0') + '.brres'));
  if (tris.length < 100) throw new Error('mask ' + i + ': only ' + tris.length + ' triangles');
  const { svg, n } = draw(tris);
  masks.push('data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'));
  console.log('mask', i, tris.length, 'triangles ->', n, 'visible pieces,', (svg.length / 1024).toFixed(1), 'KB');
}
writeJson('maskicons', { masks, icon: masks[0] });
