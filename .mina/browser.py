"""Render local release files at their canonical URLs, with external traffic blocked."""
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeoutError
from urllib.parse import urlsplit,unquote,quote
from pathlib import Path
import json,os
from risk import tree,HTML
cfg=json.loads(Path(__file__).with_name('publication.json').read_text())
plan=json.loads((Path(os.environ['RUNNER_TEMP'])/'mina-risk.json').read_text())
root=Path(cfg['public_root']).resolve()
prefix=cfg['site_url']
site=urlsplit(prefix)
def serve(route):
    u=urlsplit(route.request.url)
    if u.netloc!=site.netloc or not u.path.startswith(site.path):
        return route.abort()
    file=(root/unquote(u.path[len(site.path):])).resolve()
    if file.is_dir():file=file/'index.html'
    if not file.is_relative_to(root) or not file.is_file():return route.fulfill(status=404,body='Missing')
    if route.request.resource_type=='media':
        return route.fulfill(status=204,body='')
    route.fulfill(path=file)
def controls(page):
    field=page.locator('#catalogSearch')
    count=page.locator('#catalogCount')
    field.fill('水圧')
    page.wait_for_function("document.querySelector('#catalogCount').textContent.includes('／') && !document.querySelector('#catalogCount').textContent.includes('216 件')",timeout=8000)
    field.fill('')
    page.wait_for_function("document.querySelector('#catalogCount').textContent.includes(' 件') && !document.querySelector('#catalogCount').textContent.startsWith('0 ')",timeout=8000)
def elevation_controls(page):
    # Failed or corrupt map requests intentionally fall back to the static image.
    # Require the interactive experience, not merely a successful document load.
    try:
        page.locator('#le-controls').wait_for(state='visible', timeout=10000)
    except PlaywrightTimeoutError:
        print('Elevation diagnostic:', page.evaluate("""async () => {
            const sources=[...document.scripts].filter(s=>s.src.includes('land-elevation'));
            const output={scripts:sources.map(s=>[s.src,s.type]),mapHidden:document.querySelector('#le-map').hidden};
            for (const name of ['land-elevation-area.mjs','data/etopo-2022-land-elevation.json','assets/land-elevation-map-rle.bin']) {
                try {
                    const r=await fetch(new URL(name,location.href));
                    output[name]=[r.status,r.headers.get('content-type'),(await r.arrayBuffer()).byteLength];
                } catch(e) { output[name]=String(e); }
            }
            try { await import(sources[0].src); output.module='imported'; }
            catch(e) { output.module=String(e); }
            return output;
        }"""), flush=True)
        raise
    assert page.locator('#le-map').is_visible() and page.locator('#le-static').is_hidden()
    def blue_pixels():
        return page.locator('#le-map').evaluate("""canvas => {
            const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
            let count=0;
            for(let i=0;i<pixels.length;i+=4)
                if(pixels[i]===0 && pixels[i+1]===51 && pixels[i+2]===173 && pixels[i+3]===255) count++;
            return count;
        }""")
    def verify(index, fraction):
        assert page.locator('#le-range').input_value()==str(index)
        assert page.locator('#le-share').inner_text().strip()==fraction
        assert page.locator(f'[data-le-row="{index}"]').evaluate("el => el.classList.contains('is-current')")
        assert page.locator(f'button[data-le-target="{index}"]').get_attribute('aria-pressed')=='true'
        return blue_pixels()
    initial=verify(5,'26.2%')
    page.locator('button[data-le-target="8"]').click()
    high=verify(8,'5.1%')
    page.locator('button[data-le-target="0"]').click()
    land=verify(0,'100.0%')
    page.locator('button[data-le-target="5"]').click()
    assert 0 < high < initial < land and verify(5,'26.2%') == initial, (high,initial,land)
    print('Land elevation interactive map PASS: 1000m / 3000m / all land / restored', flush=True)

pages=set(['index.html','land-elevation-area.html']+cfg['samples'])
for p in (tree('HEAD') if plan['level']==4 else plan['html']):
    path=Path(p).resolve()
    if path.is_relative_to(root) and path.suffix.lower() in HTML:
        rel=path.relative_to(root)
        if rel.parts[0] not in cfg['exclude'] and not any(k.startswith('.') for k in rel.parts):
            pages.add(rel.as_posix())
with sync_playwright() as pw:
    for engine,width in [(pw.chromium,1366),(pw.webkit,390)]:
        browser=engine.launch()
        ctx=browser.new_context(viewport={'width':width,'height':860},service_workers='block',reduced_motion='reduce')
        ctx.route('**/*',serve)
        page=ctx.new_page()
        errors=[]
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.on('console', lambda msg: print('Browser console:', msg.type, msg.text, flush=True) if 'land-elevation' in page.url and msg.type=='error' else None)
        page.on('requestfailed', lambda req: print('Elevation request failed:', req.url, req.failure, flush=True) if 'land-elevation' in req.url or 'etopo-2022' in req.url else None)
        page.on('response', lambda res: print('Elevation response:', res.status, res.url, res.headers.get('content-type'), flush=True) if 'land-elevation' in res.url or 'etopo-2022' in res.url else None)
        for p in sorted(pages):
            url=prefix+quote(p.removesuffix('index.html') if Path(p).name=='index.html' else p)
            response=page.goto(url,wait_until='load',timeout=20000)
            assert response and response.ok,(p,response)
            if p=='exhibits.html':controls(page)
            if p=='land-elevation-area.html':elevation_controls(page)
            assert page.title().strip() and page.locator('body').count(),p
            if p=='index.html' or p in cfg['samples']:
                assert page.locator('body').inner_text().strip(),p
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 2'),('overflow',width,p)
            assert not errors,(p,errors)
        print(engine.name,width,len(pages),'OK',flush=True)
        browser.close()
