# Earth Number 105 の集計
- ETOPO 2022 v1 60秒角（Ice Surface）、EGM2008。公式配布先 https://www.ncei.noaa.gov/products/etopo-global-relief-model 。使用ファイル ETOPO_2022_v1_60s_N90W180_surface.tif、SHA256 `9d27d4b8ea8e76977e2988bca667d7c8fa68b927355feffcddd6b4875a7fd08e`。
- Natural Earth 1:10m Land 5.1.1 / Lakes 5.0.0。https://www.naturalearthdata.com/about/terms-of-use/ のパブリックドメイン資料。land.zip SHA256 `e547d749445eaa0964aba76738090ec88f5e63c4585122170f98c67a7ea922dc`、lakes.zip SHA256 `0803a06f9c3cb4671d89b68c48b142aad9366ba40f665245e12a913fbc61722a`。
- Landの中心点選択から、Lakesの同じ中心点選択を引く。南極はNatural EarthのLand境界をそのまま用い、接地線の別マスクは用いない。海面より低くてもLand内かつLakes外なら陸。
- マスク作成: `gdal_rasterize -ot Byte -init 0 -burn 1 -te -180 -90 180 90 -ts 21600 10800 -co COMPRESS=DEFLATE path/to/ne_10m_land.shp mask.tif`。続いて `gdal_rasterize -burn 0 path/to/ne_10m_lakes.shp mask.tif`。
- リポジトリ直下で `/usr/bin/python3 scripts/aggregate-etopo-land.py path/to/ETOPO_2022_v1_60s_N90W180_surface.tif path/to/mask.tif`。全解像度の面積と、30セルおきの代表点だけを描く地図を独立に出力。地図は正距円筒図法で、色のピクセル数は面積に比例しない。
- 面積はWGS84楕円体に投影したセル中心の近似面積。250 mごと（左端含む、右端含まず）を集計し、指定した高さ以上を合算。斜面に沿った表面積ではありません。見た目用の地図と数値は同じ閾値ですが、海岸や小島の見え方は間引きで変わります。
- 海岸・小島ではポリゴンとDEMの分解能が異なり、陸マスク内にも海底値が混ざる。標高−500 m未満は2453セル、すべてを除外する感度確認でも分母変化は0.006%未満（全セルを赤道付近の最大面積と置く上限）。海面下の実際の陸地を除かないため符号で一律に削らない。最低値・最高値は地点の記録ではない。
