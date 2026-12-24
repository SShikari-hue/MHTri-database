#!/usr/bin/env node
// Cha-Cha, the Shakalaka companion, from the PAL disc -> data/chacha.json
//
// Code: InusualZ/mhtri-decomp ai/ai_npc.cpp (the companion in a quest), lobby/lb_companion_ui.cpp (his menu, screen
// 13: Masks, Abilities, Dances, the skill unlocks), lobby/lb_npc.cpp (what a quest result adds), quest/quest_entry.cpp.
// PAL main.dol: .data = NTSC + 0x7C0 for the companion tables, .sdata = NTSC + 0x24C0.
//
// - Level: lbl_805D43A0, 31 rows {u16 exp needed, attack, defense, Ability learned at that level}; ai_npc_level_get
//   (exp = save +0x51A0). Valor: lbl_805D44EC, 21 rows {u16 valor needed, stamina} (save +0x51A2).
// - Masks: lbl_805D4358[7] -> 0x18-byte records: +0 two tuning rows {u8 kind (0 attack %, 1 defense %, 2 speed,
//   3 max health, 4 none), s16 value[6] by Mastery level} (ai_npc_behaviour_apply), +4 Ability slots[6] by Mastery,
//   +0x10 gathering chance % (fn_802D4020, +20 with Gatherer), +0x14 the Mastery gain scale: after a quest the worn
//   Mask's Mastery (save +0x51A6[mask]) rises by the quest's Valor gain x scale (lb_npc.cpp, ai_behaviour_scaled_get).
//   Mastery levels: lbl_805D4560 {0,20,60,120,200,300} (fn_802D7C6C).
// - Exp of a quest (result_hunt_rank_get): sum over monster ids of result_hunt_rank_tbl[id] x (kills + captures) +
//   the feeding bonus (<= 100). Valor (result_time_rank_get): result_time_rank_tbl {minutes, valor} pairs + the
//   feeding bonus (<= 10). Nothing when Cha-Cha stayed home or the quest failed.
// - Abilities (sigils): names data00 b4 t5, texts data10 b1 t8; known at the start: a new game sets the bit mask
//   +0x519C to 60 (bits 2-5, the four element sigils, userdata_item.cpp); level-ups add the level row's Ability
//   (lb_page_flags_update -> ai_skill_mask_get); a quest result where a listed monster was slain or captured adds the
//   bits of result_rank_points_tbl; lb_skill_unlock_items gives five through the Argosy's tomes (progress flags 9-13).
//   Slot rules (lb_skill_clash_flags_get): one element/status sigil per Mask, Element Atk Up needs an element sigil,
//   Ailment Atk Up a status one, Hunter/Gatherer and Seven Lives/Last Stand exclude each other.
// - Dances: names data00 b4 t7 (two known at the start: save +0x51A4/+0x51A5 = 0/1, lb_skill_unlock_announce: the
//   other two are Argosy unlocks 75/76), effects data00 b4 t8. Cha-Cha keeps two Dances; the four sequences
//   first-first, first-second, second-second, second-first give lbl_805D41A0[a*4+b] (fn_802D6A00), their stamina cost
//   by the effect's rank (ai_npc_level_rank_get, fn_802D77DC: 30/50/70).
// - Mask specials, by Mastery: Lamp fire seconds lbl_805D5354; Grill lbl_805D5360 {well-done %, rare %, burnt %,
//   minutes before the next roast}; Ancient (air) lbl_805D5378 / Fluffy (monster marks) lbl_805D5390 {seconds on,
//   seconds of rest}; Mystery Pot: ai_npc_motion_variant_tbl, a chain of six lists (fn_802D89D4).
// - Mask unlocks: Lamp, Grill and Fluffy are Villager Requests (lb_deli_list_data / lb_deli_data); the Mystery Pot
//   Mask is the Head Farmer's talk (lobby_data.rso talkNpc019, condition flag 0x50 = a Villager Request); the Ancient
//   Mask the story scene that sets flag 0x58 (lb_act_gate_demo); False Felyne the Argosy unlock 92.
// Usage: node tools/disc/chacha.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { textTable, discDir, writeJson } = require('./lib');

const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };
const D = a => a2f(a + 0x7C0); // NTSC .data address -> PAL file offset
const u16 = o => dol.readUInt16BE(o), s16 = o => dol.readInt16BE(o), u32 = o => dol.readUInt32BE(o);
const arr = (o, n, f = u16, step = 2) => Array.from({ length: n }, (_, i) => f(o + i * step));
const check = (ok, what) => { if (!ok) throw new Error(what + ' changed'); };

