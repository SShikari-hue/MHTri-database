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
const { readRso, textTable, discDir, writeJson } = require('./lib');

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
// gun_level_bonus_tbl: rows of 7 s16; a part's attack at level L is its base (+0x04) plus entries 1..L-1 of row +0x03
// (decomp equip_gun_level_bonus_get). Located by its first two rows.
const growPat = Buffer.alloc(28); [0, 20, 20, 30, 10, 10, 10, 0, 20, 20, 20, 20, 10, 10].forEach((v, i) => growPat.writeInt16BE(v, i * 2));
const growAt = dol.indexOf(growPat);
if (growAt < 0) throw new Error('gun_level_bonus_tbl not found');
const growRow = k => Array.from({ length: 6 }, (_, i) => dol.readInt16BE(growAt + (k * 7 + 1 + i) * 2));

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
    out[k][id] = { raw: b.readUInt16BE(p + 0x0A), rar: b[p + 2] + 1, price: b.readUInt32BE(p + 4), slots: b[p + 0x12], sharp: bar(row, b[p + 8], b[p + 9], 0), sharpUp: bar(row, b[p + 8], b[p + 9], 1) };
  }
}
// part names by row (data00 block 2: table 0 frames, 1 stocks, 2 barrels); the build pairs parts by these names
const PART_NAMES = { Frame: textTable(disc, 'data00', 2, 0), Stock: textTable(disc, 'data00', 2, 1), Barrel: textTable(disc, 'data00', 2, 2) };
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
    if (k !== 'Stock') o.base = b.readUInt16BE(p + 4), o.grow = growRow(b[p + 3]);
    // ammo (decomp Pl/pl_act.cpp equip_gun_clip_get): +0x14 row of pl_gun_clip_table; a frame loads a shell kind only
    // when its bit is set in the u32[2] mask at +0x1C, barrels and stocks always add their row
    const crow = CLIP[b[p + 0x14]], am = {};
    for (let s = 0; s < 42; s++) {
      if (k === 'Frame' && !(b.readUInt32BE(p + 0x1C + (s >> 5) * 4) >>> (s & 31) & 1)) continue;
      if (crow && (crow[s] || k === 'Frame')) am[s] = crow[s];
    }
    if (Object.keys(am).length) o.ammo = am;
    if (PART_NAMES[k][id]) o.n = PART_NAMES[k][id];
    out[k][id] = o;
  }
}
// shots: quest_data.rso holds the bowgun shell's attack records (_HIT_DATA, 0x1A bytes, decomp stage/shell.h), indexed
// by the shot kind (the shell stores the kind as its record index; the table is the base the shell code hands
// shell_attack_set). Per record: +0x04 s16 the hit's value (damage; for Recovery S the health it gives back),
// +0x0C u16 element/status bits (0x10 fire, 0x20 water, 0x40 thunder, 0x200 ice, 0x80 dragon, 0x02 poison,
// 0x04 paralysis, 0x01 sleep, 0x08 tranquilize: the bits Pl/pl_hit.cpp reads), +0x0E u8 their value.
// Kinds 0-29 only: from 30 on (Demon, Armor, Sub, Exhaust, Slicing, Wyvernfire) the shell code builds the hits itself.
// Hit counts (Pierce, Pellet) and Crag/Clust explosions are also set by that code: not decoded.
const qd = readRso(path.join(disc, 'files/01/quest_data.rso'));
const shotAt = qd.b.indexOf(Buffer.from('0002006300060100000a0001', 'hex'));
if (shotAt < 0) throw new Error('shot attack records not found');
const FLAGS = [[0x10, 'fire'], [0x20, 'water'], [0x40, 'thunder'], [0x200, 'ice'], [0x80, 'dragon'], [0x02, 'poison'], [0x04, 'para'], [0x01, 'sleep'], [0x08, 'tranq']];
out.shots = {};
for (let k = 0; k < 30; k++) {
  const p = shotAt + k * 0x1A, bits = qd.b.readUInt16BE(p + 0x0C), v = qd.b[p + 0x0E];
  const o = qd.b[p + 6] === 0x1F ? { heal: qd.b.readInt16BE(p + 4) } : { dmg: qd.b.readInt16BE(p + 4) };
  for (const [bit, name] of FLAGS) if (bits & bit) o[name] = v;
  out.shots[k] = o;
}
// shot parameters: 0x28-byte rows by shot kind, right after the attack records' size table (the shell reads row
// kind * 0x28 at set-up: speed, gravity...). The last two bytes are the flight type and its count: type 8 pierces that
// many times (Pierce S 3/4/5, Water/Thunder/Freeze S 3, Dragon S 5), type 9 on Pellet S fires that many pellets
// (3/4/5). Only those two are read; the other types are not decoded.
const parAt = qd.b.indexOf(Buffer.from('0019000000000001433e0000c1200000', 'hex'));
if (parAt < 0) throw new Error('shot parameter rows not found');
for (let k = 0; k < 30; k++) {
  const p = parAt + k * 0x28, type = qd.b[p + 0x26], n = qd.b[p + 0x27];
  if (type === 8) out.shots[k].hits = n;
  if (type === 9 && k >= 6 && k <= 8) out.shots[k].pellets = n;
}
// the game's reload (0-9) and recoil (0-6) ratings, data00 block 4 tables 56 and 57
const t56 = textTable(disc, 'data00', 4, 56), t57 = textTable(disc, 'data00', 4, 57);
out.gunText = { reload: t56.slice(0, 10), recoil: t57.slice(0, 7) };
writeJson('weapons', out);
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Object.keys(v).length])));
