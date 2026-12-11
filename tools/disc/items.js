#!/usr/bin/env node
// Full item list from the PAL disc -> data/itemtable.json
//   com_data.rso  Item_data: 747 records of 0x14 bytes (decomp: ItemDataRecord)
//     +0x00 u8 type (3 = decoration)  +0x01 u8 rarity-1  +0x02 u8 flags  +0x03 u8 carry limit
//     +0x04 u8 icon shape (cell of the 38x38 icon atlas)  +0x05 u8 icon color (item_kind_color_tbl)
//     +0x06 u16 sort key  +0x0C s32 buy price  +0x10 u32 sell price
//   data00_<lang>.bin  block 0: table 0 = item names, table 1 = descriptions (747 each)
//   04/icon_ita.brres  texture "icon": 384x456 IA4 atlas, 10 columns of 38x38 cells, tinted by the game
//   main.dol  item_kind_color_tbl: 12 RGBA words (white, red, green, blue, yellow, purple, cyan, orange,
//             pink, yellow-green, grey, -), found by shape since its address differs from the US build
// Usage: node tools/disc/items.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { textTable, readRso, discDir, writeJson } = require('./lib');
const { readBrres, texInfo, decode, png } = require('./brres');

const disc = discDir();
const rso = readRso(path.join(disc, 'files/01/com_data.rso'));
const base = rso.exports.Item_data;
const names = textTable(disc, 'data00', 0, 0);
const descs = textTable(disc, 'data00', 0, 1);

// item_kind_color_tbl in main.dol
const dol = fs.readFileSync(path.join(disc, 'sys/main.dol'));
const rgb = v => [v >>> 24, (v >>> 16) & 255, (v >>> 8) & 255];
let colors = null;
for (let o = 0; o + 48 <= dol.length && !colors; o += 4) {
  const c = []; for (let k = 0; k < 12; k++) c.push(rgb(dol.readUInt32BE(o + k * 4)));
  const [w, r, g, bl, y] = c;
  if (w.every(v => v > 200) && r[0] > 150 && r[1] < 120 && r[2] < 120 && g[1] > 150 && g[0] < 170 && g[2] < 200 &&
    bl[2] > 150 && bl[0] < 160 && y[0] > 180 && y[1] > 160 && y[2] < 140 && (dol.readUInt32BE(o) & 255) === 255)
    colors = c.slice(0, 11).map(x => '#' + x.map(v => v.toString(16).padStart(2, '0')).join(''));
}
if (!colors) throw new Error('item_kind_color_tbl not found in main.dol');

const valid = n => n && !/^ERR\d+/.test(n) && !/[぀-ヿ一-鿿]/.test(n) && n !== '--';
const items = {};
for (let id = 1; id < names.length; id++) {
  if (!valid(names[id].en)) continue;
  const o = base + id * 0x14, b = rso.b;
  items[id] = {
    n: names[id],
    d: Object.fromEntries(Object.entries(descs[id]).map(([l, s]) => [l, s.replace(/\s*\n\s*/g, ' ').trim()])),
    t: b[o], rar: b[o + 1] + 1, max: b[o + 3], ic: b[o + 4], col: b[o + 5],
    buy: b.readInt32BE(o + 0x0C), sell: b.readUInt32BE(o + 0x10),
  };
}

// icon atlas as PNG data URI (grayscale+alpha; the app tints it per item color)
const br = readBrres(path.join(disc, 'files/04/icon_ita.brres'));
const img = decode(br.b, texInfo(br.b, br.tex.icon), null);
const atlas = 'data:image/png;base64,' + png(img.w, img.h, img.px).toString('base64');

writeJson('itemtable', { colors, cell: 38, cols: 10, atlas, items });
console.log('items', Object.keys(items).length, 'colors', colors.join(' '));
