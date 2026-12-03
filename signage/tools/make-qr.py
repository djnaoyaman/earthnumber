"""Generate the three static QR assets. Dev-only dependency: qrcode==8.2."""
from pathlib import Path
import qrcode
from qrcode.image.svg import SvgPathFillImage

root = Path(__file__).resolve().parent.parent
base = 'https://djnaoyaman.github.io/earthnumber/'
links = {
    'rain': 'discoveries.html#rain-volume',
    'water': 'index.html#water',
    'moon': 'discoveries.html#moon-recession',
}

for key, anchor in links.items():
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4)
    qr.add_data(base + anchor, optimize=0)
    qr.make(fit=True)
    qr.make_image(image_factory=SvgPathFillImage).save(root / 'qr' / f'{key}.svg')
