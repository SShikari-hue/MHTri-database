// Minimal BRRES reader: lists TEX0/PLT0, decodes GX texture formats to RGBA, writes PNG.
const fs = require('fs'), zlib = require('zlib');
function readGroup(b, off) { // index group at off: entries (skip root entry)
  const n = b.readUInt32BE(off + 4), out = [];
  for (let i = 1; i <= n; i++) {
    const e = off + 8 + i * 16;
    const nameOff = b.readUInt32BE(e + 8), dataOff = b.readUInt32BE(e + 12);
    let s = off + nameOff, t = s; while (b[t]) t++;
    out.push({ name: b.toString('latin1', s, t), data: off + dataOff });
  }
  return out;
}
function readBrres(file) {
  const b = fs.readFileSync(file);
  if (b.toString('latin1', 0, 4) !== 'bres') throw new Error('not bres');
  const root = b.readUInt16BE(0x0C);
  const top = readGroup(b, root + 8);
  const res = { b, tex: {}, plt: {} };
  for (const g of top) {
    const items = readGroup(b, g.data);
    for (const it of items) {
      const magic = b.toString('latin1', it.data, it.data + 4);
      if (magic === 'TEX0') res.tex[it.name] = it.data;
      if (magic === 'PLT0') res.plt[it.name] = it.data;
    }
  }
  return res;
}
function texInfo(b, o) {
  return { data: o + b.readUInt32BE(o + 0x10), w: b.readUInt16BE(o + 0x1C), h: b.readUInt16BE(o + 0x1E), fmt: b.readUInt32BE(o + 0x20) };
}
function pltColors(b, o) {
  if (o == null) return null;
  const fmt = b.readUInt32BE(o + 0x18), n = b.readUInt16BE(o + 0x1C), d = o + b.readUInt32BE(o + 0x10), out = [];
  for (let i = 0; i < n; i++) out.push(col16(b.readUInt16BE(d + i * 2), fmt === 0 ? 'ia8' : fmt === 1 ? '565' : '5a3'));
  return out;
}
function col16(v, kind) {
  if (kind === '565') return [((v >> 11) & 31) * 255 / 31 | 0, ((v >> 5) & 63) * 255 / 63 | 0, (v & 31) * 255 / 31 | 0, 255];
  if (kind === 'ia8') { const a = v >> 8, i = v & 255; return [i, i, i, a]; }
  if (v & 0x8000) return [((v >> 10) & 31) * 255 / 31 | 0, ((v >> 5) & 31) * 255 / 31 | 0, (v & 31) * 255 / 31 | 0, 255];
  return [((v >> 8) & 15) * 17, ((v >> 4) & 15) * 17, (v & 15) * 17, ((v >> 12) & 7) * 255 / 7 | 0];
}
const BLK = { 0: [8, 8, 4], 1: [8, 4, 8], 2: [8, 4, 8], 3: [4, 4, 16], 4: [4, 4, 16], 5: [4, 4, 16], 6: [4, 4, 32], 8: [8, 8, 4], 9: [8, 4, 8], 14: [8, 8, 4] };
function decode(b, info, pal) {
  const { w, h, fmt } = info; let p = info.data;
  const px = Buffer.alloc(w * h * 4);
  const put = (x, y, c) => { if (x < w && y < h) { const i = (y * w + x) * 4; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = c[3]; } };
  const [bw, bh] = BLK[fmt] || [4, 4];
  for (let by = 0; by < h; by += bh) for (let bx = 0; bx < w; bx += bw) {
    if (fmt === 14) { // CMPR: 4 sub-blocks of 4x4 DXT1
      for (let s = 0; s < 4; s++) {
        const c0 = b.readUInt16BE(p), c1 = b.readUInt16BE(p + 2), C = [col16(c0, '565'), col16(c1, '565')];
        if (c0 > c1) { C[2] = C[0].map((v, k) => k < 3 ? (2 * v + C[1][k]) / 3 | 0 : 255); C[3] = C[0].map((v, k) => k < 3 ? (v + 2 * C[1][k]) / 3 | 0 : 255); }
        else { C[2] = C[0].map((v, k) => k < 3 ? (v + C[1][k]) / 2 | 0 : 255); C[3] = [0, 0, 0, 0]; }
        for (let r = 0; r < 4; r++) { const row = b[p + 4 + r]; for (let c = 0; c < 4; c++) put(bx + (s & 1) * 4 + c, by + (s >> 1) * 4 + r, C[(row >> (6 - c * 2)) & 3]); }
        p += 8;
      }
      continue;
    }
    if (fmt === 6) { // RGBA8: AR plane then GB plane
      for (let i = 0; i < 16; i++) { const x = bx + (i & 3), y = by + (i >> 2); put(x, y, [b[p + i * 2 + 1], b[p + 32 + i * 2], b[p + 32 + i * 2 + 1], b[p + i * 2]]); }
      p += 64; continue;
    }
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      let c;
      switch (fmt) {
        case 0: { const v = (b[p + ((y * bw + x) >> 1)] >> (x & 1 ? 0 : 4)) & 15; c = [v * 17, v * 17, v * 17, v * 17]; break; }
        case 1: { const v = b[p + y * bw + x]; c = [v, v, v, v]; break; }
        case 2: { const v = b[p + y * bw + x]; const i = (v & 15) * 17; c = [i, i, i, (v >> 4) * 17]; break; }
        case 3: { const o = p + (y * bw + x) * 2; c = [b[o + 1], b[o + 1], b[o + 1], b[o]]; break; }
        case 4: c = col16(b.readUInt16BE(p + (y * bw + x) * 2), '565'); break;
        case 5: c = col16(b.readUInt16BE(p + (y * bw + x) * 2), '5a3'); break;
        case 8: { const v = (b[p + ((y * bw + x) >> 1)] >> (x & 1 ? 0 : 4)) & 15; c = pal ? pal[v] : [v * 17, v * 17, v * 17, 255]; break; }
        case 9: { const v = b[p + y * bw + x]; c = pal ? pal[v] : [v, v, v, 255]; break; }
        default: c = [255, 0, 255, 255];
      }
      put(bx + x, by + y, c);
    }
    p += BLK[fmt] ? 32 : 32;
  }
  return { w, h, px };
}
function png(w, h, px) {
  const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = buf => { let c = 0xFFFFFFFF; for (const x of buf) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h); for (let y = 0; y < h; y++) px.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
module.exports = { readBrres, texInfo, pltColors, decode, png };
if (require.main === module) {
  const r = readBrres(process.argv[2]);
  const pat = new RegExp(process.argv[3] || '.');
  for (const [n, o] of Object.entries(r.tex)) if (pat.test(n)) { const i = texInfo(r.b, o); console.log(n, i.w + 'x' + i.h, 'fmt' + i.fmt); }
}
