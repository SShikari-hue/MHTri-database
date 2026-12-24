#!/usr/bin/env node
// Felyne (kitchen) skills from the PAL disc -> data/kitchen.json
//
// Names: data00 block 4 table 4, rows 1-50 (row 0 is empty); the id is the row, as the player work stores it
// (`_PLW.deco_skill_id[4]`, read by `Pl_cat_skill_ck`). The game has no description text for them: the effects shown
// by the app come from the code that reads each id (InusualZ/mhtri-decomp and the quest_data.rso disassembly, see
// T.ksEff in app/app.js). Two skills are read from the meal slots instead (`lb_param_w.slots_0x16`): 25 Fraidy Cat
// (enemy_control.cpp em_stat_level_pick, em_stat_roll_arena_tbl) and 26 Felyne Explorer (quest_bonus_pick -> stage_bonus_pick).
//
// How a meal picks them (lobby/lb_quest_ui.cpp, `lb_kitchen_*`): `lb_kitchen_courses_roll` draws one skill from each of
// the four lists `lb_kitchen_course_lists[0..3]` (the "courses" of the meal) and one from list 4 (the extra course),
// with the kitchen seed of the save file (`+0x484E`, drawn again after every meal). `lb_kitchen_meal_serve` then rolls
// up to three of the four courses (`lb_kitchen_bonus_roll`, each roll takes one course out) and the extra course
// (`lb_kitchen_extra_roll`), with chances that depend on the rare ingredients of the pair, or on the voucher.
// `lb_kitchen_course_ck` leaves some skills out of the draw: offline or online only, or after an unlock condition
// (lb_unlock_cond_ck: 1-27 offline, 28-39 online, the conditions of data/shops.json).
// Usage: node tools/disc/kitchen.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { textTable, discDir, writeJson } = require('./lib');

const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };

// lb_kitchen_courses_0 starts Hornblower, Charisma, Hurler, Courage (09 0B 15 16); the pointer table follows the fourth list
const first = dol.indexOf(Buffer.from('090b1516181f20222a', 'hex'));
if (first < 0) throw new Error('lb_kitchen_courses_0 not found');
const list = o => { const r = []; while (dol[o]) r.push(dol[o++]); return r; };
let tbl = first;
for (let k = 0; k < 4; k++) { tbl += list(tbl).length; while (!dol[tbl]) tbl++; } // past list 3 and its padding
const lists = [];
for (let k = 0; k < 5; k++) {
  const o = a2f(dol.readUInt32BE(tbl + k * 4));
  if (o == null) throw new Error('lb_kitchen_course_lists changed');
  lists.push(list(o));
}
if (lists[0][0] !== 9 || lists.flat().length !== 50 || new Set(lists.flat()).size !== 50) throw new Error('course lists changed');

const names = textTable(disc, 'data00', 4, 4);
// lb_kitchen_course_ck: [skill, offline, online] with 1 = always, 0 = never, n = unlock condition n
const AVAIL = { 25: [1, 0], 26: [0, 35], 27: [0, 1], 47: [20, 33], 48: [16, 31] };
const skills = [];
lists.forEach((l, g) => l.forEach(id => {
  const s = { id, n: names[id], g };
  if (AVAIL[id]) s.av = AVAIL[id];
  skills.push(s);
}));
skills.sort((a, b) => a.id - b.id);

// lb_kitchen_meal_serve: the chances (%) of the three course rolls and of the extra course roll; a voucher meal
// that gets no extra course rolls one more course with the same chance as the extra
const rolls = [
  { k: 'rare0', c: [80, 0, 0], x: 5 },
  { k: 'rare1', c: [100, 75, 0], x: 10 },
  { k: 'rare2', c: [100, 80, 60], x: 30 },
  { k: 431, c: [90, 50, 25], x: 10, alt: 10 }, // Voucher (every special meal but the Gourmet one)
  { k: 432, c: [100, 75, 50], x: 15, alt: 15 }, // Gourmet Voucher (special id 0x1B0)
];
writeJson('kitchen', { skills, rolls });
console.log(skills.length, 'skills,', lists.map(l => l.length).join('/'), 'per list');
