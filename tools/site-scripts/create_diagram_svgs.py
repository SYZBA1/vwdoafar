import os

svg_dir = 'assets/svg'
os.makedirs(svg_dir, exist_ok=True)

# 1. Cloud Divider SVG
cloud_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
  <path fill="currentColor" d="M0,48 C150,90 280,30 440,65 C600,100 720,40 880,70 C1040,100 1200,50 1440,80 L1440,120 L0,120 Z"/>
</svg>'''

# 2. Sand Dune Divider SVG
dune_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" preserveAspectRatio="none">
  <path fill="currentColor" d="M0,60 C240,15 480,95 720,45 C960,-5 1200,85 1440,30 L1440,100 L0,100 Z"/>
</svg>'''

# 3. Wave Divider SVG
wave_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 80" preserveAspectRatio="none">
  <path fill="currentColor" d="M0,32 C360,75 720,0 1080,45 C1260,65 1380,55 1440,48 L1440,80 L0,80 Z"/>
</svg>'''

# 4. Venn Approach Diagram SVG
venn_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 480" width="100%" height="100%">
  <defs>
    <filter id="vennShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#1B1F1D" flood-opacity="0.08"/>
    </filter>
  </defs>
  
  <!-- Circle 1: Community (Green) -->
  <g filter="url(#vennShadow)">
    <circle cx="210" cy="180" r="140" fill="#2E7D3A" fill-opacity="0.22" stroke="#2E7D3A" stroke-width="3"/>
    <text x="145" y="150" font-family="'Fraunces', serif" font-size="20" font-weight="700" fill="#1B1F1D">Community</text>
    <text x="130" y="175" font-family="'Inter', sans-serif" font-size="12" font-weight="500" fill="#2E7D3A">Ownership &amp; Needs</text>
  </g>

  <!-- Circle 2: Education & Empowerment (Gold) -->
  <g filter="url(#vennShadow)">
    <circle cx="330" cy="180" r="140" fill="#E7A41C" fill-opacity="0.22" stroke="#E7A41C" stroke-width="3"/>
    <text x="345" y="150" font-family="'Fraunces', serif" font-size="20" font-weight="700" fill="#1B1F1D">Education</text>
    <text x="340" y="175" font-family="'Inter', sans-serif" font-size="12" font-weight="500" fill="#B5412B">Knowledge &amp; Growth</text>
  </g>

  <!-- Circle 3: Strategic Partnerships (Terracotta) -->
  <g filter="url(#vennShadow)">
    <circle cx="270" cy="285" r="140" fill="#B5412B" fill-opacity="0.18" stroke="#B5412B" stroke-width="3"/>
    <text x="270" y="380" font-family="'Fraunces', serif" font-size="20" font-weight="700" fill="#1B1F1D" text-anchor="middle">Partnerships</text>
    <text x="270" y="405" font-family="'Inter', sans-serif" font-size="12" font-weight="500" fill="#1B1F1D" text-anchor="middle">Government, NGOs &amp; Donors</text>
  </g>

  <!-- Central Overlap: VWDO Sustainable Impact -->
  <circle cx="270" cy="215" r="48" fill="#FFFFFF" stroke="#2E7D3A" stroke-width="3" filter="url(#vennShadow)"/>
  <text x="270" y="212" font-family="'Fraunces', serif" font-size="15" font-weight="800" fill="#2E7D3A" text-anchor="middle">VWDO</text>
  <text x="270" y="228" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#E7A41C" text-anchor="middle">IMPACT</text>
</svg>'''

# 5. Governance Diagram SVG
gov_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 400" width="100%" height="100%">
  <defs>
    <filter id="cardShadow" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#1B1F1D" flood-opacity="0.08"/>
    </filter>
  </defs>

  <!-- Level 1: General Assembly -->
  <g filter="url(#cardShadow)">
    <rect x="140" y="20" width="400" height="74" rx="16" fill="#FFFFFF" stroke="#2E7D3A" stroke-width="2.5"/>
    <text x="340" y="50" font-family="'Fraunces', serif" font-size="20" font-weight="700" fill="#1B1F1D" text-anchor="middle">General Assembly</text>
    <text x="340" y="74" font-family="'Inter', sans-serif" font-size="12" fill="#5A6660" text-anchor="middle">Supreme Governing Body · Major Policies, Annual Program &amp; Budget</text>
  </g>

  <!-- Connector Line 1 -->
  <line x1="340" y1="94" x2="340" y2="135" stroke="#2E7D3A" stroke-width="3" stroke-dasharray="4,4"/>

  <!-- Level 2: Board of Directors -->
  <g filter="url(#cardShadow)">
    <rect x="160" y="135" width="360" height="74" rx="16" fill="#FAF5EC" stroke="#E7A41C" stroke-width="2.5"/>
    <text x="340" y="165" font-family="'Fraunces', serif" font-size="19" font-weight="700" fill="#1B1F1D" text-anchor="middle">Board of Directors (5 Prominent Members)</text>
    <text x="340" y="189" font-family="'Inter', sans-serif" font-size="12" fill="#5A6660" text-anchor="middle">Elected Educationalists, Development Practitioners &amp; EFA Advocates</text>
  </g>

  <!-- Connector Line 2 -->
  <line x1="340" y1="209" x2="340" y2="250" stroke="#E7A41C" stroke-width="3" stroke-dasharray="4,4"/>

  <!-- Level 3: Secretariat & Field Office -->
  <!-- Addis Ababa Head Office -->
  <g filter="url(#cardShadow)">
    <rect x="40" y="250" width="280" height="120" rx="16" fill="#FFFFFF" stroke="#2E7D3A" stroke-width="2"/>
    <text x="180" y="280" font-family="'Fraunces', serif" font-size="16" font-weight="700" fill="#2E7D3A" text-anchor="middle">Secretariat (Head Office - Addis Ababa)</text>
    <text x="180" y="306" font-family="'Inter', sans-serif" font-size="12" font-weight="600" fill="#1B1F1D" text-anchor="middle">Executive Director (Beletew Mengesha)</text>
    <text x="180" y="328" font-family="'Inter', sans-serif" font-size="11.5" fill="#5A6660" text-anchor="middle">Program Manager</text>
    <text x="180" y="348" font-family="'Inter', sans-serif" font-size="11.5" fill="#5A6660" text-anchor="middle">Admin &amp; Finance Head</text>
  </g>

  <!-- Komame Project Office -->
  <g filter="url(#cardShadow)">
    <rect x="360" y="250" width="280" height="120" rx="16" fill="#FFFFFF" stroke="#B5412B" stroke-width="2"/>
    <text x="500" y="280" font-family="'Fraunces', serif" font-size="16" font-weight="700" fill="#B5412B" text-anchor="middle">Field Operations (Afar &amp; Amhara)</text>
    <text x="500" y="306" font-family="'Inter', sans-serif" font-size="12" font-weight="600" fill="#1B1F1D" text-anchor="middle">Project Office: Komame Town</text>
    <text x="500" y="328" font-family="'Inter', sans-serif" font-size="11.5" fill="#5A6660" text-anchor="middle">Sumu Robi Woreda, Afar Region</text>
    <text x="500" y="348" font-family="'Inter', sans-serif" font-size="11.5" fill="#5A6660" text-anchor="middle">Field Coordinators, Schools &amp; Hope Center</text>
  </g>
