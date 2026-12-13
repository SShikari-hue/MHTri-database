#!/usr/bin/env node
// Guild Card awards from the PAL disc -> data/awards.json
//
// Names and descriptions: data00 block 4, tables 391 (name) and 392 (description), rows 0-23.
// Conditions: InusualZ/mhtri-decomp lobby/fn_80219260.cpp lb_award_check_all (US 0x8021B144) checks award i with:
//   flag runs   lb_award_flag_runs_ck: every flag of a {s16 count, u16 first} run list (ends in count -1) is set; the
//               flags are quest ids (cleared quests). Table per award: 0->0, 1->1, 3->3, 4->4, 12->5, 13->6, 14->7,
//               16->8, 17->9
//   2           every one of the 10 arena quest records holds a time
//   5, 19       lb_award_hunt_bits_count (bits of the 64-byte combination record) >= 75; 19: >= 100 and 35 Hunter's
//               Notes monster entries (event bits)
//   6           the four farm sections at level 3 (level_0x4654[0..3] >= 3)
//   7, 21       lb_award_box_items_ck: list 0 (7 needed), list 1 (20 needed) of lb_award_item_lists in the item box
//   8           the three fleet grades >= 2
//   9           every flag of lb_award_progress_flags (Cha-Cha's masks and dances)
//   10          Cha-Cha (ai_npc_level_get) at level 30
//   11, 18, 22, 23  lb_award_monsters_ck over lb_award_monster_ids (u8 em ids, 0xFF end; "all" = 0 skips the
//               first): 11 a large crown (silver or gold) without the first; 18 captured; 22 gold large crown;
//               23 gold miniature crown
//   20          lb_award_equip_kinds_ck: 13 pieces owned from lb_award_equip_kind_lists (16 kinds, null for none)
//   15          not checked there (Arena Trophy: given by the arena grading)
// Icons: menu/menu_placeinfo.cpp placeinfo_page12_draw draws award i with draw_award_icon_idx(placeinfo_award_icons[i] - 1)
//   (hud/layout.cpp), i.e. atlas_cell28_uv_get: 28x28 cells, 8 per row, from v 160 of texture "icon01" (256x272 CI8)
//   in 04/icon_ita.brres. placeinfo_award_icons (US 0x80604768) is the only unsorted 24-byte permutation of 1..24 in main.dol.
// PAL tables (no symbols: found from the code of lb_award_flag_runs_ck & co., which loads them with lis/addi; the PAL
// .data sits 0x7C0 after the US one here): the code is located by the instruction pattern below.
// Equipment kinds of the award lists: 1 Body, 2 Arm, 3 Waist, 4 Leg, 5 Helm, 7 GS, 8 SnS, 9 Hammer, 10 Lance,
// 11 Frame, 12 Barrel, 13 Stock, 14 LS, 15 SwAxe (each list then names one coherent group: Vangis, Escadora, Yamato...
// armor, Alatreon / Jhen Mohran / Deviljho weapons). Piece numbers are the app's numbering (kind:n).
// Usage: node tools/disc/awards.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { textTable, discDir, writeJson } = require('./lib');
const { readBrres, texInfo, pltColors, decode, png } = require('./brres');

const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };
const text = secs.slice(0, 7).filter(s => s.size);

// SDA base (r13), set by __init_registers: lis r13,hi / ori r13,r13,lo (or addi)
let r13 = null;
for (const s of text) for (let o = s.off; o < s.off + s.size; o += 4) {
  const w = dol.readUInt32BE(o), w2 = dol.readUInt32BE(o + 4);
  if (w >>> 16 === 0x3da0 && w2 >>> 16 === 0x39ad) r13 = (((w & 0xffff) << 16) + ((w2 & 0xffff) << 16 >> 16)) >>> 0;
  if (w >>> 16 === 0x3da0 && w2 >>> 16 === 0x61ad) r13 = (((w & 0xffff) << 16) | (w2 & 0xffff)) >>> 0;
}
if (r13 == null) throw new Error('r13 not found');

