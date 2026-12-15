from pathlib import Path
import json,re
from datetime import date
import xml.etree.ElementTree as ET
root=Path(__file__).parent
page=root/'author.html'
s=page.read_text()
assert 'https://djnaoyaman.github.io/profile.html' in s
assert 'マーケティングとブランディングを本業' not in s
assert '鎌・くらんぽのクランポック' not in s
nodes=[]
for raw in re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>',s):
 data=json.loads(raw); nodes.extend(data.get('@graph',[data]))
url='https://djnaoyaman.github.io/earthnumber/author.html'
profile=next(node for node in nodes if node.get('@type')=='ProfilePage' and node.get('url')==url)
date.fromisoformat(profile['dateModified'])
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
rows=ET.parse(root/'sitemap.xml').getroot()
row=next(row for row in rows if row.find('s:loc',ns).text==url)
assert row.find('s:lastmod',ns).text==profile['dateModified']
revisions=re.findall(r'<span\b[^>]*class="[^"]*\bbrand-updated\b[^"]*"[^>]*>(.*?)</span>',s,re.S)
assert any('ブランド表示' in revision and re.search(r'<time\b[^>]*datetime="2026-10-31"[^>]*>\s*2026\.10\.31\s*</time>',revision) for revision in revisions)
print('Profile text, parent link, JSON-LD/sitemap date and historical brand revision checks passed')
