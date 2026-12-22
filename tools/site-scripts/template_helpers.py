import os

def get_header(active_nav=''):
    return f'''<!-- Accessibility Skip Link -->
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- Announcement Bar -->
  <aside class="announcement-bar" role="complementary" aria-label="Announcement">
    <span>📢 Read our latest organizational profile and publications</span>
    <a href="resources.html">Download PDF reports &rarr;</a>
    <button class="announcement-close" aria-label="Dismiss announcement">&times;</button>
  </aside>

  <!-- Site Header (Smart Sticky Navigation) -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="site-logo" aria-label="VWDO Home">
        <img src="assets/img/logo.svg" alt="VWDO Official Emblem" width="54" height="54">
        <div class="logo-text">
          <span class="logo-title">VWDO</span>
          <span class="logo-tagline">Voice of Wilderness</span>
          <span class="logo-sub">ቮይስ ኦፍ ዋይልደርነስ ዲቨሎፕመንታል ኦርጋናይዜሽን</span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="main-nav" aria-label="Main Navigation">
        <ul class="nav-list">
          
          <!-- Who We Are: DIRECT LINK, NO MEGA MENU -->
          <li class="nav-item">
            <a href="about.html" class="nav-link {'active' if active_nav == 'about' else ''}">
              Who We Are
            </a>
          </li>

          <!-- What We Do: Streamlined Mega Menu -->
          <li class="nav-item">
            <a href="programs.html" class="nav-link {'active' if active_nav == 'programs' else ''}">
              What We Do
              <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </a>
            <div class="mega-menu" style="min-width: 320px; max-width: 360px;">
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
                <span class="mega-desc">Authentic field photos and documentary records</span>
              </a>
              <a href="where-we-work.html" class="mega-item">
                <span class="mega-title">Where We Work &rarr;</span>
                <span class="mega-desc">Afar, Amhara &amp; Addis Ababa project locations</span>
              </a>
            </div>
          </li>

          <!-- Give -->
          <li class="nav-item">
            <a href="donate.html" class="nav-link {'active' if active_nav == 'give' else ''}">
              Give
              <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </a>
            <div class="mega-menu" style="min-width: 280px; max-width: 320px;">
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
          </li>

          <!-- Get Involved -->
          <li class="nav-item">
            <a href="get-involved.html" class="nav-link {'active' if active_nav == 'get-involved' else ''}">
              Get Involved
            </a>
          </li>

          <!-- Resources -->
          <li class="nav-item">
            <a href="resources.html" class="nav-link {'active' if active_nav == 'resources' else ''}">
              Resources
            </a>
          </li>

          <!-- Contact -->
          <li class="nav-item">
            <a href="contact.html" class="nav-link {'active' if active_nav == 'contact' else ''}">
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <!-- Header Actions: Amharic switch + Donate + Mobile Toggle -->
      <div class="header-actions">
        <!-- Amharic Version Icon next to Donate Button -->
        <a href="javascript:void(0)" onclick="alert('የአማርኛ ቋንቋ ትርጉም በቅርቡ ይተገበራል (Amharic translation version is launching soon!)')" class="lang-switch-btn" title="ወደ አማርኛ ቋንቋ ይቀይሩ (Switch to Amharic)">
          <span style="font-size: 1.15rem; line-height: 1;">🌐</span>
          <span class="lang-text">አማርኛ</span>
        </a>

        <a href="donate.html" class="btn btn-primary btn-sm">Donate Now</a>

        <button class="mobile-toggle" aria-label="Open mobile menu">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>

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
      <a href="javascript:void(0)" onclick="alert('የአማርኛ ቋንቋ በቅርቡ ይቀርባል')" class="btn btn-outline" style="width: 100%; font-size: 0.9rem;">
        🌐 ቋንቋ: አማርኛ (Amharic)
      </a>
      <p style="font-size: 0.75rem; text-align: center; margin-top: 1rem; color: var(--vw-ink-muted);">
        Charity Registration No. 2177 · Addis Ababa &amp; Afar
      </p>
    </div>
  </aside>'''

