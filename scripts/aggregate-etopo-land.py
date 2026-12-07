"""Build Earth Number 105's weighted bins and overview map.
Run with system Python (GDAL, numpy, Pillow) from the repository root, passing
the NOAA 60 arc-second ETOPO v1 ice surface grid and a center-cell Natural Earth
1:10m land minus lakes byte mask on the same 21600 by 10800 grid.
See docs/land-elevation-method.md for commands and source hashes."""
from pathlib import Path
import base64, itertools, json, sys
import numpy as np
from osgeo import gdal
from PIL import Image, ImageDraw, ImageFont
gdal.UseExceptions()
e,m=map(gdal.Open,sys.argv[1:])
w,h=21600,10800
assert (e.RasterXSize,e.RasterYSize)==(m.RasterXSize,m.RasterYSize)==(w,h)
assert e.GetGeoTransform()==m.GetGeoTransform()
a=6378.137; e2=.0066943799901413165
latitude=np.deg2rad(90-(np.arange(h)+.5)/60)
weight=(np.pi/10800)**2*a*a*(1-e2)*np.cos(latitude)/(1-e2*np.sin(latitude)**2)**2
freq=np.zeros(39); count=0; vmin=1e4; vmax=-1e4
p=np.zeros((360,720),dtype=np.uint8)
for y in range(0,h,60):
 z=e.ReadAsArray(0,y,w,60); b=m.ReadAsArray(0,y,w,60)
 for k,(vr,mask,area) in enumerate(zip(z,b,weight[y:y+60])):
  v=vr[mask==1]; assert np.isfinite(v).all(); count+=len(v)
  if len(v): vmin=min(vmin,float(v.min())); vmax=max(vmax,float(v.max()))
  ix=np.clip(np.floor(v/250).astype(int)+1,0,38)
  freq+=np.bincount(ix,minlength=len(freq))*area
  if k%30==15:
   sub=vr[15::30]; bins=np.clip(np.floor(sub/250).astype(int)+2,1,39)
   p[(y+k)//30]=np.where(mask[15::30]==1,bins,0)
assert count==76577329 and abs(freq.sum()-145575467.84960988)<.001 and vmax<9500
def at(lon,lat):
 x=int((lon+180)*60); y=int((90-lat)*60)
 return [int(m.ReadAsArray(x,y,1,1)[0,0]),float(e.ReadAsArray(x,y,1,1)[0,0])]
print({n:at(*c) for n,c in [('ocean',(-140,0)),('lake',(-87.3,44.5)),('low land',(-116.83,36.24)),('plateau',(91.1,29.65)),('Antarctica',(0,-86))]})
assert at(-140,0)[0]==0 and at(-87.3,44.5)[0]==0 and at(-116.83,36.24)[0]==1 and at(-116.83,36.24)[1]<0 and at(91.1,29.65)[1]>3000 and at(0,-86)[0]==1
th=[None,0,250,500,750,1000,1500,2000,3000,4000,5000,6000,7000,8000]
d={'landCells':count,'globalLandKm2':float(freq.sum()),'rawGridRangeM':[vmin,vmax],
   'bins':[{'lowerM':None if i==0 else 250*(i-1),'upperM':250*i,'km2':float(x)} for i,x in enumerate(freq)],
   'thresholds':[{'lowerM':t,'km2':float(freq[(0 if t is None else 1+t//250):].sum())} for t in th],
   'map':{'width':720,'height':360,'ocean':0,'below0':1,'nextCodeByM':250}}
Path('data/etopo-2022-land-elevation.json').write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
out=bytearray()
for val,g in itertools.groupby(p.ravel()):
 n=sum(1 for _ in g)
 while n:
  size=min(n,255);out.extend((size,val));n-=size
Path('assets/land-elevation-map-rle.bin').write_bytes(out)
base=np.zeros((360,720,3),dtype=np.uint8)
base[:]=(233,246,251);base[p>0]=(143,160,183);base[p>=6]=(0,51,173)
img=Image.fromarray(base); img.save('assets/land-elevation-105-map.png',optimize=True)
share=Image.new('RGB',(1200,630),(248,251,254));dr=ImageDraw.Draw(share)
font='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
dr.text((63,29),'EARTH NUMBER  /  105',font=ImageFont.truetype(font,28),fill='#0033ad')
dr.text((63,80),'標高1,000 m以上の陸は、どこにある？',font=ImageFont.truetype(font,43),fill='#102957')
share.paste(img.resize((780,390),Image.Resampling.NEAREST),(354,156))
xc=d['thresholds'][5]['km2']/d['globalLandKm2']*100
dr.text((63,230),f'{xc:.1f}%',font=ImageFont.truetype(font,63),fill='#0033ad')
dr.text((66,322),'陸地面積に占める割合',font=ImageFont.truetype(font,20),fill='#102957')
dr.text((66,556),'NOAA ETOPO 2022 × Natural Earth',font=ImageFont.truetype(font,22),fill='#102957')
share.save('assets/land-elevation-105-share.png',optimize=True)
print('map',len(out),'bytes; range',vmin,vmax)
