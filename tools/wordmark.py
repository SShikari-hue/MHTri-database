"""Wordmark like the MH4U Database drawer logo: two lines of heavy white capitals, the same width, stacked.
Font: Montserrat (SIL Open Font License, github.com/google/fonts ofl/montserrat), variable, drawn at weight 900 as
paths, so the app needs no font file. Needs fontTools. The app's drawer embeds the SVG (app.js buildDrawer).
usage: wordmark.py OUT.svg LINE1 LINE2 [weight]   (MONTSERRAT = path of Montserrat[wght].ttf)"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
F = os.environ.get('MONTSERRAT', os.path.expanduser('~/Progetti/mh3u-work/fonts/Montserrat.ttf'))
def line(font, text, track):
    gs = font.getGlyphSet(); cmap = font.getBestCmap(); x = 0; parts = []
    for ch in text:
        g = cmap[ord(ch)]; parts.append((g, x)); x += gs[g].width + track
    return parts, x - track
def path_of(font, parts, sx, sy, dx, dy):
    gs = font.getGlyphSet(); pen = SVGPathPen(gs); bp = BoundsPen(gs)
    for g, x in parts:
        t = (sx, 0, 0, -sy, dx + x * sx, dy)
        gs[g].draw(TransformPen(pen, t)); gs[g].draw(TransformPen(bp, t))
    return pen.getCommands(), bp.bounds
def make(out, l1, l2, weight=900, W=512, gap=0.09, color='#fff'):
    font = instantiateVariableFont(TTFont(F), {'wght': weight}, inplace=False)
    cap = font['OS/2'].sCapHeight; track = -cap * 0.03
    p1, w1 = line(font, l1, track); p2, w2 = line(font, l2, track)
    s1, s2 = W / w1, W / w2                     # each line scaled to the full width
    h1, h2 = cap * s1, cap * s2; g = gap * h1
    d1, b1 = path_of(font, p1, s1, s1, 0, h1); d2, b2 = path_of(font, p2, s2, s2, 0, h1 + g + h2)
    x0 = min(b1[0], b2[0]); x1 = max(b1[2], b2[2]); y0 = min(b1[1], b2[1]); y1 = max(b1[3], b2[3])   # the glyphs' own bounds
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.1f} {y0:.1f} {x1 - x0:.1f} {y1 - y0:.1f}" fill="{color}">'
           f'<path d="{d1}"/><path d="{d2}"/></svg>')
    open(out, 'w').write(svg); return svg
if __name__ == '__main__':
    make(sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 900)
