#!/usr/bin/env node
// Blademaster damage data for the monster page's "Best weapons" tab, read from the PAL main.dol (RMHP08).
// Addresses are the NTSC ones of the decompilation (InusualZ/mhtri-decomp, RMHE08); PAL .data = NTSC + 0x7C0 for these
// tables, PAL .sdata and .sdata2 = NTSC + 0x24C0.
//   pl_weapon0/1/2/3_hit_table, pl_class7_hit_table, pl_frame_hit_table: 0x1A-byte attack records (hit_data_apply):
//     +0x04 s16 life = motion value, +0x0A u16 mask (1 = blunt only: the move sets cut/blunt 0/100, see below),
//     +0x12 s8 strength = stun (KO) build-up; negative = none, but Punishing Draw (skill 199) makes a draw attack stun
//     by its absolute value (Pl_attack_set_sub)
//   pl_shell_id_tbl (misnamed in the decomp): the class's cut / blunt percentages hit_part_rate_get weighs the part's
//     cut and impact hitzones with (the larger product counts); moves on blunt-only records call pl_shell_ids_set(0, 100)
//   pl_weapon0_charge_shell_ids: Great Sword cut percentage per charge level (pl_weapon0_charge_attack_set)
//   hit_sharpness_rate_tbl / _elem_rate_tbl / _status_rate_tbl: per sharpness colour (red..purple)
// Move names and Classic Controller inputs come from the act handlers (decoded for MHTri-weakness): they describe the
// move, they are not official names. Each move points at the record that holds its numbers.
'use strict';
const fs = require('fs');
const path = require('path');
const { discDir, writeJson } = require('./lib');

const b = fs.readFileSync(path.join(discDir(), 'sys/main.dol'));
const secs = [];
for (let i = 0; i < 18; i++) {
  const off = b.readUInt32BE(i * 4), addr = b.readUInt32BE(0x48 + i * 4), size = b.readUInt32BE(0x90 + i * 4);
  if (size) secs.push({ off, addr, size });
}
const at = a => { for (const s of secs) if (a >= s.addr && a < s.addr + s.size) return s.off + a - s.addr; throw new Error('address ' + a.toString(16) + ' not in the DOL'); };
const DATA = a => at(a + 0x7C0), SDATA = a => at(a + 0x24C0), SDATA2 = SDATA;
const f32s = (o, n) => Array.from({ length: n }, (_, i) => +b.readFloatBE(o + i * 4).toFixed(4));

// sanity: the raw sharpness table must read 0.5 .. 1.5, or the offsets are wrong for this DOL
const sharpRaw = f32s(DATA(0x805CDD70), 7);
if (sharpRaw.join() !== '0.5,0.75,1,1.05,1.2,1.32,1.5') throw new Error('unexpected sharpness table ' + sharpRaw + ': not the PAL main.dol?');
const sharpEl = f32s(DATA(0x805CDD8C), 7);
const sharpSt = f32s(DATA(0x805CDDA8), 7);
const cb = DATA(0x805BFFCC);
const rates = cls => [b[cb + cls * 2], b[cb + cls * 2 + 1]];
const cs = SDATA(0x80792178), charge = [0, 1, 2, 3].map(i => b[cs + i]);
// pl_act sdata2 pool: crit x1.25 / x0.75, Long Sword spirit gauge, Heroics, Adrenaline, Worry, Fortify
const K = a => +b.readFloatBE(SDATA2(a)).toFixed(4);
const consts = { crit: K(0x8079A0B4), critNeg: K(0x8079A08C), spirit: [1, K(0x8079A0AC), K(0x8079A0A8), K(0x8079A0B0)], heroics: K(0x8079A030), worry: K(0x8079A034), adrenaline: K(0x8079A038), fortify: [1, K(0x8079A040), K(0x8079A03C)], phial: K(0x8079A0B4) };
if (consts.crit !== 1.25 || consts.spirit[3] !== 1.3) throw new Error('unexpected sdata2 constants ' + JSON.stringify(consts));

