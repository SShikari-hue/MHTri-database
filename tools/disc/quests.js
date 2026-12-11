#!/usr/bin/env node
// Quests from the PAL disc -> data/quests.json
//   05/quest00_<lang>.bin (village), quest01 (city), quest03 (arena): "OMOM", u32 count, then per quest
//   (u32 offset, u32 size); each block starts with a 0x4B8-byte QuestRecord (decomp quest/quest_types.h):
//     +0x000 name  +0x02C u16 id  +0x02E main goal  +0x08A u8 stars  +0x08B u8 map (data00 table 4/11)
//     +0x08C sub A goal  +0x0B5 sub B goal  +0x0DE sub condition  +0x13A s16 time (min)  +0x13C fail text
//     +0x19A client  +0x1C9 description  +0x314 3 monster slots (u8 em, -, -, u8 count, u8 level, u8 level roll)
//     +0x330 3 goals (u32 kind, u16 target, u16 count)  +0x348 fee  +0x34C reward  +0x350/+0x354 sub rewards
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
    if (!q.subA.en) { delete q.subA; }
    if (!q.subB.en) { delete q.subB; }
    quests.push(q);
  }
}

// HP scale per level for each large monster (same formula as MHTri-weakness: HP = floor(f32(base * scale)))
const em = readRso(path.join(disc, 'files/01/em_data.rso'));
const nando = em.exports.em_nando_tbl;
const tables = [0, 1, 2, 3, 4].map(i => em.ptr(nando + i * 4));
const hpScale = {};
for (const id of new Set(quests.flatMap(q => q.mons.map(m => m.em)))) {
  const e = em.exports[`em${String(id).padStart(3, '0')}_data`];
  if (e == null) continue;
  const t = tables[em.b[e + 0x0E]];
  hpScale[id] = Array.from({ length: 61 }, (_, l) => em.b.readFloatBE(t + l * 0x1C)); // exact f32 values
}

writeJson('quests', {
  maps: tbl(4, 11), monNames: tbl(4, 64), classes: tbl(4, 65), ecology: tbl(5, 0).map(o => Object.fromEntries(Object.entries(o).map(([l, s]) => [l, s.replace(/-\n/g, '').replace(/\s*\n\s*/g, ' ')]))),
  hpScale, quests,
});
console.log('quests', quests.length, Object.fromEntries(FILES.map(([, r]) => [r, quests.filter(q => q.reg === r).length])));
