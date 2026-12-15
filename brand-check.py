from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from datetime import date
import json, re
import xml.etree.ElementTree as ET

P = Path(__file__).parent
BASE = 'https://djnaoyaman.github.io/earthnumber/'
BRAND_MARKS = {'assets/earth-number-logo.svg', 'assets/earth-number-logo-reversed.svg'}

class Page(HTMLParser):
 def __init__(self, text=''):
  super().__init__(); self.tags=[]; self.feed(text)
 def handle_starttag(self, tag, attrs):
  self.tags.append((tag, dict(attrs)))

def local_path(url):
 return urlsplit(url).path.removeprefix('/earthnumber/').removeprefix('./')

def graph(text):
 nodes=[]
 for raw in re.findall(r'<script type="application/ld\+json">(.*?)</script>', text, re.S):
  data=json.loads(raw)
  nodes.extend(data.get('@graph', [data]))
 return nodes

pages=list(P.glob('*.html'))
for p in pages:
 text=p.read_text(); parsed=Page(text)
 # Published templates use different CSS classes; the official artwork and alt
 # are the stable brand contract, including pages with their own stylesheet.
 assert any(tag=='img' and local_path(a.get('src','')) in BRAND_MARKS and a.get('alt')=='Earth Number'
            for tag,a in parsed.tags), p
 if p.name in {'index.html','discoveries.html','exhibits.html','author.html','404.html'}:
  assert any(tag=='link' and a.get('rel')=='stylesheet' and local_path(a.get('href',''))=='brand.css'
             for tag,a in parsed.tags), p
 for tag,a in parsed.tags:
  if tag not in {'img','link'}: continue
  url=a.get('src') or a.get('href','')
  if not url or url.startswith(('http','#','data:')): continue
  asset=local_path(url)
  # Existing sponsor marks are not touched by this change.
  if 'mineralion-logo' in asset or 'themarox-logo' in asset: continue
  assert (P/asset).exists(), (p,asset)
 graph(text)
 if p.name in {'index.html','discoveries.html'}:
  assert sum(tag=='section' and 'exhibit' in a.get('class','').split() for tag,a in parsed.tags)==(31 if p.name=='index.html' else 3)
assert '<text' not in (P/'assets/earth-number-logo.svg').read_text()
manifest=json.loads((P/'site.webmanifest').read_text())
assert manifest['start_url']=='/earthnumber/' and manifest['scope']=='/earthnumber/'
assert len([icon for icon in manifest['icons'] if icon['purpose']=='maskable'])==1
print(f'PASS {len(pages)} page marks, asset paths, JSON-LD, manifest scope and outlined logo')

data=json.loads((P/'catalog-data.js').read_text().partition('=')[2].strip().removesuffix(';'))
catalog=data['exhibits']; count=len(catalog)
assert len({entry['id'] for entry in catalog})==count
assert [entry['number'] for entry in catalog]==list(range(1,count+1))
index=(P/'index.html').read_text(); parsed=Page(index)
meta={a.get('name',a.get('property','')):a.get('content','') for tag,a in parsed.tags if tag=='meta'}
assert f'{count}の展示' in re.search(r'<title>(.*?)</title>',index,re.S)[1]
for key in ['og:title','twitter:title']:
 assert f'{count}の展示' in meta[key], key
for key in ['description','og:description','twitter:description']:
 assert re.search(rf'(?<!\d){count}(?:の)?展示',meta[key]), key

# The homepage introduces the fields; the full 208-item inventory lives in the index.
home_page=next(node for node in graph(index) if node.get('@type')=='CollectionPage' and node.get('url')==BASE)
fields=home_page['mainEntity']
assert fields['numberOfItems']==len(fields['itemListElement'])==len(data['genres'])
assert {entry['item']['url'] for entry in fields['itemListElement']}=={BASE+'genre-'+genre+'.html' for genre in data['genres']}
listing=(P/'exhibits.html').read_text()
collection=next(node for node in graph(listing) if node.get('@type')=='CollectionPage' and node.get('url')==BASE+'exhibits.html')
items=collection['mainEntity']
assert items['numberOfItems']==len(items['itemListElement'])==count
assert [entry['position'] for entry in items['itemListElement']]==list(range(1,count+1))
actual_urls=[entry['item']['url'] for entry in items['itemListElement']]
expected_urls=[urljoin(BASE,entry.get('page',entry['href'].split('#')[0])) for entry in catalog]
assert actual_urls==expected_urls and len(set(actual_urls))==count
for entry,url in zip(catalog,expected_urls):
 original=urlsplit(entry['href'])
 page=Page((P/(original.path or 'index.html')).read_text())
 if original.fragment:
  assert any(a.get('id')==original.fragment for _,a in page.tags), entry['href']
 dedicated=Page((P/local_path(url)).read_text())
 assert any(tag=='link' and a.get('rel')=='canonical' and a.get('href')==url for tag,a in dedicated.tags), url
print(f'PASS catalog labels, field hubs, all {count} unique canonical pages and preserved original targets')

# Last modification tracks the page while the historical brand revision stays put.
page_date=home_page['dateModified']; date.fromisoformat(page_date)
visible=re.search(r'最終更新[^<]*<time datetime="([^"]+)"',index)[1]
assert visible==page_date
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
sitemap={row.find('s:loc',ns).text:row.find('s:lastmod',ns).text for row in ET.parse(P/'sitemap.xml').getroot()}
assert sitemap[BASE]==page_date
assert sitemap[BASE+'exhibits.html']==collection['dateModified']
assert 'ブランド表示改訂：<time datetime="2026-10-31">2026.10.31</time>' in index
assert manifest['description']==meta['description']
print('PASS page/JSON-LD/sitemap dates, preserved brand revision and manifest description')
