import base64
import os
from PIL import Image, ImageDraw
import numpy as np

os.makedirs('assets/img', exist_ok=True)

# 1. Load uploaded reference
im = Image.open('assets/source/uploaded_reference_logo.jpg').convert('RGBA')
w, h = im.size

# Detect non-white bounds of the green circle
arr = np.array(im)
non_white = np.any(arr[:, :, :3] < 240, axis=2)
y_indices, x_indices = np.where(non_white)
top, bottom = y_indices.min(), y_indices.max()
left, right = x_indices.min(), x_indices.max()

cx = (left + right) / 2.0
cy = (top + bottom) / 2.0
r = (max(right - left, bottom - top) + 2) / 2.0
print(f"Detected circle: center=({cx}, {cy}), radius={r}")

# Crop to square with transparent background
size = int(r * 2 + 10)
square_im = Image.new('RGBA', (size, size), (255, 255, 255, 0))

shift_x = int(size / 2 - cx)
shift_y = int(size / 2 - cy)

# Anti-aliased circle mask
scale = 4
mask = Image.new('L', (size * scale, size * scale), 0)
draw = ImageDraw.Draw(mask)
mask_center = (size * scale / 2.0, size * scale / 2.0)
draw.ellipse([mask_center[0] - r * scale, mask_center[1] - r * scale,
              mask_center[0] + r * scale, mask_center[1] + r * scale], fill=255)
mask = mask.resize((size, size), Image.Resampling.LANCZOS)

shifted_im = Image.new('RGBA', (size, size), (255, 255, 255, 0))
shifted_im.paste(im, (shift_x, shift_y))
shifted_im.putalpha(mask)

# Save high-res PNGs
shifted_im.save('assets/img/logo.png', 'PNG')
shifted_im.save('assets/img/logo-original-clean.png', 'PNG')

for s in [512, 192, 64, 32]:
    resized = shifted_im.resize((s, s), Image.Resampling.LANCZOS)
    resized.save(f'assets/img/logo-{s}.png', 'PNG')
    if s == 32:
        resized.save('assets/img/favicon.png', 'PNG')

with open('assets/img/logo-original-clean.png', 'rb') as f:
    b64_clean = base64.b64encode(f.read()).decode('utf-8')

