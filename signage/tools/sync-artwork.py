"""Derive static signage artwork from the checked-in, reviewed showpiece HTML.
Run from any directory: python signage/tools/sync-artwork.py <repo-root> [--check].
This tool refuses mismatched numbers, treatment or geometry rather than guessing.
"""
import argparse
import json
from pathlib import Path
import re

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('repo', type=Path)
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
stage_dir = Path(__file__).resolve().parent.parent
discovery = (args.repo/'discoveries.html').read_text()
home = (args.repo/'index.html').read_text()

def section(html, id):
    match = re.search(r'<section\b[^>]*id="'+re.escape(id)+r'"[^>]*>(.*?)</section>', html, re.S)
    if not match:
        raise ValueError('Missing showpiece: '+id)
    return match[1]

def svg_frame(label, body, styles=''):
    return (
        '<svg viewBox="0 0 900 640" role="img" xmlns="http://www.w3.org/2000/svg">'
        f'<title>{label}</title><rect x="4" y="4" width="892" height="632" rx="14" fill="#fff" stroke="#9aaacf" stroke-width="2"/>'
        f'<style>.art-label{{fill:#0033ad;font:600 28px system-ui,sans-serif}}.art-note{{fill:#0a1f5c;font:500 23px system-ui,sans-serif}}{styles}</style>{body}</svg>'
    )

rain = section(discovery, 'rain-volume')
if not all(term in rain for term in ('id="rainResult">100</span>','id="rainMmLabel">1 mm','id="rainAreaReadout">100 m²','id="rainTileVolume">1 L','id="rainCountReadout">1記号 1 L')):
    raise ValueError('Rain source snapshot must be 100 m² × 1 mm = 100 L')
lanes = re.findall(r'(<svg viewBox="[^"]+" aria-hidden="true">.*?</svg>)',rain,re.S)
assert len(lanes) == 3 and lanes[0].count('<rect') == 101 and lanes[2].count('<use') == 100
rain_graphic = svg_frame('屋根100平方メートルに深さ1ミリの雨。100マス、雨の深さを拡大した断面、100本の1リットル記号で比べる。',
    ''.join(f'<svg x="{x}" y="181" width="{w}" height="253" '+svg[5:] for x,w,svg in zip([23,332,523],[270,200,354],lanes))
    + '''<g class="art-label" text-anchor="middle">
      <text x="158" y="122">100 m²</text><text x="432" y="122">1 mm</text><text x="698" y="122">100 本</text>
    </g><g class="art-note" text-anchor="middle">
      <text x="158" y="491">青い1マス = 1 L</text><text x="432" y="491">深さだけ拡大</text><text x="698" y="491">1本 = 1 L</text>
    </g>''',
    '.rain-ring{fill:none;stroke:#9aaacf}#rainTiles rect{fill:#d8e7fb}#rainTiles .first{fill:#0033ad}'
    '.rain-ruler,.rain-ruler-label{stroke:#4768a7;fill:none;stroke-width:1}'
    '.rain-ruler-label{fill:#0a1f5c;stroke:none;font:9px system-ui,sans-serif}'
    '#rainWater{fill:#668ce9}#rainSurface{stroke:#0033ad;stroke-width:1.3}')

water = section(home, 'water')
geom = re.search(r'<svg class="water-gallery-drawing" viewBox="0 0 900 359"[^>]*>(.*?)</svg>',water,re.S)
if not geom:
    raise ValueError('Water gallery source is missing')
markup=re.sub(r'<(?:title|desc)\b[^>]*>.*?</(?:title|desc)>','',geom[1],flags=re.S)
diam = [float(s) for s in re.findall(r'data-diameter-km="([^"]+)"',markup)]
radii = [float(s) for s in re.findall(r'data-diameter-km="[^"]+"[^>]* r="([^"]+)"',markup)]
assert diam == [12742,1385,272.8,56.2] and len(radii) == 4
for actual, d in zip(radii,diam):
    assert abs(actual - radii[0]*d/diam[0]) < 1e-6, 'Diameter drawing no longer uses one scale'
