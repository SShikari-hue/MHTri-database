#!/usr/bin/env node
// Quests from the PAL disc -> data/quests.json
//   05/quest00_<lang>.bin (village), quest01 (city), quest03 (arena): "OMOM", u32 count, then per quest
//   (u32 offset, u32 size); each block starts with a 0x4B8-byte QuestRecord (decomp quest/quest_types.h):
//     +0x000 name  +0x02C u16 id  +0x02E main goal  +0x08A u8 stars  +0x08B u8 map (data00 table 4/11)
//     +0x08C sub A goal  +0x0B5 sub B goal  +0x0DE sub condition  +0x13A s16 time (min)  +0x13C fail text
//     +0x19A client  +0x1C9 description  +0x314 3 monster slots (u8 em, -, -, u8 count, u8 level, u8 level roll)
//     +0x330 3 goals (u32 kind, u16 target, u16 count; kind & 0xFF: 2 deliver item target, 1 hunt/slay em target,
//            0x81 capture; the first goal gives the quest's icon target `tgt`, cap 1 = capture)  +0x348 fee  +0x34C reward  +0x350/+0x354 sub rewards
//     +0x310 u32 flags (0x10 arena challenge; objective bits 2 deliver, 8, 1 slay, 4 capture: q.mark)
//     +0x358 faint penalty  +0x35C HRP  +0x36C u16 rank (0 low, 1 high, 2 arena)
//     +0x394 3 reward rows of 0x60: 8-byte goal copy, then {u16 item, u8 count, u8 chance} until item 0
//   em_data.rso em_nando_tbl: 5 tables of 61 levels x 0x1C (f32 HP scale at +0), table picked by emXXX_data+0x0E
//   data00 block 4: table 11 map names, table 64 monster names by em id, table 65 classes; block 5 table 0 ecology
// Usage: node tools/disc/quests.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { LANG_FILES, readRso, readOmom, discDir, writeJson } = require('./lib');

const disc = discDir();
const L5 = Object.keys(LANG_FILES);
const FILES = [['quest00', 'v'], ['quest01', 'c'], ['quest03', 'a']];

const text = {};
for (const l of L5) text[l] = readOmom(path.join(disc, 'files/00', `data00_${LANG_FILES[l]}.bin`)).tables;
const tbl = (blk, t) => text.en[blk][t].map((_, i) => Object.fromEntries(L5.map(l => [l, text[l][blk][t][i]])));

// Supply box (quest/quest_entry.cpp quest_entry_setup, quest/quest_item_slot.cpp): record +0x372 names a list of
// {u16 item, s16 count} pairs in main.dol (q_item_pair_tbl_low[id], or _high[id - 100]); +0x374 is the drop kind
// (0 none, 1 timed, 2 late). The box starts with the first 24 pairs, or 16 in a High Rank quest (low table) and for
// kind 2; the supply drops during the quest add rows of 8 pairs after the first 16. sup: [item, count, 1 = by a drop].
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };
const supLow = a2f(0x805E6470 + 0x7C0), supHigh = a2f(0x805E6544 + 0x7C0); // NTSC + 0x7C0, 53 and 45 pointers
const supPtrs = [...Array.from({ length: 53 }, (_, i) => dol.readUInt32BE(supLow + i * 4)), ...Array.from({ length: 45 }, (_, i) => dol.readUInt32BE(supHigh + i * 4))];
if (supPtrs.some(p => p && (p < 0x805D0000 || p > 0x80600000)) || !supPtrs[1]) throw new Error('quest supply tables moved');
const supEnds = [...new Set(supPtrs.filter(Boolean))].sort((x, y) => x - y);
function supplyOf(id, kind, rank) {
  const p = id >= 100 ? supPtrs[53 + id - 100] : supPtrs[id]; if (!p) return [];
  const end = supEnds.find(e => e > p) || p + 40 * 4, n = Math.min(40, (end - p) / 4);
  const first = (id < 100 && rank === 1) || kind === 2 ? 16 : 24, out = [];
  for (let k = 0; k < n; k++) { const f = a2f(p) + k * 4, it = dol.readUInt16BE(f), c = dol.readInt16BE(f + 2);
    if (!it || c <= 0 || (k >= first && !kind)) continue;
    const late = k < first ? 0 : 1, e = out.find(x => x[0] === it && x[2] === late); // the city box repeats its rows per hunter
    if (e) e[1] += c; else out.push([it, c, late]); }
  return out;
}

