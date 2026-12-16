#!/usr/bin/env node
// The Argosy (the village trader, "Mercant." in the Italian menu) and the Moga Woods drops, from the PAL disc
// -> data/argosy.json
//
// InusualZ/mhtri-decomp (NTSC RMHE08; names partly guesses), PAL addresses = NTSC + 0x7C0 in both .data ranges here:
// - Argosy, lobby/fn_802FA9A0.cpp lb_barter_* and lobby/fn_8030121C.cpp (lobby screen 11). Three lands (stopovers):
//   Farmer Realm, Hunter Realm, Wyverian Hub; each has an offer table for "Trade" (lb_barter_src_a[land]: {u16 item,
//   u16 0, u16 price, u16 unlock condition, u16 progress flag or 0xFFFF, u8 once, u8 0} ... item 0) and one for "Rare
//   Trade" (lb_barter_src_b[land], same rows ... item 0xFFFF). A row is offered when its condition is met
//   (lb_unlock_cond_ck, the shop conditions) and its flag is set. A "once" row is no item: its id is a progress entry
//   (lb_progress_unlock) that the trade unlocks once - fleet boat upgrades, pig costumes, Smithy codices, Cha-Cha
//   tomes, dances and a mask - named by the `_tr_flag` table (lobby_data.rso: {u16 id, u16 0, name, text} records in
//   the order of the text table data10 block 1 tables 9 and 10).
//   Payment: "Trade" takes the goods of lb_barter_goods_b ({u16 item, u16 value, u8 wanted-able, u8 0} ... 0) and
//   prices the offers at a rate rolled per row each visit (lb_barter_rate_pct 80/100/120 %, weights
//   lb_barter_rate_weight_tbls picked by lb_barter_mood_weights); one to four goods marked wanted-able are wanted and
//   count 150 %. "Rare Trade" takes the goods of lb_barter_goods_a at their fixed value.
//   The lands on a voyage are chosen with "Request Stopovers"; lb_barter_kind_count opens them with conditions 9, 12
//   and 16. The ship stays 4 days, then is away 4-5 / 5-7 / 6-9 days for one / two / three lands
//   (lb_kujira_stay_ranges, lo + rand % (hi - lo)); a Voyage Aid handed over shortens that (lb_kujira_day_step:
//   item 0xFB -1 day, 0xED -2 days).
// - Moga Woods drops, enemy/em_pop.cpp em_set_kill_record: each kill in the free hunt rolls the monster's row of
//   em_set_reward_tbl (41 pointers by monster id) into the hunt's reward box, which is handed over in the village
//   (lb_fq_result_items_take). Row {u8 rate[4], u16 item[4]}: one roll picks slot k with rate[k] %, item 0 = nothing.
//   Large monster: hunted 2 rolls on row 0, captured 4 rolls on row 1. Small monster: 1 roll on row 0, or on row 1
//   for a rare variant (fn_8012E5D4: Aptonoth team 3, Kelbi and Bnahabra team bit 2, rolled when it spawns).
//   No roll once the monster's count of the hunt is past 99.
// Usage: node tools/disc/argosy.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { textTable, discDir, writeJson } = require('./lib');

const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };
const f2a = o => { for (const s of secs) if (s.size && o >= s.off && o < s.off + s.size) return s.addr + o - s.off; return null; };
const u16 = o => dol.readUInt16BE(o), u32 = o => dol.readUInt32BE(o);
const DELTA = 0x7C0;

// ----- Argosy offer tables
const srcPtrs = a2f(0x805DAFD0 + DELTA); // lb_barter_src_a[3], lb_barter_src_b[3]
const ptrs = Array.from({ length: 6 }, (_, i) => u32(srcPtrs + i * 4));
if (ptrs.some(p => p < 0x805D0000 || p > 0x805E0000)) throw new Error('lb_barter_src tables moved');
const readSrc = (p, end) => { const r = []; for (let o = a2f(p); u16(o) !== end && r.length < 40; o += 12)
  r.push({ id: u16(o), n: u16(o + 2), price: u16(o + 4), c: u16(o + 6), flag: u16(o + 8) === 0xFFFF ? null : u16(o + 8), once: dol[o + 10] }); return r; };
const trade = ptrs.slice(0, 3).map(p => readSrc(p, 0));
const rare = ptrs.slice(3).map(p => readSrc(p, 0xFFFF));
if (trade.map(t => t.length).join() !== '11,12,9' || rare.map(t => t.length).join() !== '11,12,13') throw new Error('Argosy offer tables changed: ' + trade.map(t => t.length) + ' / ' + rare.map(t => t.length));
// payment goods
const goods = (ntsc) => { const r = []; for (let o = a2f(ntsc + DELTA); u16(o) && r.length < 40; o += 6) r.push([u16(o), u16(o + 2), dol[o + 4]]); return r; };
const payTrade = goods(0x805DABA8), payRare = goods(0x805DAC10); // lb_barter_goods_b, lb_barter_goods_a
if (payTrade.length !== 16 || payRare.length !== 9) throw new Error('Argosy goods tables changed');

