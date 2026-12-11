#!/usr/bin/env node
// Monster rewards from the PAL disc -> data/rewards.json
//   em_data.rso
//     em_hagi_tbl_1[em]      carve points, 0x10 each: u16 lot index, u16 carves, f32 radius, ...
//     lot array (pointed to from the carve code's m_item_tbl): 3 tables of 230 pointers (low rank, high rank, third);
//                            lot index = em id (+45 tail / second carve point, +90 shiny drop, +135/+180 extra)
//                            each lot: {u16 weight, u16 item} ... {0xFFFF}
//     em_drop_tbl_1[em]      u16 lot index of the shiny drop
//     em_hokaku_rem_l/h_1[em] capture rewards; em_bui_tbl_1[em] -> (u8 part, u8 tier) pairs;
//     em_bui_rem_l/h_1[tier-1] break rewards.  Reward lots: {u16 item, u16 (count<<8)|chance} ... {0}
//   quest_data.rso  rem_item_tbl_em / rem_item_tbl_em_u: quest reward lots (low / high rank) by reward slot
// Usage: node tools/disc/rewards.js --disc <extracted disc DATA dir>
'use strict';
const path = require('path');
const { readRso, discDir, writeJson } = require('./lib');

const disc = discDir();
const em = readRso(path.join(disc, 'files/01/em_data.rso'));
const qd = readRso(path.join(disc, 'files/01/quest_data.rso'));
const LARGE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 14, 15, 16, 18, 19, 20, 24, 25];

// reward lot: {u16 item, u16 (count<<8)|chance} until item 0
const rewardLot = (r, p) => {
  const out = [];
  if (p == null) return out;
  for (; r.b.readUInt16BE(p); p += 4) { const v = r.b.readUInt16BE(p + 2); out.push([r.b.readUInt16BE(p), v >> 8, v & 255]); }
  return out;
};
// carve lot: {u16 weight, u16 item} until weight 0xFFFF -> [item, 1, weight]
const weightLot = p => {
  const out = [];
  if (p == null) return out;
  for (; em.b.readUInt16BE(p) !== 0xFFFF; p += 4) out.push([em.b.readUInt16BE(p + 2), 1, em.b.readUInt16BE(p)]);
  return out;
};
const ptrs = (r, exp, i) => r.ptr(r.exports[exp] + i * 4);

// locate the lot array: the pointer array that holds the lot of em001's first carve point
const hagi1 = ptrs(em, 'em_hagi_tbl_1', 1);
const firstIdx = em.b.readUInt16BE(hagi1);
let lotBase = null;
for (let o = 0; o < em.b.length && lotBase == null; o += 4) {
  // first null word followed by 229 relocated pointers (a table has a null slot 0)
  if (em.ptr(o) == null && em.b.readUInt32BE(o) === 0 && em.ptr(o + 4) != null && em.ptr(o + 8) != null) {
    let n = 1; while (n < 230 && (em.ptr(o + n * 4) != null || em.b.readUInt32BE(o + n * 4) === 0)) n++;
    if (n === 230 && em.ptr(o + 230 * 4) == null && em.b.readUInt32BE(o + 230 * 4) === 0) lotBase = o;
  }
}
if (lotBase == null) throw new Error('carve lot array not found');
const lot = (rank, idx) => weightLot(em.ptr(lotBase + (rank * 230 + idx) * 4));

// carve points: count entries from the distance to the next table pointer
const hagiTables = [];
for (let i = 0; i < 41; i++) hagiTables.push(ptrs(em, 'em_hagi_tbl_1', i));
const sortedHagi = hagiTables.filter(Boolean).sort((a, b) => a - b);
const carvePoints = id => {
  const p = hagiTables[id]; if (p == null) return [];
  const next = sortedHagi.find(x => x > p) || p + 0x10;
  const out = [];
  for (let q = p; q < next; q += 0x10) out.push({ idx: em.b.readUInt16BE(q), n: em.b.readUInt16BE(q + 2) });
  return out;
};

