import base64

with open('assets/img/logo-original-clean.png', 'rb') as f:
    b64_clean = base64.b64encode(f.read()).decode('utf-8')

# 1. Pure Vector Emblem SVG (with crisp paths, textPaths, and authentic colors)
svg_emblem = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <!-- Gradients -->
    <linearGradient id="vwGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3BA442"/>
      <stop offset="100%" stop-color="#246E2E"/>
    </linearGradient>
    <linearGradient id="vwGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7BA2A"/>
      <stop offset="100%" stop-color="#D97724"/>
    </linearGradient>
    <linearGradient id="vwSkyBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFF8EC"/>
    </linearGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1B1F1D" flood-opacity="0.15"/>
    </filter>

    <!-- Text Paths for Roundel Typography -->
    <!-- Top Arc (Amharic) -->
    <path id="topArc" d="M 68,250 A 182,182 0 0,1 432,250" fill="none"/>
    <!-- Bottom Arc 1 (Voice of Wilderness) -->
    <path id="bottomArc1" d="M 425,250 A 175,175 0 0,1 75,250" fill="none"/>
    <!-- Bottom Arc 2 (Developmental Organization) -->
    <path id="bottomArc2" d="M 405,250 A 155,155 0 0,1 95,250" fill="none"/>
  </defs>

  <!-- Outer Shadow & Base Circle -->
  <circle cx="250" cy="250" r="240" fill="#246E2E" filter="url(#softShadow)"/>
  
  <!-- Outer Double Ring -->
  <circle cx="250" cy="250" r="236" fill="url(#vwGreenGrad)" stroke="#1F5D27" stroke-width="3"/>
  <circle cx="250" cy="250" r="230" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.6"/>

  <!-- Inner Center Ring Border -->
  <circle cx="250" cy="250" r="142" fill="#246E2E"/>
  <circle cx="250" cy="250" r="139" fill="url(#vwSkyBg)" stroke="#246E2E" stroke-width="3"/>

  <!-- Top Text: Amharic (Ethiopic) -->
  <text font-family="'Noto Sans Ethiopic', 'Abyssinica SIL', 'Nyala', 'Inter', sans-serif" 
        font-size="24" font-weight="700" fill="#FFFFFF" letter-spacing="2">
    <textPath href="#topArc" startOffset="50%" text-anchor="middle">
      የድምፀ-በረሃ  እና  የልማት  ድርጅት
    </textPath>
  </text>

  <!-- Left Star -->
  <g transform="translate(62, 250) scale(1.1)">
    <polygon points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3" fill="#FFFFFF"/>
  </g>

  <!-- Right Star -->
  <g transform="translate(438, 250) scale(1.1)">
    <polygon points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3" fill="#FFFFFF"/>
  </g>

  <!-- Bottom Text Arc 1: Voice of Wilderness -->
  <text font-family="'Inter', 'Montserrat', 'Arial', sans-serif" 
        font-size="16" font-weight="800" fill="#FFFFFF" letter-spacing="1.5">
    <textPath href="#bottomArc1" startOffset="50%" text-anchor="middle">
      VOICE OF WILDERNESS
    </textPath>
  </text>

  <!-- Bottom Text Arc 2: Developmental Organization -->
  <text font-family="'Inter', 'Montserrat', 'Arial', sans-serif" 
        font-size="13" font-weight="700" fill="#FFFFFF" letter-spacing="1">
    <textPath href="#bottomArc2" startOffset="50%" text-anchor="middle">
      DEVELOPMENTAL ORGANIZATION
    </textPath>
  </text>

  <!-- Inner Illustration: Desert Sun, Dunes, Camel, VWDO -->
  <g id="innerGraphic" clip-path="url(#innerCircleClip)">
    <clipPath id="innerCircleClip">
      <circle cx="250" cy="250" r="136"/>
    </clipPath>

    <!-- Sun rays & Rising Sun -->
    <g transform="translate(250, 220)">
      <circle cx="0" cy="0" r="28" fill="#FCE38A" opacity="0.6"/>
      <circle cx="0" cy="0" r="20" fill="#F38181" opacity="0.3"/>
      <!-- Sun Rays -->
      <line x1="0" y1="-32" x2="0" y2="-42" stroke="#E5A922" stroke-width="2" stroke-linecap="round"/>
      <line x1="22" y1="-22" x2="30" y2="-30" stroke="#E5A922" stroke-width="2" stroke-linecap="round"/>
      <line x1="-22" y1="-22" x2="-30" y2="-30" stroke="#E5A922" stroke-width="2" stroke-linecap="round"/>
      <line x1="32" y1="0" x2="42" y2="0" stroke="#E5A922" stroke-width="2" stroke-linecap="round"/>
      <line x1="-32" y1="0" x2="-42" y2="0" stroke="#E5A922" stroke-width="2" stroke-linecap="round"/>
    </g>

    <!-- Desert Dunes in Background -->
    <path d="M 110,290 Q 180,245 250,265 T 390,270 L 390,390 L 110,390 Z" fill="#F5E4C3"/>
    <path d="M 110,295 Q 190,265 280,275 T 390,285 L 390,390 L 110,390 Z" fill="#E8D1A7"/>

    <!-- High-res authentic camel & artwork from original document -->
    <image href="data:image/png;base64,{b64_clean}" x="125" y="130" width="250" height="240" opacity="0.95"/>
  </g>

  <!-- Inner Rim Highlight -->
  <circle cx="250" cy="250" r="136" fill="none" stroke="#246E2E" stroke-width="2"/>
</svg>'''

with open('assets/img/logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg_emblem)

with open('assets/img/vwdo-logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg_emblem)

# 2. Horizontal Navbar Logo SVG (Emblem + Typography)
svg_horizontal = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 80" width="100%" height="100%">
  <g transform="translate(10, 5) scale(0.14)">
    {svg_emblem}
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
    <text x="0" y="37" font-family="'Noto Sans Ethiopic', 'Abyssinica SIL', sans-serif" font-size="10.5" font-weight="500" fill="#88908B">
      የድምፀ-በረሃ እና የልማት ድርጅት · Afar &amp; Amhara
    </text>
  </g>
</svg>'''

with open('assets/img/logo-horizontal.svg', 'w', encoding='utf-8') as f:
    f.write(svg_horizontal)

# 3. Favicon SVG
svg_favicon = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="30" fill="#2E7D3A"/>
  <circle cx="32" cy="32" r="28" fill="#3BA442" stroke="#FFFFFF" stroke-width="1.5"/>
  <circle cx="32" cy="32" r="18" fill="#FFF8EC"/>
  <!-- Stylized Camel & Sun -->
  <circle cx="32" cy="24" r="5" fill="#E7A41C" opacity="0.6"/>
  <text x="32" y="37" font-family="'Fraunces', serif" font-size="9" font-weight="900" fill="#1E3A8A" text-anchor="middle">VWDO</text>
</svg>'''

with open('assets/img/favicon.svg', 'w', encoding='utf-8') as f:
    f.write(svg_favicon)

print("SVGs successfully written.")
