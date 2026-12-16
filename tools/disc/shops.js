#!/usr/bin/env node
// Shops by progress and the Moga Woods hunt pay, from the PAL main.dol -> data/shops.json
//
// InusualZ/mhtri-decomp (NTSC RMHE08; names partly guesses) and the PAL main.dol:
// - item shops: lobby/lb_npc.cpp lb_shop_stock_get picks the stock list by the shop NPC (5 Gal with the Goods in the
//   village, 39 Pint-sized Peddler, 41 Captain Tool and 50 Guild Store Clerk in the city); a list is {u16 item,
//   u16 unlock condition} ... item 0. lb_shop_buy_list_build adds the *_net list of 39 and 41 when the game is online.
// - equipment shops: lb_eqshop tables, rows {u16 id, u16 offline condition, u16 online condition} ... id 0: five armor
//   tables (head, body, arms, waist, legs) and five weapon tables (Great Sword, Sword and Shield, Hammer, Lance,
//   bowgun frames). The offline condition is the village's (Outfitter), the online one the city's (Armory Clerk).
// - unlock conditions (lobby/fn_802FA9A0.cpp lb_unlock_cond_ck): 0 always; 1-27 lb_unlock_cond_tbl0, 28-39
//   lb_unlock_cond_tbl1, each a list of progress flags ... 0xFFFF that must all be set. Which quest raises which flag
//   is code: lobby/lb_pane_ui.cpp lb_progress_rewards_check (village), lobby/lb_npc.cpp fn_801FBF78 (city) and
//   fn_8004CAD8.cpp hunter_rank_progress_flags_set (the HR flags 51-55 / 460-464); COND below transcribes them.
// - Moga Woods hunt pay (lobby/fn_801E0ADC.cpp lb_goods_sale_list_build / lb_goods_sale_all): the hunt and capture
//   counts of the free hunt (lb_fq_result_items_take adds them to the user data) are paid in Resources when reported (userdata +0x3F04, "Res"):
//   large monsters {u16 em, u16 Resources per hunt, u16 Resources per capture, u16 0}, small monsters {u16 em, u16 Resources, u16
//   condition}. They follow the village buyer's price rows (the decomp's lb_trade_* tables).
// The PAL .data here sits 0x7C0 after the NTSC addresses; every table is checked by its shape.
// Usage: node tools/disc/shops.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { textTable, discDir, writeJson } = require('./lib');