// rates, moods, stay ranges: .sdata lb_barter_rate_pct (4), weights 0/1 (4 + 4), mood weights (4), stay ranges (3 x 2),
// then the two weight-table pointers (found by their shape: a pointer pair p, p + 4 sitting 0x14 after p)
let sd = -1;
for (const s of secs) if (s.size && s.addr >= 0x80790000 && s.addr < 0x807A0000)
  for (let o = s.off; o < s.off + s.size - 8 && sd < 0; o += 4) { const w = u32(o); if (u32(o + 4) === w + 4 && s.addr + (o - s.off) - w === 0x14) sd = a2f(w - 4); }
if (sd < 0) throw new Error('Argosy rate tables not found');
const bytes = (o, n) => [...dol.slice(o, o + n)];
const rates = { pct: bytes(sd, 3), weights: [bytes(sd + 4, 3), bytes(sd + 8, 3)], mood: bytes(sd + 12, 2) };
const stay = [0, 1, 2].map(i => [dol[sd + 16 + i * 2], dol[sd + 17 + i * 2] - 1]); // days lo .. hi - 1
if (rates.pct.join() !== '80,100,120' || rates.mood.join() !== '70,30' || stay.map(s => s.join('-')).join() !== '4-5,5-7,6-9') throw new Error('Argosy rates changed');

// unlock names: the `_tr_flag` record order in lobby_data.rso -> data10 block 1 tables 9 (names) and 10 (texts)
const rso = fs.readFileSync(path.join(disc, 'files/01/lobby_data.rso'));
const onceIds = [...trade, ...rare].flat().filter(r => r.once).map(r => r.id);
let trAt = -1;
for (let o = 0; o < rso.length - 12 * 4 && trAt < 0; o += 2)
  if (rso.readUInt16BE(o) === 0 && rso.readUInt16BE(o + 12) === 1 && rso.readUInt16BE(o + 24) === 2 && rso.readUInt16BE(o + 36) === 70) trAt = o;
if (trAt < 0) throw new Error('_tr_flag table not found in lobby_data.rso');
const trOrder = []; for (let o = trAt; rso.readUInt16BE(o) !== 0xFFFF && trOrder.length < 40; o += 12) trOrder.push(rso.readUInt16BE(o));
const unames = textTable(disc, 'data10', 1, 9), utexts = textTable(disc, 'data10', 1, 10);
if (trOrder.length !== 21 || onceIds.some(id => !trOrder.includes(id)) || unames[0].en !== 'Captain Plus') throw new Error('Argosy unlock names changed');
const unlocks = Object.fromEntries(trOrder.map((id, i) => [id, { n: unames[i], d: utexts[i] }]));

// texts: lands, their descriptions, the two trades, the captain
const t0 = textTable(disc, 'data10', 1, 0);
const lands = [394, 395, 396].map((i, k) => ({ n: t0[i], d: t0[400 + k], c: [9, 12, 16][k] }));
if (lands[0].n.en !== 'Farmer Realm' || t0[0x180].en !== 'Trade' || t0[0x181].en !== 'Rare Trade') throw new Error('Argosy texts moved');
const npc = textTable(disc, 'data10', 1, 2)[9];

// ----- Moga Woods drops
const rowsAt = dol.indexOf(Buffer.from('0a1e2319000000fe010000f2', 'hex'));
if (rowsAt < 0 || f2a(rowsAt) !== 0x805F7F58 + DELTA) throw new Error('em_set_reward_rows not found');
const tbl = rowsAt + 0x1F8; // em_set_reward_tbl[41]
const drops = [];
for (let em = 0; em < 41; em++) {
  const p = u32(tbl + em * 4); if (!p) continue;
  const o = a2f(p);
  const row = k => { const q = o + k * 12; return [0, 1, 2, 3].map(j => [u16(q + 4 + j * 2), dol[q + j]]).filter(([, r]) => r); };
  const r0 = row(0), r1 = row(1);
  if ([r0, r1].some(r => r.length && r.reduce((a, [, x]) => a + x, 0) !== 100)) throw new Error('Moga Woods row of ' + em + ' does not add to 100');
  drops.push({ em, row: r0.filter(([it]) => it), alt: r1.filter(([it]) => it) });
}
const LARGE = [1, 2, 3, 12, 15, 16];
if (drops.length !== 21 || LARGE.some(em => !drops.find(d => d.em === em && d.alt.length))) throw new Error('Moga Woods drops changed');
for (const d of drops) { d.large = LARGE.includes(d.em) ? 1 : 0; if (!d.alt.length) delete d.alt; }

writeJson('argosy', {
  npc, trades: [t0[0x180], t0[0x181]], lands,
  trade: trade.map(l => l.map(r => [r.id, r.price, r.c])),
  rare: rare.map(l => l.map(r => r.once ? { u: r.id, price: r.price, c: r.c, ...(r.flag != null ? { need: r.flag } : {}) } : [r.id, r.n, r.price, r.c])),
  unlocks, payTrade, payRare, rates, stay, aids: [[0xFB, 1], [0xED, 2]],
  drops,
});
console.log('Argosy: Trade', trade.map(t => t.length).join('/'), '| Rare Trade', rare.map(t => t.length).join('/'), '| unlocks', trOrder.length,
  '| Moga Woods drops', drops.length, 'monsters');
