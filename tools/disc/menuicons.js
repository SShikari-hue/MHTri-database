#!/usr/bin/env node
// Village menu glyphs from the PAL disc -> data/menuicons.json (PNG data URIs)
//   04/village_ita.brres texture "v_c8_00" (1024x256 CI8, white glyphs the game tints): the Moga village menu
//   emblems; "v_iro00" (512x256 RGB5A3): the coloured marks of the village screens.
//   The sprite layout tables that cut them are code (decomp hud/layout.cpp get_lsp_data), so the rectangles below
//   are the glyphs' own bounds in the texture (each is one connected shape):
//     fleet  v_c8_00 873,199 62x56  the boat of the Fishing Fleet (Argosy captain's dock) menu
//     farm   v_c8_00 939,200 65x54  the tree of the Moga Farm menu
//     star   v_iro00   1,28  26x25 the red star of the village rank / request screens
//   slots: the decoration slot marks of the equipment screens (lsp_ideco_slot1_base / lsp_equip_ideco_tama, menu02):
//     sprite 0x8B8 empty slot, 0x8BC slot holding a jewel, 0x8C2 no slot
//   el / ail: the equipment status sheet's element and status icons (decomp menu/menu_infomation.cpp
//     status_element_icon {18,20,24,26,22,-1} by element type 1 fire, 2 water, 3 thunder, 4 dragon, 5 ice, then
//     status_ailment_icon {8,6,9,-1} for poison, paralysis, sleep): icon01 20px cells drawn by draw_tex_icon_square.
//     The two tables are found in main.dol by their shape (5 cells, -1, 0, 0, 3 cells, -1).
//     Stun and exhaustion have no weapon status, so the sheet has no cell for them: they are the HUD's own cells,
//     icon01 20px cell 7 (the dizzy stars, first of cockpit_skill_icon_cells, the player status row) and cell 42
//     (the panting face).
//   hit: the damage kinds of the monster hitzone tables, icon01's top row of weapon-kind cells (atlas_icon_uv_get:
//     20px, v 0): cut = column 1 (long sword), impact = column 4 (hammer), shot = column 7 (bowgun)
//   quest: icon01 20px status cell 40 (atlas_cell20_uv_get: 12 a row from v 20), the parchment with the red seal,
//     the icon the user picked for quests. questKill / questCap / questGather: the quest mark the game draws over a
//     hunter who has taken a quest (hud/lobby_hud.cpp move_work_draw): cell 29, the sheet with the dashed tear line
//     and the folded corner (cell 30, the torn half, for a hunter who joined someone else's quest), tinted by the
//     quest's mark (menu/menu_quest.cpp quest_board_accept, quests.js q.mark): F01010 red (slay / hunt), B4B4B4 grey
//     (capture), 10F010 green (deliver); 4040F0 blue for arena challenges (flag 0x10, no disc quest has it)
//   layout sprites come from com_data.rso lsp_data: 0x24-byte _SPR_DATA_ records, +0x12 texture slot, +0x14/+0x18 uv, +0x1C RGBA tint).
//     Texture slots follow main.dol's name list: 0 icon, 1 icon01, 2 icon_m, 3-6 waku00-03, 7-9 menu00-02; the
//     award icons' sprite 0xB5C (slot 1, v 160) and the active-skill diamond 0x623 (slot 7, menu00) check the order.
//   chacha: Cha-Cha with the Acorn Mask, the 2D drawing of the online waiting screen (files/00/ec.tpl image 4, 256x256
//     RGB5A3, loaded by 01/net_data.rso): two dance frames among leaves and notes; the first frame's figure is cut out
//     as the connected shape at the centre of its box (77,9)-(164,111), with its soft edge, on a square
// Usage: node tools/disc/menuicons.js --disc <extracted disc DATA dir>
'use strict';
const path = require('path');
const { discDir, writeJson, readRso } = require('./lib');
const { readBrres, texInfo, pltColors, decode, png } = require('./brres');