const disc = discDir();
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) secs.push({ off: dol.readUInt32BE(i * 4), addr: dol.readUInt32BE(0x48 + i * 4), size: dol.readUInt32BE(0x90 + i * 4) });
const a2f = a => { for (const s of secs) if (s.size && a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; return null; };
const u16 = o => dol.readUInt16BE(o), u32 = o => dol.readUInt32BE(o);

// lb_shop_stock_get: clrlwi r0,r3,16; cmpwi r0,5; beq; cmpwi r0,39; beq; cmpwi r0,41; beq; cmpwi r0,50; beq; b;
// then four lis r3 / addi r3 / blr returning the lists
let sg = -1;
for (let o = dol.indexOf(Buffer.from('5460043e2c000005', 'hex')); o >= 0 && sg < 0; o = dol.indexOf(Buffer.from('5460043e2c000005', 'hex'), o + 4))
  if (u32(o + 0x0C) === 0x2C000027 && u32(o + 0x14) === 0x2C000029 && u32(o + 0x1C) === 0x2C000032) sg = o;
if (sg < 0) throw new Error('lb_shop_stock_get not found');
const lisAddi = o => (((u32(o) & 0xFFFF) << 16) + ((u32(o + 4) & 0xFFFF) << 16 >> 16)) >>> 0;
const NPCS = [5, 39, 41, 50];
const stock = Object.fromEntries(NPCS.map((n, i) => [n, lisAddi(sg + 0x28 + i * 12)]));
const list = (a, w = 2) => { const r = []; for (let o = a2f(a); u16(o) && r.length < 200; o += w * 2) r.push(Array.from({ length: w }, (_, k) => u16(o + k * 2))); return r; };
// the online extras follow lists 39 and 41 (NTSC lb_shop_items_npc39_net = npc39 + 0x58, npc41_net = npc41 + 0x58)
const after = a => a + 0x58; // both lists take 0x58 bytes (npc41's 20 rows end with two zero rows)
const names = textTable(disc, 'data10', 1, 2); // NPC names by NPC id
const shops = NPCS.map(n => ({ npc: n, n: names[n], items: list(stock[n]), ...(n === 39 || n === 41 ? { net: list(after(stock[n])) } : {}) }));

const delta = stock[5] - 0x805DD298; // PAL - NTSC in this part of .data
if (delta !== 0x7C0) console.warn('note: .data delta', delta.toString(16));
// unlock conditions
const tbl0 = a2f(0x805D8BA0 + delta), tbl1 = tbl0 + 0x70;
const flagsOf = p => { const r = []; if (!p) return null; for (let o = a2f(p); u16(o) !== 0xFFFF && r.length < 16; o += 2) r.push(u16(o)); return r; };
const condFlags = {};
for (let c = 1; c < 40; c++) {
  const p = u32(c < 28 ? tbl0 + c * 4 : tbl1 + (c - 28) * 4);
  if (p && (p < 0x80000000 || p > 0x81800000)) throw new Error('unlock condition table moved');
  condFlags[c] = flagsOf(p);
}
if (JSON.stringify(condFlags[30]) !== '[60,51]' || JSON.stringify(condFlags[7]) !== '[27]') throw new Error('unlock conditions changed');
// what clears each condition: quests (all, or `any` of them), hunter rank, or a village story step
const COND = {
  1: { story: 1 }, 2: { story: 1 }, 3: { story: 1 }, 4: { story: 1 }, 5: { story: 1 }, 6: { story: 1 },
  7: { q: [1000] }, 8: { q: [1003, 1004] }, 9: { q: [2000] }, 10: { q: [1013] }, 11: { q: [1014] }, 12: { q: [2001] },
  13: { q: [1024] }, 14: { q: [1026] }, 15: { q: [1027] }, 16: { q: [2002] }, 17: { q: [1030, 1031, 1032, 1033], any: 2 },
  18: { q: [2003] }, 19: { q: [1036] }, 20: { q: [2004] }, 21: { q: [1040, 1041, 1042], any: 2 }, 22: { story: 1 },
  23: { q: [1044, 1045], story: 1 }, 24: { story: 1 }, 25: { q: [1049] }, 26: { q: [2005] },
  28: {}, 29: { city: 1 },
  30: { q: [10001, 10004, 10005, 10008, 10013], hr: 8 }, 31: { q: [14000], hr: 9 },
  32: { q: [10051, 10058, 10059, 10061, 10064], hr: 17 }, 33: { q: [14001], hr: 18 },
  34: { q: [10100, 10101, 10106, 10108, 10112], hr: 30 }, 35: { q: [14002], hr: 31 },
  36: { q: [15003, 15006, 15007, 15009, 15014], hr: 39 }, 37: { q: [19000], hr: 40 },
  38: { q: [15051, 15053, 15056, 15060, 15062], hr: 50 }, 39: { q: [19001], hr: 51 },
};
// the HR flags check the transcription: hunter_rank_progress_flags_set raises 51/460/52/461/53/462/54/463/55/464 at
// HR 8/9/17/18/30/31/39/40/50/51
const HRF = { 51: 8, 460: 9, 52: 17, 461: 18, 53: 30, 462: 31, 54: 39, 463: 40, 55: 50, 464: 51 };
for (let c = 30; c < 40; c++) if (HRF[condFlags[c][1]] !== COND[c].hr) throw new Error('HR of condition ' + c);
const conds = Object.fromEntries(Object.entries(COND).map(([c, o]) => [c, { ...o, flags: condFlags[c] || [] }]));

// equipment shops
const eqArr = (ntsc, n) => { const a = a2f(ntsc + delta); return Array.from({ length: n }, (_, i) => list(u32(a + i * 4), 3).filter(r => r[1] !== 0xFF)); };
const armor = eqArr(0x805ED304, 5), weapons = eqArr(0x805ED318, 5);
if (armor[0][0].join() !== '1,0,28' || weapons[4].length !== 3) throw new Error('equipment shop tables changed');
const ARMOR_PARTS = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'], WEAPON_KINDS = ['GS', 'SnS', 'Hammer', 'Lance', 'Frame'];

// Moga Woods hunt pay: after the village buyer's rows (lb_trade_price_rows, 0x74 bytes)
const buyAt = dol.indexOf(Buffer.from('0097001e0000010c00320000', 'hex'));
if (buyAt < 0) throw new Error('village buyer rows not found');
const small = [], large = [];
for (let o = buyAt + 0x74; u16(o); o += 6) small.push([u16(o), u16(o + 2), u16(o + 4)]);
for (let o = buyAt + 0x74 + 0x44; u16(o); o += 8) large.push([u16(o), u16(o + 2), u16(o + 4)]);
if (large[0].join() !== '12,150,200' || small.length !== 10) throw new Error('hunt pay rows changed');

writeJson('shops', {
  npcNames: { outfitter: names[7], armory: names[57] },
  shops, conds,
  armor: Object.fromEntries(ARMOR_PARTS.map((k, i) => [k, armor[i]])),
  weapons: Object.fromEntries(WEAPON_KINDS.map((k, i) => [k, weapons[i]])),
  huntPay: { large, small },
});
console.log(shops.map(s => `${s.n.en}: ${s.items.length}${s.net ? ' + ' + s.net.length + ' online' : ''}`).join(' | '),
  '| armor', armor.map(a => a.length).join('/'), '| weapons', weapons.map(a => a.length).join('/'), '| hunt pay', large.length, small.length);