// lb_award_check_all's callees follow one another: equip kinds, flag runs, box items, monsters, progress, hunt bits.
// Each loads its table with its first lis/addi pair (box items: r13-relative). The flag-run function is found by its
// table (10 words, each null or a pointer to {count, quest id} runs ending in -1); the others are its neighbours.
function hiLo(from, to) {
  const hi = {};
  for (let o = from; o < to; o += 4) {
    const w = dol.readUInt32BE(o), op = w >>> 26, rd = (w >> 21) & 31, ra = (w >> 16) & 31, simm = (w & 0xffff) << 16 >> 16;
    if (op === 15 && ra === 0) hi[rd] = (w & 0xffff) << 16;
    else if (op === 14 && hi[ra] != null) return (hi[ra] + simm) >>> 0;
    else if (op === 14 && ra === 13) return (r13 + simm) >>> 0;
    if (w === 0x4e800020) return null; // blr
  }
  return null;
}
const isRunList = a => {
  let o = a2f(a); if (o == null) return false;
  for (let k = 0; k < 16; k++, o += 4) { const c = dol.readInt16BE(o); if (c === -1) return k > 0; if (c <= 0 || c > 40) return false; if (dol.readUInt16BE(o + 2) < 1000) return false; }
  return false;
};
let found = null;
for (const s of text) for (let o = s.off; o < s.off + s.size && !found; o += 4) {
  const w = dol.readUInt32BE(o);
  if (w >>> 26 !== 15) continue;
  const t = hiLo(o, o + 8); if (t == null) continue;
  const p = a2f(t); if (p == null || p + 40 > dol.length) continue;
  let ok = true, n = 0;
  for (let k = 0; k < 10 && ok; k++) { const a = dol.readUInt32BE(p + k * 4); if (a === 0) continue; if (!isRunList(a)) ok = false; else n++; }
  if (ok && n >= 8) found = { fn: o, tbl: t };
}
if (!found) throw new Error('award flag-run table not found');
// box items, monsters and progress: the three functions after it; equip kinds: the one before
const fnStarts = [];
{
  let o = found.fn;
  const nextFn = from => { let q = from; while (dol.readUInt32BE(q) !== 0x4e800020) q += 4; return q + 4; };
  let q = nextFn(o); for (let k = 0; k < 4; k++) { fnStarts.push(q); q = nextFn(q); }
}
const tFlag = found.tbl;
const tItems = hiLo(fnStarts[0], fnStarts[0] + 0x98);
const tMons = hiLo(fnStarts[1], fnStarts[1] + 0x130);
const tProg = hiLo(fnStarts[2], fnStarts[2] + 0x70);
let tEquip = null;
for (let o = found.fn - 4; o > found.fn - 0x200 && !tEquip; o -= 4) { const t = hiLo(o, o + 8); if (t && dol.readUInt32BE(o) >>> 26 === 15) tEquip = t; }

const u16list = a => { const l = []; let p = a2f(a); while (p != null && dol.readUInt16BE(p) !== 0xffff && l.length < 300) { l.push(dol.readUInt16BE(p)); p += 2; } return l; };
const runs = k => {
  const a = dol.readUInt32BE(a2f(tFlag) + k * 4); if (!a) return null;
  const q = []; let p = a2f(a);
  while (dol.readInt16BE(p) !== -1) { const c = dol.readInt16BE(p), f = dol.readUInt16BE(p + 2); for (let i = 0; i < c; i++) q.push(f + i); p += 4; }
  return q;
};
const itemLists = [0, 1].map(k => u16list(dol.readUInt32BE(a2f(tItems) + k * 4)));
const mons = []; for (let p = a2f(tMons); dol[p] !== 0xff; p++) mons.push(dol[p]);
const prog = u16list(tProg);
const KIND = { 1: 'Body', 2: 'Arm', 3: 'Waist', 4: 'Leg', 5: 'Helm', 7: 'GS', 8: 'SnS', 9: 'Hammer', 10: 'Lance', 11: 'Frame', 12: 'Barrel', 13: 'Stock', 14: 'LS', 15: 'SwAxe' };
const equip = [];
for (let k = 0; k < 16; k++) {
  const a = dol.readUInt32BE(a2f(tEquip) + k * 4); if (!a) continue;
  if (!KIND[k]) throw new Error('equipment kind ' + k + ' not mapped');
  for (const n of u16list(a)) equip.push(`${KIND[k]}:${n}`);
}