water_graphic = svg_frame('地球12,742 kmと同じ縮尺で、全水量1,385 km、液体の淡水272.8 km、湖と川の淡水56.2 kmの三球。破線は位置だけを示す。', 
    f'<g transform="translate(24 104) scale(.947)">{markup}</g>'
    + '''<g class="art-label" text-anchor="middle">
      <text x="444" y="487">1,385 km</text><text x="620" y="487">272.8 km</text><text x="791" y="487">56.2 km</text>
    </g><g class="art-note" text-anchor="middle">
      <text x="444" y="535">すべての水</text><text x="620" y="535">液体の淡水</text><text x="791" y="535">湖と川の淡水</text>
    </g>''',
    '.water-axis{stroke:#9aaacf;stroke-width:1.2}.water-earth-drawing{stroke:#6689c4;stroke-width:1;fill:none}'
    '.water-earth-outline{stroke:#3d68b2;stroke-width:1.5;fill:#d8e7fb}.water-earth-drawing>path{fill:#638bcc;stroke:none;opacity:.56}'
    '.water-earth-size,.water-pointer-number{font:600 23px system-ui,sans-serif;fill:#0033ad}'
    '.water-pointer{stroke:#7592c2;stroke-width:1.4}.water-callout{fill:none;stroke:#7f99c4;stroke-width:1.2;stroke-dasharray:3 6}'
    '[data-water-sphere="1"] .water-callout{stroke:#0033ad;stroke-width:2.3}.water-globe{fill:url(#earthWaterGlint)}')
moon = section(discovery, 'moon-recession')
disc = re.search(r'<svg class="moon-disc" aria-hidden="true" viewBox="0 0 200 160">(.*?)</svg>',moon,re.S)
if not disc or not all(term in moon for term in ('id="moonResult">3.80','--moon-total:10%;--moon-first:100%','0〜38 m','最初の100年を10倍に拡大')):
    raise ValueError('Moon source illustration or ruler range/default has changed')
def ruler(y, fraction, labels):
    start, span = 88, 724
    ticks=''.join(f'<path d="M{start+span*i/20:g} {y}v22" stroke="#5272b4" stroke-width="1.2"/>' for i in range(21))
    q=''.join(f'<text class="art-note" x="{start+span*i/4:g}" y="{y+58}" text-anchor="{("start","middle","end")[(i!=0)+(i==4)]}">{label}</text>' for i,label in enumerate(labels))
    return (f'<rect x="{start}" y="{y}" width="{span}" height="22" fill="#d5e0f5"/>'
            f'<rect x="{start}" y="{y}" width="{span*fraction:g}" height="22" fill="#0033ad"/>'
            f'{ticks}<path d="M{start+span*fraction:g} {y-8}v38" stroke="#0a1f5c" stroke-width="4"/>{q}')
moon_graphic = svg_frame('月の模式図、0〜38mの全体のものさしと、最初の100年（3.80m）を10倍にした拡大図。現在の平均速度を使った計算。',
    f'<svg x="524" y="28" width="277" height="234" viewBox="0 0 200 160" class="moon-disc" aria-hidden="true">{disc[1]}</svg>'
    + '<text class="art-label" x="88" y="236">全体のものさし</text>'
    + ruler(259,.1,['0','9.5','19','28.5','38 m'])
    + '<text class="art-label" x="88" y="434">最初の100年を10倍に拡大</text>'
    + ruler(457,1,['0','0.95','1.90','2.85','3.80 m']),
    '.moon-disc circle,.moon-disc path{fill:none;stroke:#0033ad}'
    '.moon-disc .moon-disc-edge{fill:#f8faff;stroke-width:1.35}'
    '.moon-orbit-a{opacity:.24;stroke-dasharray:1 3}.moon-orbit-b{opacity:.26}'
    '.moon-disc-lines{opacity:.42}.moon-crosshair{opacity:.55;stroke-width:.65}')
payload='// Generated by signage/tools/sync-artwork.py from the reviewed display sections. Do not edit.\n'
for key, drawing in zip(['rainArt','waterArt','moonArt'],[rain_graphic,water_graphic,moon_graphic]):
    payload+=f'export const {key} = {json.dumps(drawing, ensure_ascii=False)};\n'
output=stage_dir/'artwork.js'
if args.check:
    assert output.read_text()==payload, 'Signage artwork is stale; review upstream changes'
    print('PASS signage art and source readout geometry are in sync')
else:
    output.write_text(payload)
