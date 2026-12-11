#!/usr/bin/env node
// Weapon details from the PAL disc -> data/weapons.json
//   com_data.rso  lsword_data (GS), sword_data (SnS), hammer_data, lance_data, lsword2_data (LS), axe_data (SwAxe):
//                 0x18-byte rows by weapon id: +0x02 rarity-1, +0x04 u32 price, +0x08 sharpness profile,
//                 +0x09 sharpness length, +0x0A u16 raw attack, +0x0D s8 affinity, +0x0E/+0x10 element/status
//                 (type, s8 value/10, negative = hidden), +0x12 slots, +0x13 phial
//   main.dol      pl_sharpness_tbl: 5 rows (GS+LS, SnS, Hammer, Lance, SwAxe) of 8 profiles x 7 u16 thresholds;
//                 bar length = min(450, length*50 + 150), +50 with Sharpness +1
//   com_data.rso  frame_data / barrel_data / stock_data: 0x24-byte rows by part id: +0x04 u16 raw attack (x1.2 in menu),
//                 +0x08 weight, +0x09 reload, +0x0A range x100, +0x0E u16 price (more fields below)
// Usage: node tools/disc/weapons.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { readRso, discDir, writeJson } = require('./lib');

const disc = discDir();
const r = readRso(path.join(disc, 'files/01/com_data.rso'));
const b = r.b;
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));

// sharpness rows: located by the first GS profile
const pat = Buffer.alloc(14);
[0x46, 0x64, 0xDC, 0x140, 0x17C, 0x1B8, 0x1C2].forEach((v, i) => pat.writeUInt16BE(v, i * 2));
const at = dol.indexOf(pat);
if (at < 0) throw new Error('pl_sharpness_tbl not found');
const rows = [0, 1, 2, 3, 4].map(k => Array.from({ length: 56 }, (_, i) => dol.readUInt16BE(at + k * 112 + i * 2)));
const bar = (row, prof, len, plus) => {
  const t = rows[row].slice(prof * 7, prof * 7 + 7), max = Math.min(450, len * 50 + 150 + (plus ? 50 : 0));
  const seg = []; let prev = 0;
  for (const x of t) { const e = Math.min(x, max); seg.push(Math.max(0, e - prev)); prev = Math.max(prev, e); }
  while (seg.length && !seg[seg.length - 1]) seg.pop();
  return seg;
};

// pl_gun_clip_table: 40 rows x 42 shell kinds (u8 rounds per load), located by its first row. Shell kind s is the
// ammo item 53 + s (pl_item_icon_kind_tbl; kind 37 has no item).
const clipAt = dol.indexOf(Buffer.from('030303020101010101010101010101010101010102020201020202020202010101010101010101010101', 'hex'));
if (clipAt < 0) throw new Error('pl_gun_clip_table not found');
const CLIP = Array.from({ length: 40 }, (_, i) => [...dol.subarray(clipAt + i * 42, clipAt + i * 42 + 42)]);

const MELEE = { GS: ['lsword_data', 0], SnS: ['sword_data', 1], Hammer: ['hammer_data', 2], Lance: ['lance_data', 3], LS: ['lsword2_data', 0], SwAxe: ['axe_data', 4] };
const sorted = Object.entries(r.exports).filter(([, a]) => a != null).sort((x, y) => x[1] - y[1]);
const sizeOf = name => { const i = sorted.findIndex(([k]) => k === name); return sorted[i + 1][1] - sorted[i][1]; };
const out = {};
for (const [k, [exp, row]] of Object.entries(MELEE)) {
  const base = r.exports[exp], n = Math.floor(sizeOf(exp) / 0x18);
  out[k] = {};
  for (let id = 1; id < n; id++) {
    const p = base + id * 0x18;
    if (!b.readUInt16BE(p + 0x0A)) continue;
    out[k][id] = { rar: b[p + 2] + 1, price: b.readUInt32BE(p + 4), slots: b[p + 0x12], sharp: bar(row, b[p + 8], b[p + 9], 0), sharpUp: bar(row, b[p + 8], b[p + 9], 1) };
  }
}
for (const [k, exp] of [['Frame', 'frame_data'], ['Barrel', 'barrel_data'], ['Stock', 'stock_data']]) {
  const base = r.exports[exp], n = Math.floor(sizeOf(exp) / 0x24);
  out[k] = {};
  for (let id = 1; id < n; id++) {
    const p = base + id * 0x24;
    // +0x02 rarity-1, +0x07 recoil, +0x10 frame deviation (0 none, 1/2 left, 3/4 right, 5/6 both; small/large)
    // or barrel deviation reduction, +0x11 slots, +0x12 s8 affinity (checked against mh3-data guns_raw)
    const o = { atk: Math.round(b.readUInt16BE(p + 4) * 1.2), wt: b[p + 8], rel: b[p + 9], rng: b.readUInt16BE(p + 0x0A) / 100, price: b.readUInt16BE(p + 0x0E),
      rar: b[p + 2] + 1, slots: b[p + 0x11], aff: b.readInt8(p + 0x12) };
    if (k !== 'Barrel') o.rec = b[p + 7];
    if (k === 'Frame') o.dev = b[p + 0x10];
    if (k === 'Barrel') o.devRed = b[p + 0x10];
    // ammo (decomp Pl/pl_act.cpp equip_gun_clip_get): +0x14 row of pl_gun_clip_table; a frame loads a shell kind only
    // when its bit is set in the u32[2] mask at +0x1C, barrels and stocks always add their row
    const crow = CLIP[b[p + 0x14]], am = {};
    for (let s = 0; s < 42; s++) {
      if (k === 'Frame' && !(b.readUInt32BE(p + 0x1C + (s >> 5) * 4) >>> (s & 31) & 1)) continue;
      if (crow && (crow[s] || k === 'Frame')) am[s] = crow[s];
    }
    if (Object.keys(am).length) o.ammo = am;
    out[k][id] = o;
  }
}
writeJson('weapons', out);
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Object.keys(v).length])));
