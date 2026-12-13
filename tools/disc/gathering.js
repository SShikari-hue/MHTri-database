#!/usr/bin/env node
// Gathering points from the PAL disc -> data/gathering.json
//
// Point files 06/m<map>_<variant>_<f|r>_pop.dat (InusualZ/mhtri-decomp menu/get_pop_dat_ptr.cpp, enemy/em_pop.h):
//   variant 0 = low rank quests, 2 = high rank quests (quest record +0x36C != 0), 1 = Moga Woods (free hunt, map 1 only).
//   u32 unused, s32 count, then:
//   - f file (fixed points), 0x38-byte records: +0x00 u16 used, +0x02 u16 area, +0x1C u16 lot index,
//     +0x24 u16 gathers, +0x30 u8 model, +0x31 u8 point kind.
//   - r file (random points), 0x1A4-byte records: +0x00 u16 (slot << 8 | used), +0x02 u16 area,
//     +0x004 8 x 0x24 placements (+0 u16 used), +0x124 8 x 0x10 kinds drawn by weight
//     (+0 u16 weight, +2 u16 lot index, +4 u16 model, +6 u8 point kind, +7 u8 used, +8 u16 gathers).
//     Slots 20 and up go to a shared pool and only some of them spawn (rare points such as relic pieces).
//   Point kinds: 0 by hand, 1 underwater, 3 mining (pickaxe), 4 bugs (bug net); 5-8, 10, 16-18 are not gathering
//   points (fishing spots, beds, boxes...). The c files hold only those, so they are skipped.
// Lots, quest_data.rso: st_item_tbl_00[map] (fixed points) and st_rnd_item_tbl_00[map] (random points) point to
//   the stNNN_item_tbl / stNNN_rnd_item_tbl pointer arrays; each lot is {u16 weight, u16 item} ... {0xFFFF} (weights mostly add up to 100).
// Usage: node tools/disc/gathering.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { readRso, textTable, discDir, writeJson } = require('./lib');

const disc = discDir();
const r = readRso(path.join(disc, 'files/01/quest_data.rso'));
const b = r.b;
const KIND = { 0: 'hand', 1: 'water', 3: 'mine', 4: 'bug' };
const VARIANTS = [[0, 'lr'], [2, 'hr'], [1, 'free']];
const MOGA = textTable(disc, 'data00', 4, 61)[0]; // "Moga Woods" in the five languages (data00 block 4 table 61)

const lotAt = p => {
  const out = [];
  for (; b.readUInt16BE(p) !== 0xFFFF && out.length < 16; p += 4) {
    const w = b.readUInt16BE(p), it = b.readUInt16BE(p + 2);
    if (it && w) out.push([it, 1, w]);
  }
  // a gather picks below the sum of the weights (em_weight_table_pick, enemy/em_model.cpp): the chance is weight / sum,
  // which is not the weight in the few tables that do not add up to 100
  const sum = out.reduce((x, e) => x + e[2], 0);
  if (sum && sum !== 100) for (const e of out) e[2] = Math.round(e[2] / sum * 1000) / 10;
  return out;
};
const lotTable = (arr, map) => { // lot index -> lot
  const t = r.ptr(r.exports[arr] + map * 4);
  return i => { const p = t == null ? null : r.ptr(t + i * 4); return p == null ? [] : lotAt(p); };
};
// merge equal items of a weighted mix of lots: [[weight, lot]] -> lot with % chances
function mix(parts) {
  const tot = parts.reduce((a, [w]) => a + w, 0), acc = new Map();
  for (const [w, lot] of parts) for (const [it, , p] of lot) acc.set(it, (acc.get(it) || 0) + w / tot * p);
  return [...acc].map(([it, p]) => [it, 1, Math.round(p * 10) / 10]).sort((x, y) => y[2] - x[2]);
}

const out = [];
// maps 1-7 are the hunting grounds; 8 and 9 the Land Arena, 11 the Water Arena (supply points from st008_item_tbl).
// Arena file numbers are stage kinds, named by data00 block 4 table 61 (the quest map table numbers them differently).
const KIND_NAMES = textTable(disc, 'data00', 4, 61);
for (let map = 1; map <= 11; map++) {
  const fixedLot = lotTable('st_item_tbl_00', map), rndLot = lotTable('st_rnd_item_tbl_00', map);
  const sets = [];
  for (const [variant, key] of VARIANTS) {
    const file = v => path.join(disc, 'files/06', `m${String(map).padStart(3, '0')}_${String(variant).padStart(6, '0')}_${v}_pop.dat`);
    if (!fs.existsSync(file('f'))) continue;
    const pts = [];
    let f = fs.readFileSync(file('f'));
    for (let i = 0, n = f.readInt32BE(4); i < n; i++) {
      const p = 8 + i * 0x38; if (p + 0x38 > f.length || !f.readUInt16BE(p)) continue;
      const t = KIND[f[p + 0x31]]; if (!t) continue;
      const lot = fixedLot(f.readUInt16BE(p + 0x1C)); if (!lot.length) continue;
      const g = f.readUInt16BE(p + 0x24);
      pts.push({ a: f.readUInt16BE(p + 2), t, g: g < 100 ? g : 0, lot });
    }
    if (fs.existsSync(file('r'))) {
      f = fs.readFileSync(file('r'));
      for (let i = 0, n = f.readInt32BE(4); i < n; i++) {
        const p = 8 + i * 0x1A4; if (p + 0x1A4 > f.length) break;
        const head = f.readUInt16BE(p); if (!head) continue;
        let pl = 0; for (let j = 0; j < 8; j++) if (f.readUInt16BE(p + 4 + j * 0x24)) pl++;
        const kinds = [];
        for (let j = 0; j < 8; j++) {
          const q = p + 0x124 + j * 0x10;
          if (!f[q + 7] || !KIND[f[q + 6]]) continue;
          const lot = rndLot(f.readUInt16BE(q + 2));
          if (lot.length) kinds.push({ w: f.readUInt16BE(q), t: KIND[f[q + 6]], g: f.readUInt16BE(q + 8), lot });
        }
        if (!kinds.length) continue;
        const gs = kinds.map(k => k.g).filter(g => g < 100);
        pts.push({ a: f.readUInt16BE(p + 2), t: kinds[0].t, g: gs.length ? Math.round(gs.reduce((x, y) => x + y) / gs.length) : 0,
          rnd: pl, ...((head >> 8) >= 20 ? { rare: 1 } : {}), lot: mix(kinds.map(k => [k.w, k.lot])) });
      }
    }
    const areas = [...new Set(pts.map(x => x.a))].sort((x, y) => x - y)
      .map(a => ({ a, pts: pts.filter(x => x.a === a).map(({ a: _, ...x }) => x) }));
    sets.push({ k: key, ...(key === 'free' ? { n: MOGA } : {}), areas });
  }
  if (sets.some(x => x.areas.length)) out.push({ map, ...(map > 7 ? { n: KIND_NAMES[map] } : {}), sets: sets.filter(x => x.areas.length) });
}
writeJson('gathering', out);
console.log(out.map(m => `map${m.map}: ` + m.sets.map(s => `${s.k} ${s.areas.reduce((n, a) => n + a.pts.length, 0)}`).join(', ')).join(' | '));