const quests = [];
for (const [file, region] of FILES) {
  const B = Object.fromEntries(L5.map(l => [l, fs.readFileSync(path.join(disc, 'files/05', `${file}_${LANG_FILES[l]}.bin`))]));
  const b = B.en;
  const n = b.readUInt32BE(4);
  for (let i = 0; i < n; i++) {
    const o = b.readUInt32BE(8 + i * 8);
    const str = (at, len) => Object.fromEntries(L5.map(l => {
      const x = B[l]; let e = o + at; while (x[e] && e < o + at + len) e++;
      return [l, x.toString('utf8', o + at, e).replace(/\s*\n\s*/g, ' ').trim()];
    }));
    const mons = [];
    for (let k = 0; k < 3; k++) { const s = o + 0x314 + k * 8; if (b[s]) mons.push({ em: b[s], n: b[s + 3], lv: b[s + 4], roll: b[s + 5] }); }
    const rows = [];
    for (let k = 0; k < 3; k++) {
      const r = o + 0x394 + k * 0x60, lot = [];
      for (let p = r + 8; p < r + 0x60 && b.readUInt16BE(p); p += 4) lot.push([b.readUInt16BE(p), b[p + 2], b[p + 3]]);
      rows.push(lot);
    }
    const q = {
      id: b.readUInt16BE(o + 0x2C), reg: region, rank: b.readUInt16BE(o + 0x36C) & 0xFF, star: b[o + 0x8A], map: b[o + 0x8B],
      n: str(0, 0x2C), goal: str(0x2E, 0x5C), subA: str(0x8C, 0x29), subB: str(0xB5, 0x29), fail: str(0x13C, 0x5C),
      client: str(0x19A, 0x2F), desc: str(0x1C9, 0x143),
      time: b.readInt16BE(o + 0x13A), fee: b.readInt32BE(o + 0x348), reward: b.readInt32BE(o + 0x34C),
      subRw: [b.readInt32BE(o + 0x350), b.readInt32BE(o + 0x354)], ko: b.readInt32BE(o + 0x358), hrp: b.readInt32BE(o + 0x35C),
      mons, rows,
    };
    const sid = b.readUInt16BE(o + 0x372), skind = b.readUInt16BE(o + 0x374);
    if (sid) { q.sup = supplyOf(sid, skind, q.rank); if (!q.sup.length) delete q.sup; }
    const gk = b.readUInt32BE(o + 0x330) & 0xFF, gt = b.readUInt16BE(o + 0x334);
    if (gt && gk === 2) q.tgt = { it: gt }; else if (gt && gk & 1) q.tgt = gk & 0x80 ? { em: gt, cap: 1 } : { em: gt };
    // quest mark (menu/menu_quest.cpp quest_board_accept): flags +0x310 & 0x10 = arena challenge (mark 3, blue), else
    // the objective code of quest_objective_get: & 2 deliver (1, green), & 8 (9), & 5 = 5 hunt (2), 1 slay (3), 4 capture
    // only (4, grey); the mark is red for every code but 1 and 4
    { const f = b.readUInt32BE(o + 0x310); q.mark = f & 0x10 ? 3 : f & 2 ? 1 : f & 8 ? 0 : (f & 5) === 4 ? 2 : 0; }
    if (!q.subA.en) { delete q.subA; }
    if (!q.subB.en) { delete q.subB; }
    quests.push(q);
  }
}

