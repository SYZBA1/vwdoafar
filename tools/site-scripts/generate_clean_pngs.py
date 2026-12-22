import os
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

os.makedirs('assets/img', exist_ok=True)

# Load extracted image
im = Image.open('assets/source/image1.jpeg').convert('RGBA')
w, h = im.size

# Let's find precise circle center and radius
arr = np.array(im)
non_white = np.any(arr[:, :, :3] < 240, axis=2)
y_indices, x_indices = np.where(non_white)
top, bottom = y_indices.min(), y_indices.max()
left, right = x_indices.min(), x_indices.max()

cx = (left + right) / 2.0
cy = (top + bottom) / 2.0
r = (max(right - left, bottom - top) + 2) / 2.0

print(f"Center: ({cx}, {cy}), Radius: {r}")

# Crop to a square centered on the logo
size = int(r * 2 + 10)
square_im = Image.new('RGBA', (size, size), (255, 255, 255, 0))

# paste im shifted so (cx, cy) is at (size/2, size/2)
shift_x = int(size / 2 - cx)
shift_y = int(size / 2 - cy)

# Create an anti-aliased circular alpha mask
scale = 4
mask_size = (size * scale, size * scale)
mask = Image.new('L', mask_size, 0)
draw = ImageDraw.Draw(mask)
mask_center = (size * scale / 2.0, size * scale / 2.0)
mask_r = r * scale
draw.ellipse([mask_center[0] - mask_r, mask_center[1] - mask_r,
              mask_center[0] + mask_r, mask_center[1] + mask_r], fill=255)
mask = mask.resize((size, size), Image.Resampling.LANCZOS)

# Composite
shifted_im = Image.new('RGBA', (size, size), (255, 255, 255, 0))
shifted_im.paste(im, (shift_x, shift_y))
shifted_im.putalpha(mask)

# Save clean extracted original
shifted_im.save('assets/img/logo-original-clean.png', 'PNG')
print("Saved assets/img/logo-original-clean.png")

# Also resize to standard 512, 192, 64
for s in [512, 192, 64, 32]:
    resized = shifted_im.resize((s, s), Image.Resampling.LANCZOS)
    resized.save(f'assets/img/logo-{s}.png', 'PNG')
    if s == 512:
        resized.save('assets/img/logo.png', 'PNG')
    if s == 32:
        resized.save('assets/img/favicon.png', 'PNG')

print("All PNG logo variants created.")
