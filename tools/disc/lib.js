// Shared readers for the extracted PAL disc (DolphinTool extract -> <disc>/DATA/files/...).
'use strict';
const fs = require('fs');
const path = require('path');

const LANG_FILES = { it: 'ita', en: 'eng', fr: 'fre', es: 'spa', de: 'ger' };

// Text archives data00/10/11_<lang>.bin: "OMOM", u32 block count, u32 0x40, then per block (u32 size, u32 next offset);
// blocks start at 0x40 and follow each other. A block starts with a header of (u32 table offset, u32 count) pairs; each
// table is `count` u32 offsets of NUL-terminated UTF-8 strings, all relative to the block start.
function readOmom(file) {
  const b = fs.readFileSync(file);
  if (b.toString('latin1', 0, 4) !== 'OMOM') throw new Error('not OMOM: ' + file);
  const n = b.readUInt32BE(4);
  const blocks = [];
  let off = 0x40;
  for (let i = 0; i < n; i++) {
    const size = b.readUInt32BE(0x0C + i * 8);
    blocks.push({ off, size });
    off += size;
  }
  const str = o => { let e = o; while (b[e]) e++; return b.toString('utf8', o, e); };
  const tables = blocks.map(({ off: bo, size }) => {
    const out = [];
    if (bo + 4 > b.length) return out;
    const first = b.readUInt32BE(bo); // the header ends where the first table starts
    for (let h = 0; h < first && h + 8 <= size; h += 8) {
      const to = b.readUInt32BE(bo + h), cnt = b.readUInt32BE(bo + h + 4);
      if (!cnt || to >= size || bo + to + cnt * 4 > b.length) break;
      const t = [];
      for (let k = 0; k < cnt; k++) t.push(str(bo + b.readUInt32BE(bo + to + k * 4)));
      out.push(t);
    }
    return out;
  });
  return { b, blocks, tables };
}
// tables[block][table] for all five languages -> array of {it,en,...}
function textTable(disc, file, block, table) {
  const per = {};
  for (const [l, f] of Object.entries(LANG_FILES)) per[l] = readOmom(path.join(disc, 'files/00', `${file}_${f}.bin`)).tables[block][table];
  return per.en.map((_, i) => Object.fromEntries(Object.keys(LANG_FILES).map(l => [l, per[l][i]])));
}

// Minimal RSO reader: sections, exports, internal relocations (ptr(o) = target file offset of a relocated word).
function readRso(file) {
  const b = fs.readFileSync(file);
  const u32 = o => b.readUInt32BE(o);
  const h = { numSections: u32(0x08), sectionInfo: u32(0x0C), intRelOff: u32(0x30), intRelSize: u32(0x34), expOff: u32(0x40), expSize: u32(0x44), expNames: u32(0x48) };
  const sections = [];
  for (let i = 0; i < h.numSections; i++) sections.push({ off: u32(h.sectionInfo + i * 8) & ~1, size: u32(h.sectionInfo + i * 8 + 4) });
  const cstr = o => { let e = o; while (b[e]) e++; return b.toString('latin1', o, e); };
  const exports = {};
  for (let o = h.expOff; o < h.expOff + h.expSize; o += 16) {
    const sec = u32(o + 8), so = u32(o + 4);
    exports[cstr(h.expNames + u32(o))] = sections[sec] ? sections[sec].off + so : null;
  }
  const relocs = new Map();
  for (let o = h.intRelOff; o < h.intRelOff + h.intRelSize; o += 12) {
    const at = u32(o), info = u32(o + 4), add = u32(o + 8), sec = info >>> 8, type = info & 0xFF;
    if ((type === 1 || type === 0) && sections[sec]) relocs.set(at, sections[sec].off + add);
  }
  return { b, sections, exports, ptr: o => relocs.has(o) ? relocs.get(o) : null };
}

function discDir() {
  const i = process.argv.indexOf('--disc');
  // --disc, else MHTRI_DISC, else ../../mhtri-work/disc/DATA next to the repository's parent folder
  const local = path.resolve(__dirname, '../../../../mhtri-work/disc/DATA');
  const d = i > 0 ? process.argv[i + 1] : process.env.MHTRI_DISC || (fs.existsSync(path.join(local, 'files')) ? local : null);
  if (!d) throw new Error('pass --disc <extracted disc DATA dir> (the folder that contains files/), or set MHTRI_DISC');
  return d;
}
const writeJson = (name, obj) => {
  const out = path.resolve(__dirname, '../../data', name + '.json');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(obj));
  console.log('wrote', path.relative(process.cwd(), out), (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
};
module.exports = { LANG_FILES, readOmom, textTable, readRso, discDir, writeJson };