// Key and urgent quests. The progression is code, not data: InusualZ/mhtri-decomp lobby/lb_pane_ui.cpp
// lb_progress_rewards_check (village: which cleared quest raises which progress flag, at each unlock condition),
// lobby/lb_npc.cpp fn_801FBF78 (city: five quests per band, then the urgent quest) and menu/menu_quest.cpp
// quest_urgent_id_get (the urgent quest of each condition); the conditions' flag lists are main.dol
// lb_unlock_cond_tbl0/1, and fn_8004CAD8.cpp hunter_rank_progress_flags_set gives the HR each city band needs.
// any: how many of `keys` are needed (all when absent); event: a village story scene is needed on the way.
const URGENT = [
  { id: 2000, keys: [1000, 1003, 1004] },
  { id: 2001, keys: [1013, 1014] },
  { id: 2002, keys: [1024, 1026, 1027] },
  { id: 2003, keys: [1030, 1031, 1032, 1033], any: 2 },
  { id: 2004, keys: [1036] },
  { id: 2005, keys: [1040, 1041, 1042, 1044, 1045, 1049], any: 5, anyOf: [1040, 1041, 1042], anyN: 2, event: 1 },
  { id: 14000, keys: [10001, 10004, 10005, 10008, 10013], hr: 8 },
  { id: 14001, keys: [10051, 10058, 10059, 10061, 10064], hr: 17 },
  { id: 14002, keys: [10100, 10101, 10106, 10108, 10112], hr: 30 },
  { id: 19000, keys: [15003, 15006, 15007, 15009, 15014], hr: 39 },
  { id: 19001, keys: [15051, 15053, 15056, 15060, 15062], hr: 50 },
];
for (const u of URGENT) {
  const q = quests.find(x => x.id === u.id); if (!q) throw new Error('urgent quest ' + u.id + ' missing');
  q.urgent = { keys: u.keys, ...(u.anyOf ? { anyOf: u.anyOf, anyN: u.anyN } : u.any ? { anyOf: u.keys, anyN: u.any } : {}), ...(u.hr ? { hr: u.hr } : {}), ...(u.event ? { event: 1 } : {}) };
  for (const k of u.keys) { const kq = quests.find(x => x.id === k); if (!kq) throw new Error('key quest ' + k + ' missing'); kq.key = u.id; }
}

// HP scale per level for each large monster (same formula as MHTri-weakness: HP = floor(f32(base * scale)))
const em = readRso(path.join(disc, 'files/01/em_data.rso'));
const nando = em.exports.em_nando_tbl;
const tables = [0, 1, 2, 3, 4].map(i => em.ptr(nando + i * 4));
// The same 0x1C-byte rank record (EmRankRecord, em_rank_rec_get) holds at +0x08 the damage rate em_damage_bonus_apply
// multiplies every hit by (the quest's "defense"); in the anger mode em_shell_rate_init scales it by the anger table's
// rate (EnemyExtraData +0x28 -> EmAngerTable +0x0C).
const hpScale = {}, defScale = {}, angerDef = {}, weakHP = {};
for (const id of new Set(quests.flatMap(q => q.mons.map(m => m.em)))) {
  const e = em.exports[`em${String(id).padStart(3, '0')}_data`];
  if (e == null) continue;
  const t = tables[em.b[e + 0x0E]];
  hpScale[id] = Array.from({ length: 61 }, (_, l) => em.b.readFloatBE(t + l * 0x1C)); // exact f32 values
  defScale[id] = Array.from({ length: 61 }, (_, l) => +em.b.readFloatBE(t + l * 0x1C + 8).toFixed(4));
  const x = em.ptr(e + 0xA0), a = x != null ? em.ptr(x + 0x28) : null;
  if (a != null) angerDef[id] = +em.b.readFloatBE(a + 0x0C).toFixed(4);
  // Weak and capture Health share (em_common.cpp): em_mot_finished_ck = "Health <= base" (the monster turns weak:
  // half stamina loss, em_area_break_ck sends it to its rest area), em_motion_window_ck = "Health <= base + pad" with a
  // tranquilizer limit (EnemyExtraData +0x48, 150) - the check behind Capture Guru's flashing icon and, through
  // em_ailment8_window_ck, the capture in a trap or paralysis. base by the monster's class byte emXXX_data +0x0D
  // (em_mot_window_base_get: <=1 0.3, 2 0.2, 3 0.18, else 0.15), pad 0.1 for class <= 1, else 0.05 (.sdata2).
  const tq = x != null ? em.ptr(x + 0x48) : null;
  if (tq != null && em.b.readInt16BE(tq) > 0) {
    const c = em.b[e + 0x0D], base = c <= 1 ? 0.3 : c <= 2 ? 0.2 : c <= 3 ? 0.18 : 0.15;
    weakHP[id] = [Math.round(base * 100), Math.round((base + (c <= 1 ? 0.1 : 0.05)) * 100)];
  }
}

writeJson('quests', {
  maps: tbl(4, 11), monNames: tbl(4, 64), classes: tbl(4, 65), ecology: tbl(5, 0).map(o => Object.fromEntries(Object.entries(o).map(([l, s]) => [l, s.replace(/-\n/g, '').replace(/\s*\n\s*/g, ' ')]))),
  hpScale, defScale, angerDef, weakHP, quests,
});
console.log('quests', quests.length, Object.fromEntries(FILES.map(([, r]) => [r, quests.filter(q => q.reg === r).length])));