const disc = discDir();
const br = readBrres(path.join(disc, 'files/04/village_ita.brres'));
const tex = {};
const img = n => tex[n] || (tex[n] = decode(br.b, texInfo(br.b, br.tex[n]), pltColors(br.b, br.plt[n])));
const crop = (n, x0, y0, w, h) => {
  const t = img(n), s = Math.max(w, h), px = Buffer.alloc(s * s * 4), ox = (s - w) >> 1, oy = (s - h) >> 1;
  for (let y = 0; y < h; y++) t.px.copy(px, ((oy + y) * s + ox) * 4, ((y0 + y) * t.w + x0) * 4, ((y0 + y) * t.w + x0 + w) * 4);
  return 'data:image/png;base64,' + png(s, s, px).toString('base64');
};
// a layout sprite: its texture cell tinted with its colour, as the game draws it
const SLOT = ['icon', 'icon01', 'icon_m', 'waku00', 'waku01', 'waku02', 'waku03', 'menu00', 'menu01', 'menu02'];
const menu = readBrres(path.join(disc, 'files/04/menu_ita.brres')), icon = readBrres(path.join(disc, 'files/04/icon_ita.brres'));
const rso = readRso(path.join(disc, 'files/01/com_data.rso'));
const sprite = id => {
  const b = rso.b, o = rso.exports.lsp_data + id * 0x24, name = SLOT[b[o + 0x12]];
  const src = [menu, icon, br].find(x => x.tex[name]);
  const t = decode(src.b, texInfo(src.b, src.tex[name]), pltColors(src.b, src.plt[name]));
  const u0 = b.readInt16BE(o + 0x14), v0 = b.readInt16BE(o + 0x16), w = b.readInt16BE(o + 0x18) - u0, h = b.readInt16BE(o + 0x1A) - v0, c = [b[o + 0x1C], b[o + 0x1D], b[o + 0x1E]];
  const px = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const si = ((v0 + y) * t.w + u0 + x) * 4, di = (y * w + x) * 4; for (let k = 0; k < 3; k++) px[di + k] = t.px[si + k] * c[k] / 255; px[di + 3] = t.px[si + 3]; }
  return 'data:image/png;base64,' + png(w, h, px).toString('base64');
};
const cell20 = (c, name = 'icon01', tint = null) => {   // tint: the vertex colour the game multiplies the cell by
  const t = decode(icon.b, texInfo(icon.b, icon.tex[name]), pltColors(icon.b, icon.plt[name])), u0 = (c % 12) * 20, v0 = (Math.floor(c / 12) + 1) * 20, px = Buffer.alloc(20 * 20 * 4);
  for (let y = 0; y < 20; y++) t.px.copy(px, y * 80, ((v0 + y) * t.w + u0) * 4, ((v0 + y) * t.w + u0 + 20) * 4);
  if (tint) for (let i = 0; i < px.length; i += 4) for (let k = 0; k < 3; k++) px[i + k] = px[i + k] * tint[k] / 255;
  return 'data:image/png;base64,' + png(20, 20, px).toString('base64');
};
// recolour the red pixels of a cell (the seal: red well above green and blue) to colour c, keeping their shading
const reseal = (uri, c) => {
  const { inflateSync } = require('zlib'), b = Buffer.from(uri.split(',')[1], 'base64');
  let o = 8, idat = [], w = 0, h = 0;
  while (o < b.length) { const n = b.readUInt32BE(o), t = b.toString('latin1', o + 4, o + 8), d = b.subarray(o + 8, o + 8 + n);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); if (d[8] !== 8 || d[9] !== 6) throw new Error('reseal: RGBA8 only'); }
    if (t === 'IDAT') idat.push(d); o += 12 + n; }
  const raw = inflateSync(Buffer.concat(idat)), px = Buffer.alloc(w * h * 4), st = w * 4;
  for (let y = 0; y < h; y++) { const f = raw[y * (st + 1)];
    for (let x = 0; x < st; x++) { const v = raw[y * (st + 1) + 1 + x], a = x >= 4 ? px[y * st + x - 4] : 0, up = y ? px[(y - 1) * st + x] : 0, ul = y && x >= 4 ? px[(y - 1) * st + x - 4] : 0;
      const pa = Math.abs(up - ul), pb = Math.abs(a - ul), pc = Math.abs(a + up - 2 * ul);
      px[y * st + x] = (v + [0, a, up, (a + up) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? up : ul][f]) & 255; } }
  for (let i = 0; i < px.length; i += 4) { const [r, g, bl] = px.subarray(i, i + 3);
    if (px[i + 3] && r > 100 && r - g > 70 && r - bl > 70) { const l = r / 255; for (let k = 0; k < 3; k++) px[i + k] = Math.round(c[k] * l); } }
  return 'data:image/png;base64,' + png(w, h, px).toString('base64');
};
const fsx = require('fs');
const dol = fsx.readFileSync(path.join(disc, 'sys/main.dol'));
let st = null;
for (let o = 0; o + 12 <= dol.length; o++) {
  const w = dol.subarray(o, o + 12);
  if (w[5] !== 0xFF || w[6] || w[7] || w[11] !== 0xFF) continue;
  const e = [...w.subarray(0, 5)], a = [...w.subarray(8, 11)];
  if (e.every(v => v >= 12 && v < 36) && new Set(e).size === 5 && a.every(v => v < 12) && new Set(a).size === 3) {
    if (st) throw new Error('status icon tables not unique'); st = { e, a };
  }
}
if (!st) throw new Error('status icon tables not found in main.dol');
const row0 = c => { const t = decode(icon.b, texInfo(icon.b, icon.tex.icon01), pltColors(icon.b, icon.plt.icon01)), px = Buffer.alloc(1600);
  for (let y = 0; y < 20; y++) t.px.copy(px, y * 80, (y * t.w + c * 20) * 4, (y * t.w + c * 20 + 20) * 4);
  return 'data:image/png;base64,' + png(20, 20, px).toString('base64'); };
