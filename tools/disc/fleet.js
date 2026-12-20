#!/usr/bin/env node
// The Moga fishing fleet (village voyages) from the PAL main.dol -> data/fleet.json
//
// InusualZ/mhtri-decomp lobby/fn_801E7530.cpp names these tables lb_farm_* (a guess); their contents are the fleet's:
//   - voyage rows (12 x 4 bytes: u8 level needed, u8 days, u16 cost in Resources), fishing 0-3, treasure 4-7,
//     hunting 8-11 (row 11 is unused: no name);
//   - right after, 12 pointers to the catch tables: {u16 item, u16 count, u8 % chance, pad} ... item 0.
// A voyage brings back 4 draws from its table (lb_farm_harvest_rolls_get; a matching forecast can give 3-6), each
// draw picking a row by its chance. Voyage Aids (lb_farm_harvest): Fish Finder (234), Treasure Tracker (235) and
// Spare Spear (236) add draws from the fishing / treasure / hunting table of the same destination level, three times
// as many when they match the voyage's kind.
// An aid takes the table of the highest destination of its kind, at or below the voyage's level, that the fleet can pick
// on the day the boat comes back (lb_farm_seed_ck, with that day's forecast): the level-3 voyages are open only on an
// "upgrades" day, so on any other day a Fish Finder on Legendary Tides draws from Moga Deep and a Treasure Tracker on
// Pirate's Tomb from Abyssal Volcano; hunting has no level 3 and skips the hunting voyages not unlocked yet.
// Forecasts (lb_farm_day_pass): every day each boat draws one of eight forecasts (lb_farm_grade_rows: one weight row
// for one or two boats, one for three) and a bonus destination among the open fishing and treasure voyages. Their
// texts are data10 block 1 table 0 rows 336-343 (LbStr 0x150 + forecast). Effects, from the decomp: 0 the named
// destination brings 5 draws; 1 there 6 or 3 (50%); 2 there 5 with 20%; 3 boat level +1; 4 one day shorter; 5 any
// voyage 5 draws with 20%; 6 nothing; 7 the hunting voyages can be picked.
// Names and descriptions: data10 block 1 table 0, rows 348 + voyage and 361 + voyage.
// Usage: node tools/disc/fleet.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { textTable, discDir, writeJson } = require('./lib');

const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };

const at = dol.indexOf(Buffer.from('0002001e010300500204009603060096', 'hex')); // the first four voyage rows
if (at < 0) throw new Error('fleet voyage rows not found');
const names = textTable(disc, 'data10', 1, 0);
const voyages = [];
for (let v = 0; v < 12; v++) {
  const p = at + v * 4, name = names[348 + v];
  if (!name || !name.en) continue;
  let q = a2f(dol.readUInt32BE(at + 0x30 + v * 4));
  const lot = [];
  while (q != null && dol.readUInt16BE(q) && lot.length < 16) { lot.push([dol.readUInt16BE(q), dol.readUInt16BE(q + 2), dol[q + 4]]); q += 6; }
  voyages.push({ id: v, kind: ['fish', 'treasure', 'hunt'][Math.floor(v / 4)], lv: dol[p], days: dol[p + 1], cost: dol.readUInt16BE(p + 2),
    n: name, d: Object.fromEntries(Object.entries(names[361 + v]).map(([l, s]) => [l, s.replace(/-\n/g, '').replace(/\s*\n\s*/g, ' ')])), lot });
}
// Voyage Aids: the u16 item list just before the voyage rows (0-terminated)
const aids = []; for (let o = at - 0x10; o < at && dol.readUInt16BE(o); o += 2) aids.push(dol.readUInt16BE(o));
// Forecast weights: two {u8 count = 8, pad, s16 *weights} rows whose weights both add up to 100
const fc = [];
for (let o = 0; o + 16 <= dol.length; o += 4) {
  if (dol.readUInt32BE(o) !== 0x08000000 || dol.readUInt32BE(o + 8) !== 0x08000000) continue;
  const rows = [dol.readUInt32BE(o + 4), dol.readUInt32BE(o + 12)].map(a2f);
  if (rows.some(q => q == null)) continue;
  const w = rows.map(q => Array.from({ length: 8 }, (_, i) => dol.readInt16BE(q + i * 2)));
  if (w.every(r => r.every(x => x >= 0) && r.reduce((a, b) => a + b) === 100)) fc.push(w);
}
if (fc.length !== 1) throw new Error(`fleet forecast weights: ${fc.length} candidates`);
const forecasts = fc[0][0].map((w, g) => ({ t: Object.fromEntries(Object.entries(names[336 + g]).map(([l, s]) => [l, s.replace(/-\n/g, '').replace(/\s*\n\s*/g, ' ').trim()])),
  w: [w, fc[0][1][g]] }));
writeJson('fleet', { voyages, aids, forecasts });
console.log(forecasts.map(f => `${f.w.join('/')} ${f.t.en}`).join('\n'));
console.log(voyages.map(v => `${v.n.en} (${v.lot.length})`).join(', '));
