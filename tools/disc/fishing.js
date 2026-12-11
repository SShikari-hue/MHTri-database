#!/usr/bin/env node
// Fishing spots and their fish from the PAL main.dol -> data/fishing.json
//
// InusualZ/mhtri-decomp ef/eft050.cpp (the fish):
//   - A fish roll table is {u32 weight, u32 item} pairs ended by a single u32 0xFF; the fish is drawn by weight.
//   - Fishing spots in quests (eft050_interior_fx_spawn) take their table from a pair of pointers per map kind and
//     area: eft050_rolls_m1_0, m1_12, m2_9, m3_0, m3_3, m4_0, m5_6 (both pointers of a pair hold the same fish).
//   - Moga Woods (free hunt) uses eft050_rolls_school_0 / _12 for areas 0 and 12.
//   - Special baits replace the spot's table (eft050_kind_roll / eft050_roll_table), except where eft050_act_table_ck
//     keeps the spot's own table.
// The tables are located by content: the Whetfish Bait table {100, Whetfish} 0xFF is the first of the block; the NTSC
// layout (symbols of the decomp) gives the others relative to it, and the pointer pairs are found by their first target.
// Usage: node tools/disc/fishing.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { discDir, writeJson } = require('./lib');

const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };
const f2a = o => { for (const s of secs) if (s.size && o >= s.off && o < s.off + s.size) return s.addr + o - s.off; return null; };

// NTSC (RMHE08) addresses from the decomp's symbols.txt
const NTSC = { act389: 0x805E7690, act351: 0x805E769C, act351_near: 0x805E76B0, act353: 0x805E76BC, act353_m4: 0x805E76D0,
  act353_m5: 0x805E76DC, act390: 0x805E76E8, act355: 0x805E76F4, spot_m1_0: 0x805E7700, school_0: 0x805E7760, school_12: 0x805E7794 };
const first = Buffer.from('00000064000000cf000000ff00000046', 'hex'); // {100, Whetfish} 0xFF, then {70, ...
const at = dol.indexOf(first);
if (at < 0) throw new Error('fish roll tables not found');
const D = f2a(at) - NTSC.act389;
const roll = a => {
  let p = a2f(a); const out = [];
  while (p != null && dol.readUInt32BE(p) !== 0xFF && out.length < 16) { out.push([dol.readUInt32BE(p + 4), dol.readUInt32BE(p)]); p += 8; }
  const tot = out.reduce((s, [, w]) => s + w, 0);
  return out.map(([it, w]) => [it, 1, Math.round(w / tot * 1000) / 10]);
};
const T = Object.fromEntries(Object.entries(NTSC).map(([k, a]) => [k, roll(a + D)]));
// the pointer pairs: 7 pairs, the first pointing at the m1 area 0 table
const ptr = Buffer.alloc(4); ptr.writeUInt32BE(NTSC.spot_m1_0 + D);
const pairs = dol.indexOf(ptr);
if (pairs < 0) throw new Error('fishing spot pointers not found');
const SPOTS = [[1, 0], [1, 12], [2, 9], [3, 0], [3, 3], [4, 0], [5, 6]];

// special baits (item ids) -> table for a spot, or null when the spot keeps its own fish
const BAIT = { WHET: 389, TUNA: 351, AROWANA: 353, SUSHI: 390, GOLD: 355 };
function baitKept(type, bait, map, a) { // eft050_act_table_ck == 0
  if (type === 0) {
    const rules = { 389: [[3, 3], [5, 6]], 351: [[2, 9], [3, 0], [3, 3]], 353: [[1, 0], [1, 12], [2, 9]], 390: [[1, 0], [3, 3], [4, 0]], 355: [[1, 0], [3, 0], [4, 0], [5, 6]] };
    return (rules[bait] || []).some(([m, x]) => m === map && x === a);
  }
  return { 353: [0, 12], 390: [0], 355: [0, 12] }[bait]?.includes(a) || false;
}
function baitTable(type, bait, map, a) { // eft050_roll_table
  if (baitKept(type, bait, map, a)) return null;
  switch (bait) {
    case 389: return T.act389;
    case 351:
      if (map === 1) return (type === 0 ? a === 0 : a === 12) ? T.act351_near : T.act351;
      if (map === 4) return a === 0 ? T.act351_near : T.act351;
      return T.act351;
    case 353:
      if (map === 4) return a === 0 ? T.act353_m4 : T.act353;
      if (map === 5) return a === 6 ? T.act353_m5 : T.act353;
      return T.act353;
    case 390: return T.act390;
    case 355: return T.act355;
  }
  return null;
}
const spot = (type, map, a, fish) => ({ map, a, k: type ? 'free' : 'quest', fish,
  bait: Object.values(BAIT).map(b => ({ b, fish: baitTable(type, b, map, a) })).filter(x => x.fish) });

const out = SPOTS.map(([map, a], i) => spot(0, map, a, roll(dol.readUInt32BE(pairs + i * 8))));
out.push(spot(1, 1, 0, T.school_0), spot(1, 1, 12, T.school_12));
writeJson('fishing', out);
console.log(out.map(s => `m${s.map} a${s.a} ${s.k}: ${s.fish.length} fish, ${s.bait.length} baits`).join(' | '));
