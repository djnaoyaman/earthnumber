"""Aggregate NOAA ETOPO 2022 v1 60-arc-second Ice Surface GeoTIFF by 1 km bins.
Usage: python3 scripts/aggregate-etopo-2022.py ETOPO_2022_v1_60s_N90W180_surface.tif
Requires GDAL Python bindings and NumPy. Prints compact JSON to stdout.
"""
import hashlib
import json
import os
import sys

import numpy as np
from osgeo import gdal

PATH = sys.argv[1]
SOURCE = "https://www.ngdc.noaa.gov/mgg/global/relief/ETOPO2022/data/60s/60s_surface_elev_gtif/ETOPO_2022_v1_60s_N90W180_surface.tif"
grid = gdal.Open(PATH)
nx, ny = grid.RasterXSize, grid.RasterYSize
assert (nx, ny) == (21600, 10800)
assert np.allclose(grid.GetGeoTransform(), (-180, 1/60, 0, 90, 0, -1/60))
band = grid.GetRasterBand(1)
latitude = np.deg2rad(90 - (np.arange(ny) + .5) / 60)
a = 6378.137
ecc2 = 6.6943799901413165e-3
step = np.deg2rad(1 / 60)
weights = a**2 * (1 - ecc2) * np.cos(latitude) / (1 - ecc2 * np.sin(latitude)**2)**2 * step**2
boundaries = np.arange(-11000, 9001, 1000)
areas = np.zeros(len(boundaries) - 1)
counts = np.zeros(len(areas), dtype=np.int64)
smallest, largest = float("inf"), -float("inf")
for start in range(0, ny, 60):
    rows = min(60, ny - start)
    values = band.ReadAsArray(0, start, nx, rows)
    assert values.shape == (rows, nx) and np.isfinite(values).all()
    if band.GetNoDataValue() is not None:
        assert not (values == band.GetNoDataValue()).any()
    smallest = min(smallest, float(values.min()))
    largest = max(largest, float(values.max()))
    for row, weight in zip(values, weights[start:start+rows]):
        i = np.floor(row / 1000).astype(np.int32) + 11
        assert i.min() >= 0 and i.max() < len(areas)
        n = np.bincount(i, minlength=len(areas))
        counts += n
        areas += n * weight
total = float(areas.sum())
assert counts.sum() == nx * ny and abs(total - 510065621.724) < 10
with open(PATH, "rb") as fp:
    sha = hashlib.file_digest(fp, "sha256").hexdigest()
result = {
    "dataset": "NOAA ETOPO 2022 v1, 60 arc-second, Ice Surface (EGM2008)",
    "source": SOURCE, "doi": "10.25921/fd45-gt74", "bytes": os.stat(PATH).st_size,
    "sha256": sha, "columns": nx, "rows": ny, "cells": nx * ny,
    "datum": "EGM2008", "areaMethod": "WGS84 ellipsoid cell-center area quadrature",
    "minM": smallest, "maxM": largest, "totalKm2": round(total, 6),
    "bins": [{"lowM":int(lo), "highM":int(hi), "count":int(n),
              "areaKm2":round(float(k), 6), "sharePct":round(float(k * 100 / total), 9)}
             for lo, hi, n, k in zip(boundaries[:-1], boundaries[1:], counts, areas)]
}
print(json.dumps(result, ensure_ascii=False, separators=(",", ":")))
