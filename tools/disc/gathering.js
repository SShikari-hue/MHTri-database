#!/usr/bin/env node
// Gathering points from the PAL disc -> data/gathering.json
//   quest_data.rso stNNN_item_tbl and stNNN_rnd_item_tbl: pointer arrays (slot 0 empty), one lot per gathering point:
//   {u16 weight, u16 item} ... {0xFFFF}. Stage NNN = map index of data00 table 4/11 (1 Deserted Island ... 7 Underwater Ruin).
//   Which table a quest uses, and the area each point sits in, are not decoded yet.
// Usage: node tools/disc/gathering.js --disc <extracted disc DATA dir>
'use strict';
const path = require('path');
const { readRso, discDir, writeJson } = require('./lib');

const disc = discDir();
const r = readRso(path.join(disc, 'files/01/quest_data.rso'));
const b = r.b;
const lot = p => {
  const out = [];
  for (; b.readUInt16BE(p) !== 0xFFFF && out.length < 16; p += 4) { const w = b.readUInt16BE(p), it = b.readUInt16BE(p + 2); if (it && w) out.push([it, 1, w]); }
  return out;
};
const table = exp => {
  const a = r.exports[exp]; if (a == null) return [];
  const pts = [];
  for (let i = 1; i < 128; i++) {
    const p = r.ptr(a + i * 4);
    if (p == null) break;
    const l = lot(p);
    if (l.length) pts.push(l);
  }
  return pts;
};
const out = [];
for (let st = 1; st <= 7; st++) {
  const id = String(st).padStart(3, '0');
  const tables = [table(`st${id}_item_tbl`), table(`st${id}_rnd_item_tbl`)].filter(t => t.length);
  if (tables.length) out.push({ map: st, tables });
}
writeJson('gathering', out);
console.log(out.map(m => `map${m.map}: ${m.tables.map(t => t.length).join('+')}`).join(' '));
