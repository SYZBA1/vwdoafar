# Python script to update index.html with the exact Mesa hero section & navigation

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace body tag or add class
content = content.replace('<body>', '<body class="has-dark-hero">')

# New Mesa Header and Hero HTML
mesa_header_hero_html = '''  <!-- Announcement Bar (Mesa Exact Style) -->
  <aside class="announcement-bar-mesa" role="complementary" aria-label="Announcement">
    <a href="resources.html">
      <span class="news-pill-badge">NEWS</span>
      <span>Together with Pastoralist Communities | Read Our 2026 Profile &amp; Annual Report</span>
      <span style="margin-left: 0.25rem;">&rarr;</span>
    </a>
  </aside>

  <!-- Site Header (Mesa Exact Dark Green Style) -->
  <header class="site-header-mesa">
    <div class="container header-inner">
      <!-- Brand Logo -->
      <a href="index.html" class="brand-mesa" aria-label="VWDO Home">
        <img src="assets/img/logo.svg" alt="VWDO Official Emblem" width="48" height="48">
        <div class="brand-mesa-text">
          <span class="brand-mesa-title">VWDO</span>
          <span class="brand-mesa-sub">Voice of Wilderness</span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="nav-mesa" aria-label="Main Navigation">
        <!-- Who We Are -->
        <div class="nav-item nav-item-mesa">
          <a href="about.html" class="nav-link-mesa">
            Who We Are
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </a>
          <div class="mega-menu" style="min-width: 320px;">
            <a href="about.html" class="mega-item">
              <span class="mega-title">About VWDO</span>
              <span class="mega-desc">20-year history, vision, mission &amp; core values</span>
            </a>
            <a href="about.html#strategic-objectives" class="mega-item">
              <span class="mega-title">Strategic Objectives</span>
              <span class="mega-desc">The 8 strategic pillars guiding our work</span>
            </a>
            <a href="about.html#leadership" class="mega-item">
              <span class="mega-title">Leadership &amp; Governance</span>
              <span class="mega-desc">General Assembly, 5-member Board &amp; Secretariat</span>
            </a>
            <a href="about.html#credibility" class="mega-item">
              <span class="mega-title">Credibility &amp; Consortia</span>
              <span class="mega-desc">Charity Reg. #2177, CRDA, BEN-E, UEWCA, PELUM</span>
            </a>
          </div>
        </div>

        <!-- What We Do -->
        <div class="nav-item nav-item-mesa">
          <a href="programs.html" class="nav-link-mesa">
            What We Do
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </a>
          <div class="mega-menu" style="min-width: 320px;">
            <a href="programs.html#education" class="mega-item">
              <span class="mega-title">Access to Education</span>
              <span class="mega-desc">Schools, girls' boarding dormitory &amp; supplies</span>
            </a>
            <a href="hope-center.html" class="mega-item">
              <span class="mega-title">Hope Center for Disability</span>
              <span class="mega-desc">Residential care, education &amp; vocational training</span>
            </a>
            <a href="projects.html" class="mega-item">
              <span class="mega-title">Projects Portfolio &rarr;</span>
              <span class="mega-desc">16+ verified completed &amp; ongoing field projects</span>
            </a>
            <a href="gallery.html" class="mega-item">
              <span class="mega-title">Photo Gallery &rarr;</span>
              <span class="mega-desc">Authentic documentary records from the field</span>
            </a>
          </div>
        </div>

        <!-- Where We Work -->
        <div class="nav-item nav-item-mesa">
          <a href="where-we-work.html" class="nav-link-mesa">
            Where We Work
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </a>
          <div class="mega-menu" style="min-width: 300px;">
            <a href="where-we-work.html" class="mega-item">
              <span class="mega-title">Interactive Field Map &rarr;</span>
              <span class="mega-desc">Real interactive map of Afar &amp; Amhara sites</span>
            </a>
            <a href="where-we-work.html#komame" class="mega-item">
              <span class="mega-title">Komame Town (Afar)</span>
              <span class="mega-desc">District capital &amp; Field Project Office</span>
            </a>
            <a href="where-we-work.html#asgefen" class="mega-item">
              <span class="mega-title">Asgefen Kebele (Afar)</span>
              <span class="mega-desc">Primary school benefiting ~650 students</span>
            </a>
            <a href="where-we-work.html#daletiy" class="mega-item">
              <span class="mega-title">Daletiy &amp; Fentigera</span>
              <span class="mega-desc">Clean water pipeline &amp; primary schools</span>
            </a>
          </div>
        </div>

        <!-- Give -->
        <div class="nav-item nav-item-mesa">
          <a href="donate.html" class="nav-link-mesa">
            Give
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </a>
          <div class="mega-menu" style="min-width: 280px;">
            <a href="donate.html" class="mega-item">
              <span class="mega-title">Ways to Give</span>
              <span class="mega-desc">Bank transfer, local &amp; international giving</span>
            </a>
            <a href="sponsor.html" class="mega-item">
              <span class="mega-title">Sponsor a Child</span>
              <span class="mega-desc">Direct support for vulnerable Afar children</span>
            </a>
            <a href="hope-center.html" class="mega-item">
              <span class="mega-title">Support Hope Center</span>
              <span class="mega-desc">Furnishing and operational fund for PWDs</span>
            </a>
          </div>
        </div>

        <!-- Divider -->
        <div class="nav-divider-mesa"></div>

        <!-- Search Button -->
        <button class="search-btn-mesa" aria-label="Search site">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Search</span>
        </button>

        <!-- Serve With Us Pill Button (Mesa Style) -->
        <a href="donate.html" class="btn-serve-pill">
          <span>Serve With Us</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </a>

        <!-- Amharic Version Icon -->
        <a href="javascript:void(0)" onclick="alert('የአማርኛ ቋንቋ በቅርቡ ይተገበራል (Amharic translation version is launching soon!)')" class="lang-switch-btn" title="ወደ አማርኛ ቋንቋ ይቀይሩ" style="border-color: rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #F5EAD4;">
          <span>🌐</span>
          <span>አማርኛ</span>
        </a>
      </nav>

      <!-- Mobile Toggle -->
      <button class="mobile-toggle" aria-label="Open mobile menu" style="color: #F5EAD4;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
  </header>

  <!-- Search Modal Overlay -->
  <div class="search-modal-overlay" role="dialog" aria-label="Search modal">
    <div class="search-modal-box">
      <button class="search-modal-close" aria-label="Close search">&times;</button>
      <input type="text" class="search-modal-input" placeholder="Search VWDO projects, schools, programs...">
      <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-top: 1rem; text-align: center;">Press ESC to close or ENTER to search</p>
    </div>
  </div>

  <!-- Mobile Drawer Menu -->
  <div class="drawer-backdrop"></div>
  <aside class="mobile-drawer" aria-label="Mobile Navigation Drawer">
    <div>
      <div class="drawer-header">
        <div class="site-logo">
          <img src="assets/img/logo.svg" alt="VWDO Logo" width="44" height="44">
          <span class="logo-title">VWDO</span>
        </div>
        <button class="drawer-close" aria-label="Close menu">&times;</button>
      </div>
      <nav class="drawer-nav">
        <a href="index.html">Home</a>
        <a href="about.html">Who We Are</a>
        <a href="programs.html">What We Do</a>
        <a href="projects.html">Projects Portfolio</a>
        <a href="where-we-work.html">Where We Work</a>
        <a href="sponsor.html">Sponsor a Child</a>
        <a href="hope-center.html">Hope Center for Disability</a>
        <a href="donate.html">Donate &amp; Ways to Give</a>
        <a href="get-involved.html">Get Involved (Jobs &amp; Bids)</a>
        <a href="resources.html">Publications &amp; Reports</a>
        <a href="gallery.html">Photo Gallery</a>
        <a href="news.html">News &amp; Field Updates</a>
        <a href="contact.html">Contact Us</a>
        <a href="admin/index.html" style="color: var(--vw-gold);">Admin Dashboard &rarr;</a>
      </nav>
    </div>
    <div style="margin-top: 2rem;">
      <a href="donate.html" class="btn btn-primary" style="width: 100%; margin-bottom: 0.75rem;">Donate to VWDO</a>
      <p style="font-size: 0.75rem; text-align: center; margin-top: 1rem; color: var(--vw-ink-muted);">
        Charity Registration No. 2177 · Addis Ababa &amp; Afar
      </p>
    </div>
  </aside>

  <!-- MAIN CONTENT -->
  <main id="main-content">

    <!-- HERO SECTION (EXACT MESA CLONE) -->
    <section class="hero-mesa">
      <div class="container">
        <!-- Top Centered Headline -->
        <h1 class="hero-mesa-headline">
          Uplifting Afar Communities Through
        </h1>

        <!-- Large Horizontal Card Slider -->
        <div class="hero-slider-card" aria-label="Featured Impact Themes Carousel">
          
          <!-- Slide 1: Education for All -->
          <div class="hero-slide active">
            <img src="assets/img/projects/komame-kg-children.jpg" alt="Afar pastoralist children enrolled in education" class="hero-slide-img">
            <div class="hero-slide-overlay">
              <h2 class="hero-slide-title">education for all</h2>
            </div>
          </div>

          <!-- Slide 2: Empowered Girls & Women -->
          <div class="hero-slide">
            <img src="assets/img/projects/girls-dormitory-students.jpg" alt="Girls boarding dormitory students in Sumu Robi" class="hero-slide-img">
            <div class="hero-slide-overlay">
              <h2 class="hero-slide-title">empowered girls &amp; women</h2>
            </div>
          </div>

          <!-- Slide 3: Clean Water & Livelihoods -->
          <div class="hero-slide">
            <img src="assets/img/projects/daletiy-water-tap-clean-water.jpg" alt="Daletiy clean water tap benefiting 4,000+ residents" class="hero-slide-img">
            <div class="hero-slide-overlay">
              <h2 class="hero-slide-title">clean water &amp; livelihoods</h2>
            </div>
          </div>

          <!-- Circular Peach Navigation Arrows -->
          <button class="slider-arrow-btn slider-arrow-prev" aria-label="Previous slide">&#8592;</button>
          <button class="slider-arrow-btn slider-arrow-next" aria-label="Next slide">&#8594;</button>

        </div>
      </div>
    </section>'''

# Replace from '<aside class="announcement-bar"' up to '</section>' of hero
start_pos = content.find('<!-- Accessibility Skip Link -->')
# find end of section C hero
end_marker = '<!-- SECTION D: Tagline Band with Circular Photos (Mesa pattern D) -->'
end_pos = content.find(end_marker)

if start_pos != -1 and end_pos != -1:
    new_content = content[:start_pos] + '<a href="#main-content" class="skip-link">Skip to main content</a>\n\n' + mesa_header_hero_html + '\n\n    ' + content[end_pos:]
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Successfully replaced homepage header & hero section with exact Mesa clone!")
else:
    print(f"Markers not found: start_pos={start_pos}, end_pos={end_pos}")
