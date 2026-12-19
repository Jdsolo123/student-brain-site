# Contact sheet of the 11 room stills in flight order.
# usage: python lab/contact.py  -> lab/stills-contact.jpg
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

B = Path(__file__).resolve().parent.parent
S = B / "assets" / "src"
ORDER = [
    ("S0-dorm-2am-A.jpg", "S0  2:00 AM dorm"),
    ("S1-dorm-730-A.jpg", "S1  7:30 AM dorm"),
    ("S2a-lecture-people-A.jpg", "S2a 9:00 lecture"),
    ("S2b-lecture-right-A.jpg", "S2b lecture, turn right"),
    ("S3-coffee-A.jpg", "S3  11:00 coffee shop"),
    ("S4-library-A.jpg", "S4  1:00 PM library"),
    ("S5-careerfair-A.jpg", "S5  3:00 PM career fair"),
    ("S6-gym-A.jpg", "S6  5:00 PM weight gym"),
    ("S7-bar-A.jpg", "S7  7:30 PM college bar"),
    ("S8-rooftop-A.jpg", "S8  rooftop dusk"),
    ("S8n-rooftop-night-A.jpg", "S8n rooftop night"),
]
TW, TH, PAD, LAB, COLS = 640, 360, 16, 34, 3
rows = (len(ORDER) + COLS - 1) // COLS
sheet = Image.new("RGB", (COLS * TW + (COLS + 1) * PAD, rows * (TH + LAB) + (rows + 1) * PAD), (24, 20, 16))
d = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 22)
except OSError:
    font = ImageFont.load_default()
for i, (f, label) in enumerate(ORDER):
    x = PAD + (i % COLS) * (TW + PAD)
    y = PAD + (i // COLS) * (TH + LAB + PAD)
    p = S / f
    if p.exists():
        im = Image.open(p).convert("RGB")
        im = im.resize((TW, round(TW * im.height / im.width)))
        sheet.paste(im.crop((0, 0, TW, min(TH, im.height))), (x, y))
    else:
        d.rectangle([x, y, x + TW, y + TH], outline=(120, 100, 80), width=2)
        d.text((x + 20, y + TH // 2), "missing", fill=(160, 140, 120), font=font)
    d.text((x + 2, y + TH + 4), label, fill=(240, 230, 214), font=font)
out = B / "lab" / "stills-contact.jpg"
sheet.save(out, quality=88)
print(out)
