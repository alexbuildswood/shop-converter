from PIL import Image, ImageDraw

BG   = (250, 249, 247)
INK  = (28, 26, 23)
EMB  = (179, 73, 44)

def icon(size, pad_ratio=0.0, bg=BG):
    S = 1024
    img = Image.new("RGB", (S, S), bg)
    d = ImageDraw.Draw(img)

    # ruler baseline
    base_y = 660
    x0, x1 = 150, 874
    d.rectangle([x0, base_y, x1, base_y + 16], fill=INK)

    # ticks of descending length, tape-measure style
    heights = [300, 120, 190, 120, 250, 120, 190, 120, 300]
    n = len(heights)
    step = (x1 - x0) / (n - 1)
    for i, h in enumerate(heights):
        x = x0 + i * step
        w = 18 if h >= 250 else 13
        color = EMB if i == 4 else INK
        d.rectangle([x - w / 2, base_y - h, x + w / 2, base_y], fill=color)

    # ember accent bar under the center tick
    d.rectangle([x0 + 4 * step - 60, base_y + 60, x0 + 4 * step + 60, base_y + 84], fill=EMB)

    return img.resize((size, size), Image.LANCZOS)

for s in (180, 192, 512):
    icon(s).save(f"icon-{s}.png")

# maskable: same art, safe-zone padded
m = Image.new("RGB", (1024, 1024), BG)
art = icon(720)
m.paste(art, (152, 152))
m.resize((512, 512), Image.LANCZOS).save("icon-maskable-512.png")
print("done")
