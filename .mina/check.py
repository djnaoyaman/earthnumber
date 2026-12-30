"""Enforce the existing measurement policy and inspect changed documents and media."""
import json, os, re, sys
from pathlib import Path
from risk import Page, read, tree, TRACK, RASTER, HTML
config=json.loads(Path(__file__).with_name('publication.json').read_text())
plan=json.loads((Path(os.environ['RUNNER_TEMP'])/'mina-risk.json').read_text())
level=plan['level']
assert str(level)==sys.argv[1] and level in (1,2,3,4) and not plan['errors']
root=Path(config['public_root'])
base=plan['base']
old=tree(base)
all_paths=tree('HEAD')
def files(paths):
    return {Path(p).relative_to(root).as_posix() for p in paths if Path(p).is_relative_to(root)}
paths=files(all_paths)
previous=files(old)
loader=root/config['loader']
raw=loader.read_bytes()
assert raw==read(base,str(loader)), 'Measurement policy migration requires separate approval'
assert all(x in raw for x in [b'G-H8FLV1B8H1', b'GTM-5C8NB8QH', b'consent'])
def urls(css):
    return [url.strip() for _,url in re.findall(r"""url\(\s*(['"]?)(.*?)\1\s*\)""",css,re.I) if url.strip() and not url.startswith(('data:','#'))]
def broken(css,p,paths):
    a=Page(''); a.refs=urls(css)
    return a.missing(p,config['site_url'],paths)
for p in plan['reasons']:
    path=Path(p)
    if p not in all_paths or not path.is_relative_to(root) or any(x.startswith('.') for x in path.parts):continue
    ext=path.suffix.lower()
    if ext not in HTML|{'.js','.mjs','.css','.svg'}:continue
    new=path.read_text(encoding='utf-8-sig')
    prior=read(base,p).decode('utf-8-sig') if p in old else ''
    if ext in HTML:
        a,b=Page(new),Page(prior)
        assert not (a.fragments-a.targets)-(b.fragments-b.targets), ('missing anchor',p)
        if 'data-mina-consent' in prior:assert 'data-mina-consent' in new, p
        if prior:assert a.tracking==b.tracking and a.private()==b.private() and a.canon==b.canon, p
        if not prior and not a.private():assert 'mina-measure.js' in new, p
    if ext in HTML|{'.js','.mjs'}:
        assert TRACK.findall(new)==TRACK.findall(prior), ('unexpected measurement change',p)
    if ext in HTML|{'.css','.svg'}:
        rel=path.relative_to(root).as_posix()
        assert not broken(new,rel,paths)-broken(prior,rel,previous), ('missing CSS resource',p)
if level>=2:
    for p in plan['html']:
        assert (Path(p).stat().st_size and Page(Path(p).read_text()).shape),p
    for p in plan['images']:
        from PIL import Image
        with Image.open(p) as im: im.verify()
        with Image.open(p) as im: im.load()
# This binary is fetched by land-elevation-area.mjs; a successful HTML response
# alone cannot detect damaged map data because the script hides the controls.
def validate_elevation_rle(raw, width, height):
    assert type(width) is int and type(height) is int and width > 0 and height > 0
    assert raw and len(raw) % 2 == 0, 'land elevation RLE must contain complete pairs'
    runs, codes = raw[::2], raw[1::2]
    assert all(runs) and max(codes) <= 39, 'invalid land elevation RLE pair'
    assert sum(runs) == width * height, 'land elevation RLE pixel count mismatch'

metadata=json.loads((root/'data/etopo-2022-land-elevation.json').read_text())
width,height=metadata['map']['width'],metadata['map']['height']
elevation=(root/'assets/land-elevation-map-rle.bin').read_bytes()
validate_elevation_rle(elevation,width,height)
for bad in [elevation[:-1], b'\x00'+elevation[1:], elevation[:1]+b'\x28'+elevation[2:], elevation[:-2]]:
    try:
        validate_elevation_rle(bad,width,height)
    except AssertionError:
        continue
    raise AssertionError('damaged land elevation map passed validation')
print(f'Land elevation RLE PASS: {len(elevation)} bytes, {width*height} pixels, four corruption cases rejected')
print('Policy and targeted checks passed',level,len(plan['html']),len(plan['images']))

def catalog(ref):
    data=read(ref,'catalog-data.js').decode().strip()
    rows=json.loads(data.split('=',1)[1].strip().removesuffix(';'))['exhibits']
    ids={row['id']:(row['number'],row['href'],row.get('page')) for row in rows}
    assert len(ids)==len(rows) and len(ids)>=216
    assert len(set(x[0] for x in ids.values()))==len(ids)
    return ids
assert catalog(base).items()<=catalog('HEAD').items(), 'Exhibit identity, number or route changed'
assert not old.keys()-all_paths.keys(), 'Source or public file missing'