def get_footer():
    return '''<footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="site-logo">
            <img src="assets/img/logo.svg" alt="VWDO Logo" width="48" height="48">
            <div class="logo-text">
              <span class="logo-title" style="color: #FFFFFF;">VWDO</span>
              <span class="logo-tagline" style="color: var(--vw-gold);">Voice of Wilderness</span>
            </div>
          </div>
          <p>
            Indigenous, non-profit Ethiopian Resident Charity Organization dedicated to empowering pastoralist communities, women, children and people with disabilities in Afar and Amhara Regional States.
          </p>
          <div style="font-size: 0.85rem; color: #8D9691;">
            <strong>Registration No. 2177</strong><br>
            Federal Charities and Societies Agency
          </div>
        </div>

        <div class="footer-col">
          <h4>Who We Are</h4>
          <ul class="footer-links">
            <li><a href="about.html">About VWDO</a></li>
            <li><a href="about.html#strategic-objectives">Strategic Objectives</a></li>
            <li><a href="about.html#leadership">Board &amp; Leadership</a></li>
            <li><a href="about.html#credibility">Credibility &amp; Consortia</a></li>
            <li><a href="where-we-work.html">Where We Work</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>What We Do</h4>
          <ul class="footer-links">
            <li><a href="programs.html#education">Access to Education</a></li>
            <li><a href="hope-center.html">Hope Center for Disability</a></li>
            <li><a href="projects.html">Projects Portfolio</a></li>
            <li><a href="gallery.html">Photo Gallery</a></li>
            <li><a href="where-we-work.html">Where We Work</a></li>
            <li><a href="news.html">News &amp; Field Updates</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Get Involved</h4>
          <ul class="footer-links">
            <li><a href="donate.html">Ways to Give</a></li>
            <li><a href="sponsor.html">Sponsor an Afar Child</a></li>
            <li><a href="get-involved.html#volunteer">Volunteer</a></li>
            <li><a href="get-involved.html#vacancies">Vacancies &amp; Careers</a></li>
            <li><a href="get-involved.html#tenders">Tenders &amp; Bids</a></li>
            <li><a href="resources.html">Publications &amp; Reports</a></li>
            <li><a href="admin/index.html" style="color: var(--vw-gold); font-weight: 600;">🔒 Staff Admin Portal</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Headquarters</h4>
          <p style="font-size: 0.875rem; color: #C0C8C3; line-height: 1.5; margin-bottom: 0.75rem;">
            <strong>Addis Ababa Head Office:</strong><br>
            Addis Ababa, Ethiopia
          </p>
          <p style="font-size: 0.875rem; color: #C0C8C3; line-height: 1.5; margin-bottom: 0.75rem;">
            <strong>Project Office:</strong><br>
            Komame Town, Sumu Robi Woreda, Afar Region
          </p>
          <p style="font-size: 0.875rem; color: #C0C8C3; line-height: 1.5;">
            <strong>Executive Director:</strong> Beletew Mengesha<br>
            <strong>Tele:</strong> +251 -911-69 55 75<br>
            <strong>Email:</strong> voicewdo@gmail.com
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <div>
          &copy; 2026 Voice of Wilderness Developmental Organization (VWDO). All rights reserved.
        </div>
        <div class="footer-legal-links">
          <span>Ethiopian Resident Charity Reg. #2177</span>
          <a href="contact.html">Contact Us</a>
          <a href="resources.html">Download Profile</a>
          <a href="admin/index.html">Admin Login</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Lightbox Modal -->
  <div class="lightbox-modal" role="dialog" aria-label="Image Preview">
    <div class="lightbox-content">
      <button class="lightbox-close" aria-label="Close Lightbox">&times;</button>
      <img src="" alt="" class="lightbox-img">
      <div class="lightbox-caption"></div>
    </div>
  </div>

  <script src="assets/js/main.js"></script>'''
