#!/usr/bin/env node
// The Moga farm from the PAL main.dol -> data/farm.json
//
// InusualZ/mhtri-decomp lobby/lb_equip_page.cpp reads these as lb_ship_goods_tables / lb_ship_bonus_tables (names are
// guesses; the contents are the farm's): four lists, one per farm section in the order Fields, Shrooms, Honey,
// Insects, of {u16 item, u16 price in Resources} ... item 0, each open once its section is (grade_0x00[i] != 0); and
// four lists of the u16 items that boost that section (fertilizers, germs, bees, pheromones) ... 0.
// Section names: data10 block 1 table 0, rows 377-380.
// Usage: node tools/disc/farm.js --disc <extracted disc DATA dir>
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

// the first list starts Herb 5z, Antidote Herb 5z, Sap Plant 10z (items 123, 124, 127 on the PAL disc)
const first = dol.indexOf(Buffer.from('007b0005007c0005007f000a', 'hex'));
if (first < 0) throw new Error('farm goods list not found');
const ptr = Buffer.alloc(4); ptr.writeUInt32BE(f2a(first));
const arr = dol.indexOf(ptr);
if (arr < 0) throw new Error('farm goods pointers not found');
const names = textTable(disc, 'data10', 1, 0);
const sections = [];
for (let i = 0; i < 4; i++) {
  let p = a2f(dol.readUInt32BE(arr + i * 4)), q = a2f(dol.readUInt32BE(arr + 0x10 + i * 4));
  const goods = [], boost = [];
  while (p != null && dol.readUInt16BE(p) && goods.length < 64) { goods.push([dol.readUInt16BE(p), dol.readUInt16BE(p + 2)]); p += 4; }
  while (q != null && dol.readUInt16BE(q) && boost.length < 16) { boost.push(dol.readUInt16BE(q)); q += 2; }
  sections.push({ n: names[377 + i], goods, boost });
}
// village buyer (decomp lobby/fn_801E0ADC.cpp item_price_get / lb_goods_hold_give): items handed over in the village
// trade menu gives this many Resources each; three groups of up to six rows {u16 item, u16 Resources, u16 0}, item 0 ends.
const buyAt = dol.indexOf(Buffer.from('0097001e0000010c00320000', 'hex')); // Broken Shell 30, Fossil Piece 50
if (buyAt < 0) throw new Error('village buyer prices not found');
const buy = [];
for (let p = buyAt; dol.readUInt16BE(p) && buy.length < 40; p += 6) buy.push([dol.readUInt16BE(p), dol.readUInt16BE(p + 2)]);
// harvest (lb_equip_page.cpp lb_ship_holds_fill): each order rolls its goods; a miss gives the section's filler item
// (lb_ship_filler_items, .sdata NTSC 0x80791EF0, PAL + 0x24C0, one u16 per section). With the Saturnian Trap (0xF5)
// as the order's boost a harvest also gives, 20 % of the time, a Saturnian (0xE3); at section grade 3 one in five of
// those is an Eldest Saturnian (0x9D) instead. The chances are in the code, not in a table.
const fo = a2f(0x80791EF0 + 0x24C0);
const filler = [0, 1, 2, 3].map(k => dol.readUInt16BE(fo + k * 2));
if (filler.join() !== '130,203,195,195') throw new Error('farm filler items moved: ' + filler);
const trap = { item: 0xF5, bonus: [[0xE3, 20, 16], [0x9D, 0, 4]] }; // [item, % below grade 3, % at grade 3]
writeJson('farm', { sections, buy, filler, trap });
console.log(sections.map(s => `${s.n.en}: ${s.goods.length} goods, ${s.boost.length} boosts`).join(' | '));
