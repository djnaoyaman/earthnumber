"""Independent offline QR decoding. Dev-only: Pillow, zxing-cpp, and SVG converted to PNG."""
from pathlib import Path
import sys
from PIL import Image
import zxingcpp

base = 'https://djnaoyaman.github.io/earthnumber/'
expected = {'rain':'discoveries.html#rain-volume',
            'water':'index.html#water',
            'moon':'discoveries.html#moon-recession'}
for name, anchor in expected.items():
    file = Path(sys.argv[1]) / (name + '.png')
    decoded = zxingcpp.read_barcode(Image.open(file))
    assert decoded and decoded.text == base + anchor, decoded
    print('PASS decoded QR:', decoded.text)