// quest reward slot -> em id, matched on the carve lots (same monster materials)
const qrSlot = {};
const qrLR = [], qrHR = [];
for (let s = 0; s < 20; s++) { qrLR[s] = rewardLot(qd, ptrs(qd, 'rem_item_tbl_em', s)); qrHR[s] = rewardLot(qd, ptrs(qd, 'rem_item_tbl_em_u', s)); }
for (const id of LARGE) {
  const mine = new Set([...lot(0, id), ...lot(1, id), ...lot(0, id + 45), ...lot(1, id + 45)].map(x => x[0]));
  let best = -1, bestScore = 0;
  for (let s = 1; s < 20; s++) {
    if (Object.values(qrSlot).includes(s)) continue;
    const score = [...qrLR[s], ...qrHR[s]].filter(x => mine.has(x[0])).length;
    if (score > bestScore) { bestScore = score; best = s; }
  }
  if (best > 0) qrSlot[id] = best;
}

// Break part -> zone label (the Italian keys of MHTri-weakness ZONES, which carry the 5 translations).
// The part numbers of em_bui_tbl are not in hitzone order; these are matched from the reward contents
// (e.g. Fearsome Maw = head, Poison Sac = belly, claws = arms, fins = back) against the breakable zones\n// listed by MHTri-weakness BREAKS. Parts not listed are shown as numbered parts.
const PART = {
  1: { 2: 'Testa', 3: 'Ali' }, 2: { 2: 'Testa', 3: 'Ali' }, 3: { 1: 'Testa', 2: 'Ali' }, 4: { 1: 'Testa', 2: 'Ventre' },
  5: { 1: 'Punte delle ali', 2: 'Testa' }, 6: { 2: 'Testa e corna' }, 7: { 2: 'Testa' }, 8: { 3: 'Braccia' }, 9: { 1: 'Mascella', 2: 'Coda' },
  12: { 1: 'Testa' }, 14: { 1: 'Testa' }, 15: { 1: 'Spine dorsali', 3: 'Petto', 4: 'Zampe', 5: 'Testa' }, 16: { 1: 'Criniera', 2: 'Testa' },
  18: { 1: 'Lanterna' }, 19: { 1: 'Becco', 3: 'Petto', 4: 'Braccia', 5: 'Dorso' }, 20: { 1: 'Barba', 2: 'Coda', 4: 'Dorso' }, 24: { 1: 'Testa', 2: 'Ali e dorso', 3: 'Zampe' },
  25: { 1: 'Zanne', 2: 'Gobba', 3: 'Pinne' },
};

const SMALL = [27, 34, 23, 28, 36, 33, 30, 31, 32, 26, 10, 11, 13, 17, 21, 22, 29];
const out = {};
for (const id of [...LARGE, ...SMALL]) {
  const R = {};
  const drop = em.b.readUInt16BE(em.exports.em_drop_tbl_1 + id * 2);
  const pairs = [];
  const bp = ptrs(em, 'em_bui_tbl_1', id);
  if (bp != null) for (let q = bp; em.b[q]; q += 2) pairs.push([em.b[q], em.b[q + 1]]);
  for (const [rank, key] of [[0, 'lr'], [1, 'hr']]) {
    const r = {};
    const seen = new Set();
    r.carve = carvePoints(id).map(c => ({ k: Math.floor((c.idx - id) / 45), n: c.n, lot: lot(rank, c.idx) }))
      .filter(c => { const key = JSON.stringify(c.lot); if (!c.lot.length || seen.has(key)) return false; seen.add(key); return true; });
    if (drop) { const s = lot(rank, drop); if (s.length) r.shiny = s; }
    const cap = rewardLot(em, ptrs(em, rank ? 'em_hokaku_rem_h_1' : 'em_hokaku_rem_l_1', id));
    if (cap.length) r.capture = cap;
    r.breaks = pairs.filter(([, t]) => t).map(([part, tier]) => ({ part, z: (PART[id] || {})[part] || null, lot: rewardLot(em, ptrs(em, rank ? 'em_bui_rem_h_1' : 'em_bui_rem_l_1', tier - 1)) })).filter(b => b.lot.length);
    const qs = qrSlot[id];
    const qr = qs ? (rank ? qrHR : qrLR)[qs] : [];
    // the game leaves a 50/50 Raw Meat placeholder in slots a rank does not use
    if (qr.length && !(qr.length === 2 && qr.every(x => x[0] === qr[0][0]))) r.reward = qr;
    const any = r.carve.length || r.shiny || r.capture || r.breaks.length || r.reward;
    if (any) R[key] = r;
  }
  out[id] = R;
}
writeJson('rewards', out);
console.log('lot array 0x' + lotBase.toString(16), 'quest reward slots', JSON.stringify(qrSlot));