# 2. Vector SVG matching second reference
svg_logo = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <!-- Text Paths for Ethiopic and English Arcs -->
    <!-- Top Arc 1 (Outer Ethiopic: ቮይስ ኦፍ ዋይልደርነስ) -->
    <path id="topOuterArc" d="M 52,250 A 198,198 0 0,1 448,250" fill="none"/>
    <!-- Top Arc 2 (Inner Ethiopic: ዲቨሎፕመንታል ኦርጋናይዜሽን) -->
    <path id="topInnerArc" d="M 80,250 A 170,170 0 0,1 420,250" fill="none"/>
    <!-- Bottom Arc 1 (Inner English: Voice of Wilderness) -->
    <path id="botInnerArc" d="M 405,250 A 155,155 0 0,1 95,250" fill="none"/>
    <!-- Bottom Arc 2 (Outer English: Developmental Organization) -->
    <path id="botOuterArc" d="M 432,250 A 182,182 0 0,1 68,250" fill="none"/>
    
    <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1B1F1D" flood-opacity="0.12"/>
    </filter>
  </defs>

  <!-- Outer Circle Border -->
  <circle cx="250" cy="250" r="240" fill="#29A84A" stroke="#145924" stroke-width="2.5" filter="url(#logoShadow)"/>

  <!-- Inner Center Circle -->
  <circle cx="250" cy="250" r="142" fill="#FFFFFF" stroke="#145924" stroke-width="2.5"/>

  <!-- Top Ethiopic Outer: ቮይስ ኦፍ ዋይልደርነስ -->
  <text font-family="'Noto Sans Ethiopic', 'Abyssinica SIL', 'Nyala', sans-serif" 
        font-size="23" font-weight="700" fill="#0A2412" letter-spacing="1">
    <textPath href="#topOuterArc" startOffset="50%" text-anchor="middle">
      ቮይስ  ኦፍ  ዋይልደርነስ
    </textPath>
  </text>

  <!-- Top Ethiopic Inner: ዲቨሎፕመንታል ኦርጋናይዜሽን -->
  <text font-family="'Noto Sans Ethiopic', 'Abyssinica SIL', 'Nyala', sans-serif" 
        font-size="20" font-weight="700" fill="#0A2412" letter-spacing="0.5">
    <textPath href="#topInnerArc" startOffset="50%" text-anchor="middle">
      ዲቨሎፕመንታል  ኦርጋናይዜሽን
    </textPath>
  </text>

  <!-- Left Star -->
  <g transform="translate(64, 250) scale(1.35)">
    <polygon points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3" fill="#FFFFFF" stroke="#145924" stroke-width="0.8"/>
  </g>

  <!-- Right Star -->
  <g transform="translate(436, 250) scale(1.35)">
    <polygon points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3" fill="#FFFFFF" stroke="#145924" stroke-width="0.8"/>
  </g>

  <!-- Bottom Inner: Voice of Wilderness -->
  <text font-family="'Inter', 'Montserrat', 'Arial', sans-serif" 
        font-size="18.5" font-weight="800" fill="#0A2412" letter-spacing="1">
    <textPath href="#botInnerArc" startOffset="50%" text-anchor="middle">
      Voice of Wilderness
    </textPath>
  </text>

  <!-- Bottom Outer: Developmental Organization -->
  <text font-family="'Inter', 'Montserrat', 'Arial', sans-serif" 
        font-size="16" font-weight="800" fill="#0A2412" letter-spacing="1.2">
    <textPath href="#botOuterArc" startOffset="50%" text-anchor="middle">
      Developmental Organization
    </textPath>
  </text>

  <!-- Embedded Authentic Center Artwork (Camel + Nomad + Blue Line + VWDO) -->
  <g clip-path="url(#centerClip)">
    <clipPath id="centerClip">
      <circle cx="250" cy="250" r="140"/>
    </clipPath>
    <image href="data:image/png;base64,{b64_clean}" x="0" y="0" width="500" height="500"/>
  </g>
</svg>'''

with open('assets/img/logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg_logo)

# Horizontal navbar SVG
svg_horizontal = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 80" width="100%" height="100%">
  <g transform="translate(6, 4) scale(0.144)">
    {svg_logo}
  </g>
  <g transform="translate(90, 26)">
    <text font-family="'Fraunces', Georgia, serif" font-size="22" font-weight="800" fill="#1B1F1D" letter-spacing="-0.02em">
      VWDO
    </text>
    <text x="76" y="-2" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#2E7D3A" letter-spacing="0.1em">
      ETHIOPIA · REG. #2177
    </text>
    <text x="0" y="20" font-family="'Inter', sans-serif" font-size="11.5" font-weight="600" fill="#2E7D3A" letter-spacing="0.01em">
      Voice of Wilderness
    </text>
    <text x="122" y="20" font-family="'Inter', sans-serif" font-size="11.5" font-weight="400" fill="#5A6660">
      Developmental Organization
    </text>
    <text x="0" y="37" font-family="'Noto Sans Ethiopic', 'Abyssinica SIL', sans-serif" font-size="10" font-weight="600" fill="#717D76">
      ቮይስ ኦፍ ዋይልደርነስ ዲቨሎፕመንታል ኦርጋናይዜሽን
    </text>
  </g>
</svg>'''

with open('assets/img/logo-horizontal.svg', 'w', encoding='utf-8') as f:
    f.write(svg_horizontal)

print("Generated new logo.svg, logo.png, logo-horizontal.svg from uploaded reference!")
