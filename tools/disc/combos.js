#!/usr/bin/env node
// Combination list from the PAL disc -> data/combos.json   (decomp: lobby/lb_companion_ui.cpp, lb_combo_*)
//   main.dol .data  lb_combo_recipe_tbl: 8-byte rows {s16 partner, s16 result, s8 rate class, u8 yield index,
//                   u8 known bit (= row index), u8 flags (bit 0 hidden)}; followed by lb_combo_index_tbl
//                   {u16 first ingredient, u8 count, u8 first row} ... {0xFFFF} (0x130 bytes), lb_combo_pair_tbl (0x210:
//                   {u16 a, u16 b} in the order of the in-game combination list),
//                   lb_combo_yield_odds (9 pointers to {min, chance of min, chance of min+1, ...}), lb_combo_yield_tbl
//   main.dol .sdata lb_combo_base_rates (6 classes + NUL) then lb_combo_bonus_rates
//   The tables are found by shape, since the PAL addresses differ from the US build.
// Usage: node tools/disc/combos.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { discDir, writeJson } = require('./lib');

const b = fs.readFileSync(path.join(discDir(), 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ i, off: b.readUInt32BE(i * 4), addr: b.readUInt32BE(0x48 + i * 4), size: b.readUInt32BE(0x90 + i * 4) });
const a2o = a => { const s = secs.find(s => s.size && a >= s.addr && a < s.addr + s.size); return s ? s.off + (a - s.addr) : null; };

// index table: >= 50 rows of ascending items whose "first" fields run contiguously, then 0xFFFF
let idx = -1, rows = [];
for (let o = 0; o + 8 <= b.length && idx < 0; o += 4) {
  const r = []; let p = o, next = 0;
  while (p + 4 <= b.length && b.readUInt16BE(p) !== 0xFFFF) {
    const it = b.readUInt16BE(p), n = b[p + 2], f = b[p + 3];
    if (!n || f !== next || (r.length && it <= r[r.length - 1][0]) || it > 746) break;
    r.push([it, n, f]); next += n; p += 4;
  }
  if (r.length >= 50 && b.readUInt16BE(p) === 0xFFFF) { idx = o; rows = r; }
}
if (idx < 0) throw new Error('lb_combo_index_tbl not found');
const total = rows.reduce((a, r) => a + r[1], 0);
const base = idx - total * 8;
for (let k = 0; k < total; k++) if (b[base + k * 8 + 6] !== k) throw new Error('recipe table misaligned at row ' + k);
const oddsAt = idx + 0x130 + 0x210, yieldAt = oddsAt + 0x24;
const odds = [];
for (let k = 0; k < 9; k++) {
  const o = a2o(b.readUInt32BE(oddsAt + k * 4));
  if (o == null) { odds.push(null); continue; }
  const min = b[o], dist = []; let sum = 0;
  for (let j = 1; sum < 100 && j < 10; j++) { dist.push(b[o + j]); sum += b[o + j]; }
  odds.push({ min, dist });
}
// base rates: in .sdata, 6 bytes 50..100 + NUL, then 8 bonus bytes starting with 0 and increasing
let rates = null;
for (const s of secs.filter(s => s.size && s.i >= 7)) for (let o = s.off; o + 16 < s.off + s.size && !rates; o += 4) {
  const v = [...b.slice(o, o + 6)], w = [...b.slice(o + 8, o + 14)];
  if (b[o + 6] === 0 && v.every(x => x >= 50 && x <= 100) && v.includes(100) && w[0] === 0 && w.every((x, i) => !i || x > w[i - 1])) rates = v;
}
if (!rates) throw new Error('lb_combo_base_rates not found');

const combos = [];
for (const [a, n, f] of rows) for (let k = 0; k < n; k++) {
  const p = base + (f + k) * 8;
  if (b[p + 7] & 1) continue; // hidden
  const y = odds[b[p + 5]];
  combos.push({ a, b: b.readInt16BE(p), r: b.readInt16BE(p + 2), rate: rates[b[p + 4]], min: y ? y.min : 1, max: y ? y.min + y.dist.length - 1 : 1, dist: y ? y.dist : [100] });
}
// lb_combo_pair_tbl: the order of the in-game combination list (menu_combo_list_build walks pairs 0..130 and shows
// each one whose recipe applies, its two ingredients as the pair writes them)
const pairs = [];
for (let k = 0; k < 131; k++) pairs.push([b.readUInt16BE(idx + 0x130 + k * 4), b.readUInt16BE(idx + 0x130 + k * 4 + 2)]);
const used = new Set(), ordered = [];
pairs.forEach(([x, y], k) => {
  const c = combos.find(c => !used.has(c) && ((c.a === x && c.b === y) || (c.a === y && c.b === x)));
  if (!c) return;
  used.add(c); ordered.push({ n: k + 1, ...c, a: x, b: y }); // n: the recipe's number, its place in the full list
});
const rest = combos.filter(c => !used.has(c));
if (rest.length) console.warn('combos not in the list order:', rest.map(c => c.r).join(','));
combos.splice(0, combos.length, ...ordered, ...rest);
writeJson('combos', combos);
console.log('combos', combos.length, 'rates', rates.join(','));