// one image of a TPL file (no palette formats only)
const tplImage = (file, i) => {
  const b = fsx.readFileSync(file); if (b.readUInt32BE(0) !== 0x0020AF30) throw new Error('not a TPL: ' + file);
  const io = b.readUInt32BE(b.readUInt32BE(8) + i * 8);
  return decode(b, { h: b.readUInt16BE(io), w: b.readUInt16BE(io + 2), fmt: b.readUInt32BE(io + 4), data: b.readUInt32BE(io + 8) }, null);
};
// the connected shape (alpha > 25) nearest the centre of a box, with the soft pixels around it, on a transparent square
const cutOut = (t, x0, y0, x1, y1) => {
  const A = (x, y) => x >= 0 && y >= 0 && x < t.w && y < t.h ? t.px[(y * t.w + x) * 4 + 3] : 0, cx = (x0 + x1) >> 1, cy = (y0 + y1) >> 1;
  let seed = null, best = Infinity;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (A(x, y) > 25 && (x - cx) ** 2 + (y - cy) ** 2 < best) { best = (x - cx) ** 2 + (y - cy) ** 2; seed = [x, y]; }
  const on = new Uint8Array(t.w * t.h), st = [seed]; on[seed[1] * t.w + seed[0]] = 1;
  while (st.length) { const [x, y] = st.pop(); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (A(X, Y) > 25 && !on[Y * t.w + X]) { on[Y * t.w + X] = 1; st.push([X, Y]); } } }
  const keep = (x, y) => on[y * t.w + x] || (A(x, y) > 0 && [-1, 0, 1].some(dy => [-1, 0, 1].some(dx => on[(y + dy) * t.w + x + dx])));
  let bx0 = t.w, by0 = t.h, bx1 = 0, by1 = 0;
  for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) if (on[y * t.w + x]) { bx0 = Math.min(bx0, x); by0 = Math.min(by0, y); bx1 = Math.max(bx1, x + 1); by1 = Math.max(by1, y + 1); }
  bx0--; by0--; bx1++; by1++;
  const w = bx1 - bx0, h = by1 - by0, s = Math.max(w, h), ox = (s - w) >> 1, oy = (s - h) >> 1, px = Buffer.alloc(s * s * 4);
  for (let y = by0; y < by1; y++) for (let x = bx0; x < bx1; x++) if (x >= 0 && y >= 0 && keep(x, y)) t.px.copy(px, ((y - by0 + oy) * s + x - bx0 + ox) * 4, (y * t.w + x) * 4, (y * t.w + x) * 4 + 4);
  return 'data:image/png;base64,' + png(s, s, px).toString('base64');
};
const out = {
  hit: [row0(1), row0(4), row0(7)],
  // app order: fire, water, thunder, ice, dragon (game types 1, 2, 3, 5, 4)
  el: [0, 1, 2, 4, 3].map(t => cell20(st.e[t])),
  ail: { poison: cell20(st.a[0]), para: cell20(st.a[1]), sleep: cell20(st.a[2]), stun: cell20(7), exhaust: cell20(42) },
  quest: cell20(40),
  questKill: cell20(29, 'icon01', [0xF0, 0x10, 0x10]), questCap: cell20(29, 'icon01', [0xB4, 0xB4, 0xB4]),
  questGather: cell20(29, 'icon01', [0x10, 0xF0, 0x10]),
  slot: sprite(0x8B8), slotFull: sprite(0x8BC), slotNone: sprite(0x8C2),
  fleet: crop('v_c8_00', 873, 199, 62, 56),
  farm: crop('v_c8_00', 939, 200, 65, 54),
  star: crop('v_iro00', 1, 28, 26, 25),
  chacha: cutOut(tplImage(path.join(disc, 'files/00/ec.tpl'), 4), 77, 9, 164, 111),
};
writeJson('menuicons', out);
console.log('menu icons', Object.keys(out).join(', '));
