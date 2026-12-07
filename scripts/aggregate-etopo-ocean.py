"""60 arc-second Ice Surface values under the Natural Earth ocean mask.
Depth-only, not a shelf classifier or an assessment under floating ice."""
import sys,json,hashlib
from pathlib import Path
import numpy as np
from osgeo import gdal
gdal.UseExceptions()
file,mask=map(Path,sys.argv[1:])
with file.open('rb') as f: sha=hashlib.file_digest(f,'sha256').hexdigest()
assert sha=='9d27d4b8ea8e76977e2988bca667d7c8fa68b927355feffcddd6b4875a7fd08e'
d=gdal.Open(str(file)); m=gdal.Open(str(mask))
assert d.GetGeoTransform()==m.GetGeoTransform()
assert (d.RasterXSize,d.RasterYSize)==(m.RasterXSize,m.RasterYSize)==(21600,10800)
r=6378.137;e2=.0066943799901413165
y=np.deg2rad(90-(np.arange(10800)+.5)/60)
w=(np.pi/10800)**2*r*r*(1-e2)*np.cos(y)/(1-e2*np.sin(y)**2)**2
edges=[0,100,200,500,1000,2000,3000,4000,6000,10000]
area=np.zeros(len(edges)+1); count=np.zeros(len(edges)+1,dtype=np.int64)
nodata=d.GetRasterBand(1).GetNoDataValue()
for i in range(0,10800,60):
 a=-d.ReadAsArray(0,i,21600,60); mask=m.ReadAsArray(0,i,21600,60)
 for row,ll,weight in zip(a,mask,w[i:i+60]):
  use=row[ll==1]; assert np.isfinite(use).all() and (nodata is None or not np.any(use==-nodata))
  ix=np.searchsorted(edges,use,side='right')
  n=np.bincount(ix,minlength=len(area));count+=n;area+=weight*n
assert int(count.sum())==156133852 and abs(area.sum()-363223823.8914612)<.01
out={'dataset':'NOAA ETOPO 2022 v1 60 arc-second Ice Surface','sourceBytes':file.stat().st_size,'sourceSHA256':sha,'oceanMask':'Natural Earth Ocean 1:10m 5.1.1, cell centers','maskedAreaKm2':float(area.sum()),'maskedCells':int(count.sum()),'excludedPositiveHeightKm2':float(area[0]),'excludedPositiveHeightCells':int(count[0]),'eligibleAreaKm2':float(area[1:].sum()),'eligibleCells':int(count[1:].sum()),
'thresholds':[{'belowM':cut,'km2':float(area[1:i+1].sum())} for i,cut in enumerate(edges) if cut>0],
'shelfStudy':{'source':'Harris et al. (2014), Marine Geology 352:4–24, Table 5','doi':'10.1016/j.margeo.2014.01.011','mappedOceanKm2':361883510,'classes':[{'class':'shelf','km2':32242540},{'class':'slope','km2':19606260},{'class':'abyss','km2':306595900},{'class':'hadal','km2':3437930}]}}
assert all(x['km2']<=y['km2'] for x,y in zip(out['thresholds'],out['thresholds'][1:]))
Path('data/etopo-2022-ocean-depth.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print('eligible',out['eligibleAreaKm2'],'excluded',out['excludedPositiveHeightKm2'],'200m',out['thresholds'][1])
