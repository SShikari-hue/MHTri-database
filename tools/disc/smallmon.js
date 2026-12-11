#!/usr/bin/env node
// Small monsters from the PAL disc -> data/smallmon.json
//   data00 block 4 table 64: monster names by em id; block 5 table 0: ecology text (Hunter's Notes order)
//   04/icon_ita.brres texture "icon_m" (768x256 CI8 + PLT0): 64x64 cells, 12 per row, in Hunter's Notes order
// Usage: node tools/disc/smallmon.js --disc <extracted disc DATA dir>
'use strict';
const path = require('path');
const { LANG_FILES, readOmom, discDir, writeJson } = require('./lib');
const { readBrres, texInfo, pltColors, decode, png } = require('./brres');

const disc = discDir();
const L5 = Object.keys(LANG_FILES);
const T = Object.fromEntries(L5.map(l => [l, readOmom(path.join(disc, 'files/00', `data00_${LANG_FILES[l]}.bin`)).tables]));
const names = i => Object.fromEntries(L5.map(l => [l, T[l][4][64][i]]));
const eco = i => Object.fromEntries(L5.map(l => [l, T[l][5][0][i].replace(/-\n/g, '').replace(/\s*\n\s*/g, ' ').trim()]));

// Hunter's Notes order (ecology table / icon_m cells) -> em id
const SMALL = [['Aptonoth', 27], ['Kelbi', 34], ['Epioth', 23], ['Popo', 28], ['Bnahabra', 36], ['Altaroth', 33], ['Felyne', 30], ['Melynx', 31],
  ['Fish', 32], ['Giggi', 26], ['Jaggi', 10], ['Jaggia', 11], ['Baggi', 13], ['Ludroth', 17], ['Uroktor', 21], ['Delex', 22], ['Rhenoplos', 29]];

const br = readBrres(path.join(disc, 'files/04/icon_ita.brres'));
const img = decode(br.b, texInfo(br.b, br.tex.icon_m), pltColors(br.b, br.plt.icon_m));
const cell = i => {
  const C = 64, px = Buffer.alloc(C * C * 4), cx = (i % 12) * C, cy = Math.floor(i / 12) * C;
  for (let y = 0; y < C; y++) img.px.copy(px, y * C * 4, ((cy + y) * img.w + cx) * 4, ((cy + y) * img.w + cx + C) * 4);
  return 'data:image/png;base64,' + png(C, C, px).toString('base64');
};
const out = SMALL.map(([en, id], i) => {
  const n = names(id);
  if (n.en !== en) throw new Error(`name mismatch em${id}: ${n.en} != ${en}`);
  return { id, n, eco: eco(i), icon: cell(i) };
});
writeJson('smallmon', out);
