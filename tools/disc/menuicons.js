#!/usr/bin/env node
// Village menu glyphs from the PAL disc -> data/menuicons.json (PNG data URIs)
//   04/village_ita.brres texture "v_c8_00" (1024x256 CI8, white glyphs the game tints): the Moga village menu
//   emblems; "v_iro00" (512x256 RGB5A3): the coloured marks of the village screens.
//   The sprite layout tables that cut them are code (decomp hud/layout.cpp get_lsp_data), so the rectangles below
//   are the glyphs' own bounds in the texture (each is one connected shape):
//     fleet  v_c8_00 873,199 62x56  the boat of the Fishing Fleet (Argosy captain's dock) menu
//     farm   v_c8_00 939,200 65x54  the tree of the Moga Farm menu
//     star   v_iro00   1,28  26x25 the red star of the village rank / request screens
// Usage: node tools/disc/menuicons.js --disc <extracted disc DATA dir>
'use strict';
const path = require('path');
const { discDir, writeJson } = require('./lib');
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
const out = {
  fleet: crop('v_c8_00', 873, 199, 62, 56),
  farm: crop('v_c8_00', 939, 200, 65, 54),
  star: crop('v_iro00', 1, 28, 26, 25),
};
writeJson('menuicons', out);
console.log('menu icons', Object.keys(out).join(', '));