// level and valor
const lvT = D(0x805D43A0);
const levels = Array.from({ length: 30 }, (_, i) => arr(lvT + (i + 1) * 8, 4));
check(levels[1].join() === '4,73,8,13' && levels[29].join() === '34220,170,140,1', 'level table');
const vaT = D(0x805D44EC);
const valor = Array.from({ length: 20 }, (_, i) => arr(vaT + (i + 1) * 4, 2));
check(valor[0].join() === '0,50' && valor[19].join() === '1045,150', 'valor table');
const mastery = arr(D(0x805D4560), 6);
check(mastery.join() === '0,20,60,120,200,300', 'mastery table');

// masks
const maskNames = textTable(disc, 'data00', 4, 6), maskText = textTable(disc, 'data10', 1, 7);
const masks = arr(D(0x805D4358), 7, u32, 4).map((p, i) => {
  const f = a2f(p), t = a2f(u32(f));
  const mods = [0, 1].map(k => [dol[t + k * 14], arr(t + k * 14 + 2, 6, s16)]).filter(([k]) => k <= 3);
  return { n: maskNames[i], d: maskText[i], slots: [...dol.slice(f + 4, f + 10)], mods, gather: dol[f + 0x10], gain: +dol.readFloatBE(f + 0x14).toFixed(2) };
});
check(masks[0].slots.join() === '1,1,1,2,2,3' && masks[6].slots.join() === '0,0,1,1,2,2' && masks[1].gain === 1.5, 'mask records');

// exp per monster and valor per quest time
const expW = arr(D(0x805D4498), 41);
check(expW[2] === 500 && expW[20] === 1000, 'exp weights');
const t = arr(D(0x805D4540), 16, s16);
const valorTime = [];
for (let i = 0; t[i] >= 0; i += 2) valorTime.push([t[i], t[i + 1]]);
check(JSON.stringify(valorTime[6]) === '[30,10]', 'valor time table');

// abilities: names, texts, how each is learned
const sigNames = textTable(disc, 'data00', 4, 5), sigText = textTable(disc, 'data10', 1, 8);
const sigils = sigNames.map((n, id) => ({ id, n, d: sigText[id] })).slice(1);
const byMon = [];
for (let o = D(0x805D46A0); u16(o) !== 0xFF; o += 8) {
  const bits = []; for (let q = a2f(u32(o + 4)); u16(q) !== 0xFF; q += 2) bits.push(u16(q));
  byMon.push([u16(o), bits]);
}
check(byMon.length === 15 && byMon[0].join() === '12,13', 'monster ability table');
for (const s of sigils) {
  const lv = levels.findIndex(r => r[3] === s.id);
  const L = [];
  if ([2, 3, 4, 5].includes(s.id)) L.push(['start']);
  if (lv >= 0) L.push(['lv', lv + 1]);
  for (const [em, bits] of byMon) if (bits.includes(s.id)) L.push(['mon', em]);
  s.learn = L;
}
// lb_skill_unlock_items: {progress flag (= Argosy unlock id), flag set once announced, ability}
const TOMES = [[11, 20], [9, 19], [12, 22], [10, 21], [13, 27]];
for (const [u, id] of TOMES) sigils[id - 1].learn.push(['argosy', u]);
check(sigils.every(s => s.learn.length), 'ability sources');
const effText = textTable(disc, 'data00', 4, 8);

// dances
const dances = textTable(disc, 'data00', 4, 7);
const combo = [...dol.slice(D(0x805D41A0), D(0x805D41A0) + 16)];
check(combo.join() === '0,6,11,10,3,1,7,2,12,5,6,4,9,8,13,3', 'dance table');
const rank = e => [1, 3, 6, 9, 12, 13].includes(e) ? 1 : [2, 4, 7, 10, 11].includes(e) ? 2 : 0; // ai_npc_level_rank_get
const cost = [30, 50, 70]; // fn_802D77DC
const effects = effText.map((n, i) => ({ n, cost: cost[rank(i)] }));

