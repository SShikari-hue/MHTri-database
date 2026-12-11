#!/usr/bin/env node
// Full map names -> data/mapnames.json
//
// The game's map tables (data00 block 4 tables 11 and 61) only hold short names ("D. Island", "SndyPlains"...), and no
// texture carries the names either. The full names appear in quest titles and in dialogue ("Harvest Tour: Sandy
// Plains", "Rumble in the Great Desert", "Hunters named it the "Sacred Land""...). They are listed here per language,
// keyed by the English short name, and each one is checked against that language's texts (data00/10/11/20 and the
// quest files): a name not found in the game text is dropped, and the short name stays.
// Underwater Ruin has no full name in any language's text, nor do the Land Arena in Italian, French and Spanish and the
// Water Arena in Spanish: those keep their short names. German "Große Wüste" is checked as "großen Wüste", the only
// form the text uses.
// Usage: node tools/disc/mapnames.js --disc <extracted disc DATA dir>
'use strict';
const fs = require('fs');
const path = require('path');
const { LANG_FILES, discDir, writeJson } = require('./lib');

const disc = discDir();
const FULL = {
  'D. Island': { en: 'Deserted Island', it: 'Isola deserta', fr: 'Île déserte', es: 'Isla Desierta', de: 'Ödnis-Insel' },
  'SndyPlains': { en: 'Sandy Plains', it: 'Piane sabbiose', fr: 'Plaines de sable', es: 'Llanos arenosos', de: 'Sandebene' },
  'FloodedFor': { en: 'Flooded Forest', it: 'Foresta inondata', fr: 'Forêt inondée', es: 'Bosque inundado', de: 'Flutwald' },
  'Grt Desert': { en: 'Great Desert', it: 'Grande deserto', fr: 'Grand désert', es: 'Gran desierto', de: ['Große Wüste', 'großen Wüste'] },
  'Land Arena': { en: 'Land Arena', de: 'Landarena' },
  'WaterArena': { en: 'Water Arena', it: 'Arena acquatica', fr: "Arène d'eau", de: 'Wasserarena' },
  'SacredLand': { en: 'Sacred Land', it: 'Terra sacra', fr: 'Terre sacrée', es: 'Sagrado', de: 'Heiliges Land' },
  'Moga Woods': { en: 'Moga Woods', it: 'Boschi di Moga', fr: 'Forêt Moga', es: 'Bosque de Moga', de: 'Moga-Wald' },
};
const FILES = ['00/data00', '00/data10', '00/data11', '00/data20', '05/quest00', '05/quest01', '05/quest03'];
const text = {};
for (const [l, f] of Object.entries(LANG_FILES)) {
  text[l] = FILES.map(x => { const p = path.join(disc, 'files', `${x}_${f}.bin`); return fs.existsSync(p) ? fs.readFileSync(p).toString('utf8') : ''; })
    .join('\n').replace(/\s+/g, ' ').toLowerCase();
}
const out = {};
for (const [short, names] of Object.entries(FULL)) {
  out[short] = {};
  for (const [l, v] of Object.entries(names)) {
    const [name, probe] = Array.isArray(v) ? v : [v, v];
    if (text[l].includes(probe.toLowerCase())) out[short][l] = name;
    else console.warn(`not in the ${l} text: ${probe}`);
  }
}
writeJson('mapnames', out);
console.log(Object.entries(out).map(([k, v]) => `${k}: ${Object.keys(v).join(',')}`).join(' | '));
