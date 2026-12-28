"""Turn the digits of assets/font.woff2 into outlines for 3D numbers. Writes digits.js. Needs fonttools and brotli."""
import json
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
here = Path(__file__).resolve().parent
f = TTFont(here/'../../assets/font.woff2')
if 'fvar' in f: f = instancer.instantiateVariableFont(f, {a.axisTag: 800 if a.axisTag == 'wght' else a.defaultValue for a in f['fvar'].axes})
glyphs, names, out = f.getGlyphSet(), f.getBestCmap(), {}
from fontTools.pens.recordingPen import DecomposingRecordingPen
for ch in '0123456789':
    pen = DecomposingRecordingPen(glyphs); glyphs[names[ord(ch)]].draw(pen); ops = []
    for op, pts in pen.value:
        if op == 'qCurveTo':  # split implied on-curve points into plain quadratics
            *off, end = pts
            for i, q in enumerate(off):
                nxt = end if i == len(off)-1 else ((q[0]+off[i+1][0])/2, (q[1]+off[i+1][1])/2); ops.append(['Q', *q, *nxt])
        elif op in ('moveTo', 'lineTo'): ops.append([op[0].upper(), *pts[0]])
        elif op == 'curveTo': ops.append(['C', *[v for p in pts for v in p]])
        elif op == 'closePath': ops.append(['Z'])
    out[ch] = {'w': glyphs[names[ord(ch)]].width, 'd': ops}
(here/'digits.js').write_text('// Made by digits.py from assets/font.woff2 (Open Sans, OFL).\nconst DIGITS='+json.dumps({'em': f['head'].unitsPerEm, 'cap': f['OS/2'].sCapHeight, 'glyphs': out}, separators=(',', ':')))