</svg>'''

# 6. Ethiopia Map SVG with project locations
map_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 500" width="100%" height="100%">
  <!-- Background Shape of Ethiopia (Stylized) -->
  <path d="M 120,180 Q 200,70 340,90 T 520,190 T 560,330 T 420,460 T 260,450 T 130,360 T 80,260 Z" 
        fill="#F5EFE0" stroke="#E0D5C1" stroke-width="2"/>
  
  <!-- Afar Regional State (Highlighted) -->
  <path d="M 280,100 Q 380,110 430,190 T 360,260 T 290,190 Z" 
        fill="#E2F0D9" stroke="#2E7D3A" stroke-width="2.5"/>
  <text x="350" y="170" font-family="'Fraunces', serif" font-size="16" font-weight="700" fill="#2E7D3A" opacity="0.8">AFAR REGION</text>

  <!-- Amhara Region (Highlighted) -->
  <path d="M 170,120 Q 270,110 280,190 T 230,260 T 150,220 Z" 
        fill="#FDF0D5" stroke="#E7A41C" stroke-width="2"/>
  <text x="180" y="195" font-family="'Fraunces', serif" font-size="14" font-weight="700" fill="#B5412B" opacity="0.7">AMHARA</text>

  <!-- Location Pins -->
  <!-- Komame (Afar Project Office & High School) -->
  <g transform="translate(340, 195)">
    <circle cx="0" cy="0" r="9" fill="#2E7D3A"/>
    <circle cx="0" cy="0" r="4" fill="#FFFFFF"/>
    <text x="14" y="5" font-family="'Inter', sans-serif" font-size="13" font-weight="700" fill="#1B1F1D">Komame (HQ Project Office)</text>
  </g>

  <!-- Asgefen -->
  <g transform="translate(355, 215)">
    <circle cx="0" cy="0" r="7" fill="#B5412B"/>
    <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
    <text x="12" y="4" font-family="'Inter', sans-serif" font-size="12" font-weight="600" fill="#1B1F1D">Asgefen Primary</text>
  </g>

  <!-- Daletiy & Fentigera -->
  <g transform="translate(370, 175)">
    <circle cx="0" cy="0" r="7" fill="#2E7D3A"/>
    <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
    <text x="12" y="4" font-family="'Inter', sans-serif" font-size="12" font-weight="600" fill="#1B1F1D">Daletiy &amp; Fentigera (WASH &amp; Schools)</text>
  </g>

  <!-- Abayatir & Sefi Beret (Amhara) -->
  <g transform="translate(265, 225)">
    <circle cx="0" cy="0" r="7" fill="#E7A41C"/>
    <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
    <text x="-150" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="600" fill="#1B1F1D">Abayatir &amp; Sefi Beret (Amhara)</text>
  </g>

  <!-- Addis Ababa (National HQ) -->
  <g transform="translate(250, 260)">
    <polygon points="0,-9 3,-3 9,-3 4,2 6,8 0,4 -6,8 -4,2 -9,-3 -3,-3" fill="#B5412B"/>
    <text x="14" y="5" font-family="'Inter', sans-serif" font-size="13" font-weight="800" fill="#B5412B">Addis Ababa (Head Office)</text>
  </g>
</svg>'''

for name, content in [
    ('cloud-divider.svg', cloud_svg),
    ('sand-dune-divider.svg', dune_svg),
    ('wave-divider.svg', wave_svg),
    ('venn-approach.svg', venn_svg),
    ('governance-chart.svg', gov_svg),
    ('ethiopia-afar-map.svg', map_svg)
]:
    with open(os.path.join(svg_dir, name), 'w', encoding='utf-8') as f:
        f.write(content)

print("All SVG graphic dividers and diagrams generated successfully.")