// mask specials by Mastery
const lamp = arr(D(0x805D5354), 6, s16);
const grill = Array.from({ length: 6 }, (_, i) => [...dol.slice(D(0x805D5360) + i * 4, D(0x805D5360) + i * 4 + 4)]);
const pairs = a => Array.from({ length: 6 }, (_, i) => arr(D(a) + i * 4, 2, s16));
const ancient = pairs(0x805D5378), fluffy = pairs(0x805D5390);
check(lamp.join() === '60,90,120,150,180,210' && grill[0].join() === '40,40,20,6' && ancient[5].join() === '180,0' && fluffy[0].join() === '5,30', 'mask special tables');
const pot = arr(D(0x805D4628), 6, u32, 4).map(p => { const r = []; for (let q = a2f(p); u16(q) !== 0xFF; q += 2) r.push(u16(q)); return r; });
check(pot[0].length === 30 && pot.slice(1).every(l => l.length === 10), 'mystery pot lists');

// Villager Requests: lb_deli_data rows {4 x (u16 item, u16 count); item 0xFFFF = Resource Points; 3 text pointers}
// and lb_deli_list_data rows {u16 unlock condition, u16 flag, u16 flag, s16 order, s32 flag set, u8 talk}
const deliAt = dol.indexOf(Buffer.from('ffff0096015500010000', 'hex')) - 0x54; // the Monster Fluid request is row 3
check(deliAt > 0 && u16(deliAt) === 0xFFFF && u16(deliAt + 2) === 30 && u16(deliAt + 0x1C) === 0x63, 'Villager Request costs'); // row 0: 30 Resource Points, row 1: Iron Ore
const order = k => { const r = { res: 0, items: [] }; for (let j = 0; j < 4; j++) { const o = deliAt + k * 0x1C + j * 4, it = u16(o), n = u16(o + 2); if (it === 0xFFFF) r.res = n; else if (it) r.items.push([it, n]); } return r; };
const requests = [];
for (let o = deliAt + 0x1F0; u16(o) !== 0xFFFF && requests.length < 32; o += 16) {
  const need = [u16(o + 2), u16(o + 4)].filter(f => f !== 0xFFFF);
  requests.push({ c: u16(o), need, ...order(s16(o + 6)), flag: dol.readInt32BE(o + 8) });
}
check(requests.length === 16 && requests[11].flag === 0x57 && requests[11].res === 500, 'Villager Requests');
// Junior (Chief's Son) presents each request in a talk: talkNpc004 condition rows set flags 0xC1-0xCA
const req = f => { const r = requests.find(x => x.flag === f); return { c: r.c, res: r.res, items: r.items, talk: r.need.some(x => x >= 0xC1 && x <= 0xCA) ? 1 : 0, after: r.need.filter(x => x < 0xC1).map(x => requests.findIndex(y => y.flag === x)) }; };
const reqList = requests.map(r => ({ c: r.c, res: r.res, items: r.items, flag: r.flag, after: r.need.filter(x => x < 0xC1).map(x => requests.findIndex(y => y.flag === x)) }));
masks[0].unlock = { start: 1 };
masks[1].unlock = { req: req(0x57) };
masks[2].unlock = { story: 1 };
masks[3].unlock = { req: req(0x50), npc: 'farmer' };
masks[4].unlock = { req: req(0x5A) };
masks[5].unlock = { req: req(0x5B) };
masks[6].unlock = { argosy: 92 };

// feeding during a quest (ai_npc_step20_arm): item -> [max health +, health +, max stamina +, stamina +, exp bonus,
// valor bonus]; 'full' = to the maximum. Burnt / Poisoned / Tinged / Drugged Meat: anger +50, exp +10, valor +1, and
// poison (unless Antidotal), paralysis or sleep.
const feed = [[45, 0, 50, 0, 50, 15, 2], [27, 25, 50, 0, 0, 25, 3], [239, 25, 50, 25, 50, 40, 5], [26, 50, 'full', 0, 0, 70, 7], [240, 50, 'full', 50, 'full', 100, 10]];
const badMeat = [28, 30, 31, 32];
const help = [176, 177, 178, 179].map(k => textTable(disc, 'data00', 4, k));
const monNames = textTable(disc, 'data00', 4, 64).slice(0, 41);

writeJson('chacha', { levels, valor, mastery, masks, expW, valorTime, sigils, dances, combo, effects, lamp, grill, ancient, fluffy, pot, requests: reqList, feed, badMeat, help, monNames, startDances: [0, 1], argosyDances: [[2, 75], [3, 76]] });
console.log('Cha-Cha:', masks.length, 'masks,', sigils.length, 'abilities,', dances.length, 'dances,', requests.length, 'villager requests');
