#!/usr/bin/env node
// Cha-Cha's Masks as pictures -> data/maskicons.json (PNG data URIs, by mask index)
//   The game has no 2D art of the Masks (its Cha-Cha menu shows the 3D model), so each Mask is drawn here from its own
//   model on the disc: files/12/maskNN.brres (NN = the mask index of chacha.json: 00 Acorn ... 06 False Felyne), its
//   MDL0 in bind pose with its base (_BM) texture, seen from the front and a little from the side, lit from the upper
//   left, on a transparent ground. A small software rasterizer: depth buffer, 3x supersampling, alpha-tested texels.
//   icon: the same Acorn Mask (Cha-Cha's own, the one he starts with), for the Cha-Cha menu entry.
// MDL0 v11 layout as in ~/Progetti/mhtri-hitzone/mesh.py: section offsets at +0x10 (0 defs, 1 bones, 2 positions, 5 uvs,
//   8 materials, 10 polygons, 11 textures), polygon display lists with indexed attributes.
// Usage: node tools/disc/maskicons.js --disc <extracted disc DATA dir>
'use strict';
const path = require('path');
const { discDir, writeJson } = require('./lib');
const { readBrres, texInfo, pltColors, decode, png } = require('./brres');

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

function draw(tris, { yaw = 0.35, pitch = -0.12, size = 128, ss = 3 } = {}) {
  const S = size * ss, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const rot = ([x, y, z]) => { [x, z] = [cy * x + sy * z, -sy * x + cy * z]; [y, z] = [cp * y - sp * z, sp * y + cp * z]; return [x, y, z]; };
  const R = tris.map(t => t.p.map(q => rot(q.v)));
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const t of R) for (const [x, y] of t) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const sc = S * 0.92 / Math.max(x1 - x0, y1 - y0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const px = Buffer.alloc(S * S * 4), zb = new Float64Array(S * S).fill(-Infinity);
  const L = [0.3, 0.5, 0.8].map(a => a / Math.hypot(0.3, 0.5, 0.8));
  tris.forEach((t, ti) => {
    const p = R[ti], s = p.map(([x, y, z]) => [(x - mx) * sc + S / 2, S / 2 - (y - my) * sc, z]);
    const a = [0, 1, 2].map(k => p[1][k] - p[0][k]), b = [0, 1, 2].map(k => p[2][k] - p[0][k]);
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nl = Math.hypot(...n) || 1;
    const sh = 0.45 + 0.55 * Math.abs((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / nl);
    const [[X0, Y0, Z0], [X1, Y1, Z1], [X2, Y2, Z2]] = s, den = (Y1 - Y2) * (X0 - X2) + (X2 - X1) * (Y0 - Y2);
    if (Math.abs(den) < 1e-9) return;
    const T = t.tex, uv = t.p.map(q => q.uv);
    for (let y = Math.max(0, Math.floor(Math.min(Y0, Y1, Y2))); y <= Math.min(S - 1, Math.ceil(Math.max(Y0, Y1, Y2))); y++)
      for (let x = Math.max(0, Math.floor(Math.min(X0, X1, X2))); x <= Math.min(S - 1, Math.ceil(Math.max(X0, X1, X2))); x++) {
        const X = x + 0.5, Y = y + 0.5, w0 = ((Y1 - Y2) * (X - X2) + (X2 - X1) * (Y - Y2)) / den, w1 = ((Y2 - Y0) * (X - X2) + (X0 - X2) * (Y - Y2)) / den, w2 = 1 - w0 - w1;
        if (w0 < 0 || w1 < 0 || w2 < 0) continue;
        const z = w0 * Z0 + w1 * Z1 + w2 * Z2, i = y * S + x;
        if (z <= zb[i]) continue;
        let c = [170, 150, 120, 255];
        if (T && uv[0]) {
          const u = w0 * uv[0][0] + w1 * uv[1][0] + w2 * uv[2][0], v = w0 * uv[0][1] + w1 * uv[1][1] + w2 * uv[2][1];
          const tx = ((Math.floor(u * T.w) % T.w) + T.w) % T.w, ty = ((Math.floor(v * T.h) % T.h) + T.h) % T.h, o = (ty * T.w + tx) * 4;
          c = [T.px[o], T.px[o + 1], T.px[o + 2], T.px[o + 3]];
          if (c[3] < 100) continue;
        }
        zb[i] = z; px[i * 4] = c[0] * sh; px[i * 4 + 1] = c[1] * sh; px[i * 4 + 2] = c[2] * sh; px[i * 4 + 3] = 255;
      }
  });
  // box-filter the supersampled image down (colour weighted by coverage)
  const out = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let j = 0; j < ss; j++) for (let k = 0; k < ss; k++) { const o = ((y * ss + j) * S + x * ss + k) * 4, al = px[o + 3] / 255; r += px[o] * al; g += px[o + 1] * al; b += px[o + 2] * al; a += al; }
    const o = (y * size + x) * 4; if (a) { out[o] = r / a; out[o + 1] = g / a; out[o + 2] = b / a; } out[o + 3] = 255 * a / (ss * ss);
  }
  return 'data:image/png;base64,' + png(size, size, out).toString('base64');
}

const masks = [];
for (let i = 0; i < 7; i++) {
  const tris = readModel(path.join(disc, 'files/12/mask' + String(i).padStart(2, '0') + '.brres'));
  if (tris.length < 100) throw new Error('mask ' + i + ': only ' + tris.length + ' triangles');
  masks.push(draw(tris));
  console.log('mask', i, tris.length, 'triangles');
}
writeJson('maskicons', { masks, icon: masks[0] });