// [kind, table address, record count, class id for pl_shell_id_tbl]
const TABLES = { GS: [0x805C6804, 25, 0], SnS: [0x805C7E50, 23, 1], Hammer: [0x805C9608, 35, 2], Lance: [0x805E92E8, 24, 3], LS: [0x805CBC80, 32, 7], SwAxe: [0x805E0734, 31, 8] };
const rec = (k, r) => {
  const [a, n] = TABLES[k]; if (r < 1 || r >= n) throw new Error(`${k} record ${r} out of range`);
  const o = DATA(a) + r * 0x1A;
  return { mv: b.readInt16BE(o + 4), blunt: b.readUInt16BE(o + 10) === 1, ko: b.readInt8(o + 18) }; // negative: only a draw attack with Punishing Draw (skill 199) stuns, by -ko
};
// [name key, level, record, underwater, inputs]; GS charge levels pick the charge cut percentage
const MOVES = {
  GS: [['vslash', 0, 1, 0, 'X{h} → {r}'], ['vslash', 1, 8, 0, 'X{h} → {r}'], ['vslash', 2, 9, 0, 'X{h} → {r}'], ['vslash', 3, 10, 0, 'X{h} → {r}'], ['combo', 0, 3, 0, 'A'], ['combo', 0, 2, 0, 'X+A'], ['follow', 0, 11, 0, 'X{h} → {r} → X'], ['charged2', 0, 12, 0, 'X{h} → {r} → X → X{h} → {r}'], ['charged2', 1, 14, 0, 'X{h} → {r} → X → X{h} → {r}'], ['charged2', 2, 15, 0, 'X{h} → {r} → X → X{h} → {r}'], ['charged2', 3, 16, 0, 'X{h} → {r} → X → X{h} → {r}']],
  SnS: [['combo', 1, 1, 0, 'X'], ['combo', 2, 2, 0, 'X → X'], ['shield', 0, 3, 0, 'X → X → X'], ['combo', 3, 4, 0, 'X → X → X'], ['second', 0, 6, 0, 'A'], ['second', 0, 8, 0, 'A → A'], ['double', 0, 5, 0, 'X+A'], ['spin', 0, 7, 0, 'X{s}'], ['shield', 0, 9, 0, 'A{s}'], ['shield', 0, 10, 0, 'A{s} → A'], ['single', 0, 13, 0, 'A{s} → X{b}'],
    ['combo', 1, 14, 1, 'X'], ['combo', 2, 15, 1, 'X+A → X'], ['combo', 3, 16, 1, 'X+A → X → X'], ['double', 0, 18, 1, 'X+A'], ['double', 0, 18, 1, 'A'], ['single', 0, 19, 1, 'A{s}'], ['finish', 0, 21, 1, 'X+A → X{b}'], ['rising', 0, 17, 1, 'X+A → X{b} ({m})']],
  Hammer: [['combo', 0, 1, 0, 'A'], ['combo', 0, 2, 0, 'X'], ['combo', 0, 3, 0, 'X → X'], ['combo', 0, 4, 0, 'X → X → X'], ['combo', 0, 3, 0, 'A → X'], ['charge', 1, 6, 0, 'R{h} → {r}'], ['charge', 2, 14, 0, 'R{h} → {r}'], ['super1', 0, 3, 0, 'R{h} → {r}'], ['chargem', 1, 6, 0, 'R{h} + {m} → {r}'], ['chargem', 2, 14, 0, 'R{h} + {m} → {r}'], ['spinhit', 0, 11, 0, 'R{h} + {m} → {r}'], ['spinend', 0, 13, 0, 'R{h} + {m} → {r}'], ['afterspin', 0, 15, 0, 'R{h} + {m} → {r} → X'], ['single', 0, 1, 0, 'R{h} → {r} → X'],
    ['combo', 0, 2, 1, 'A → X']],
  Lance: [['mid', 1, 1, 0, 'X'], ['high', 1, 2, 0, 'A'], ['high', 2, 4, 0, 'A → A'], ['high', 3, 3, 0, 'A → A → A'], ['mid', 2, 15, 0, 'A → X'], ['mid', 3, 5, 0, 'A → A → X'], ['sweep', 0, 6, 0, 'X+A'], ['counter', 0, 12, 0, 'A → R{h} + A → {r}']],
  LS: [['vslash', 0, 1, 0, 'X'], ['combo', 0, 4, 0, 'X → X'], ['thrust', 0, 2, 0, 'A'], ['combo', 0, 7, 0, 'X+A'], ['combo', 0, 5, 0, 'A → X'], ['combo', 0, 3, 0, 'R → X'], ['combo', 0, 6, 0, 'R → R → X'], ['spirit', 1, 8, 0, 'R'], ['spirit', 2, 10, 0, 'R → R'], ['spirit3', 1, 11, 0, 'R → R → R'], ['spirit3', 2, 12, 0, 'R → R → R'], ['spirit3', 3, 13, 0, 'R → R → R'], ['round', 0, 21, 0, 'R → R → R → R'], ['fade', 0, 16, 0, 'R → X+A{s}'], ['spiritx', 0, 9, 0, 'R']],
  SwAxe: [['three', 0, 1, 0, 'X'], ['combo', 0, 4, 0, 'X{s}'], ['combo', 0, 2, 0, 'A'], ['combo', 0, 3, 0, 'A → X'], ['finish', 0, 5, 0, 'A → X → X'], ['morph', 0, 9, 0, 'X{s} → R'], ['charged', 0, 10, 0, 'X{s} → R → X+A'], ['combo', 0, 15, 0, 'X{s} → R → X']],
};
// records the act code arms with attack kind 1 (pl_weapon*_attack_set: hit flags 5 or 4, without bit 2): no element
// on those hits (Sword and Shield shield bashes, the Lance shield bash, a Great Sword nudge)
const NO_ELEM = { SnS: [3, 9, 10, 20], Lance: [14], GS: [13] };
const out = { sharpRaw, sharpEl, sharpSt, sharpAff: [0, 0, 0, 0, 5, 10, 15], charge, consts, classes: {} };
for (const [k, [, , cls]] of Object.entries(TABLES)) {
  const [cut, blunt] = rates(cls);
  out.classes[k] = { cut, blunt, moves: MOVES[k].map(([n, lv, r, uw, seq]) => { const x = rec(k, r); return [n, lv, x.mv, uw, seq, x.blunt ? 1 : 0, x.ko, (NO_ELEM[k] || []).includes(r) ? 0 : 1]; }) };
}
writeJson('motions', out);
console.log('motions', Object.entries(out.classes).map(([k, c]) => `${k} ${c.moves.length} (${c.cut}/${c.blunt})`).join(', '));