const names = textTable(disc, 'data00', 4, 391), descs = textTable(disc, 'data00', 4, 392);
const clean = o => Object.fromEntries(Object.entries(o).map(([l, s]) => [l, s.replace(/-\n/g, '').replace(/\s*\n\s*/g, ' ').trim()]));
const RUN_TBL = { 0: 0, 1: 1, 3: 3, 4: 4, 12: 5, 13: 6, 14: 7, 16: 8, 17: 9 };
// award icons: 24 cells of the colour atlas, each as its own PNG data URI
let iconTbl = null;
for (let o = 0; o + 24 <= dol.length; o++) {
  if (dol[o] < 1 || dol[o] > 24) continue;
  const w = dol.subarray(o, o + 24);
  if (new Set(w).size === 24 && w.every(v => v >= 1 && v <= 24) && !w.every((v, k) => v === k + 1)) { if (iconTbl) throw new Error('award icon table not unique'); iconTbl = [...w]; }
}
if (!iconTbl) throw new Error('award icon table not found in main.dol');
const br = readBrres(path.join(disc, 'files/04/icon_ita.brres'));
const atl = decode(br.b, texInfo(br.b, br.tex.icon01), pltColors(br.b, br.plt.icon01));
const ICON_V = 160, CELL = 28;
const iconPng = c => {
  const px = Buffer.alloc(CELL * CELL * 4), x0 = (c % 8) * CELL, y0 = ICON_V + Math.floor(c / 8) * CELL;
  for (let y = 0; y < CELL; y++) atl.px.copy(px, y * CELL * 4, ((y0 + y) * atl.w + x0) * 4, ((y0 + y) * atl.w + x0 + CELL) * 4);
  return 'data:image/png;base64,' + png(CELL, CELL, px).toString('base64');
};
const awards = [];
for (let i = 0; i < 24; i++) {
  const a = { id: i, n: names[i], d: clean(descs[i]), img: iconPng(iconTbl[i] - 1) };
  if (RUN_TBL[i] != null) Object.assign(a, { k: 'quests', quests: runs(RUN_TBL[i]) });
  else if (i === 2) a.k = 'arena';
  else if (i === 5) Object.assign(a, { k: 'combos', need: 75 });
  else if (i === 6) Object.assign(a, { k: 'farm', need: 3 });
  else if (i === 7) Object.assign(a, { k: 'items', items: itemLists[0], need: 7 });
  else if (i === 8) Object.assign(a, { k: 'fleet', need: 2 });
  else if (i === 9) Object.assign(a, { k: 'chacha', flags: prog });
  else if (i === 10) Object.assign(a, { k: 'chachaLv', need: 30 });
  else if (i === 11) Object.assign(a, { k: 'crown', mons: mons.slice(1) });
  else if (i === 15) a.k = 'arenaRank';
  else if (i === 18) Object.assign(a, { k: 'capture', mons });
  else if (i === 19) Object.assign(a, { k: 'notes', need: 100, notes: 35 });
  else if (i === 20) Object.assign(a, { k: 'equip', equip, need: 13 });
  else if (i === 21) Object.assign(a, { k: 'items', items: itemLists[1], need: 20 });
  else if (i === 22) Object.assign(a, { k: 'gold', mons });
  else if (i === 23) Object.assign(a, { k: 'mini', mons });
  awards.push(a);
}
writeJson('awards', awards);
console.log(`${awards.length} awards; quests ${awards.filter(a => a.quests).map(a => a.quests.length).join('/')}, items ${itemLists.map(l => l.length).join('/')}, monsters ${mons.length}, equipment ${equip.length}, Cha-Cha flags ${prog.length}`);
