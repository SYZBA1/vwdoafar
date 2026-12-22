# Python script to update components.css with Mesa hero & navigation styles

mesa_css = '''
/* ==========================================================================
   MESA GLOBAL EXACT CLONE: DARK FOREST GREEN HEADER & HERO WITH CARD SLIDER
   Exact Color: #082826 (Dark Pine / Forest Green)
   Accent Ochre: #C18234 (Top Announcement Bar)
   Headline: #F5EAD4 (Warm Cream Serif)
   Pill Button: #FFF7EC with dark ink text
   Slider Arrow: #FCE8CE circular button
   ========================================================================== */

/* 1. Mesa Announcement Bar */
.announcement-bar-mesa {
  background-color: #C18234;
  color: #FFFFFF;
  padding: 0.6rem 1.5rem;
  font-size: 0.88rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1002;
}
.announcement-bar-mesa a {
  color: #FFFFFF;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}
.announcement-bar-mesa a:hover {
  text-decoration: underline;
}
.news-pill-badge {
  background-color: #FFFFFF;
  color: #1B1F1D;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.18rem 0.65rem;
  border-radius: 9999px;
  line-height: 1.2;
}

/* 2. Mesa Dark Forest Green Header */
.site-header-mesa {
  background-color: #082826;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  width: 100%;
  position: relative;
  z-index: 1001;
}
.site-header-mesa .header-inner {
  height: 86px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

/* Brand Logo (White/Cream text against dark green) */
.brand-mesa {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  text-decoration: none;
}
.brand-mesa img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}
.brand-mesa-text {
  display: flex;
  flex-direction: column;
}
.brand-mesa-title {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 700;
  color: #F5EAD4;
  line-height: 1;
  letter-spacing: -0.02em;
}
.brand-mesa-sub {
  font-size: 0.72rem;
  font-weight: 600;
  color: #C18234;
  letter-spacing: 0.04em;
  margin-top: 3px;
}

/* Nav links in Mesa style */
.nav-mesa {
  display: flex;
  align-items: center;
  gap: 1.75rem;
}
.nav-link-mesa {
  color: #F4EDE2;
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: color var(--transition-fast);
}
.nav-link-mesa:hover, .nav-item-mesa:hover > .nav-link-mesa {
  color: #FFFFFF;
}
.nav-link-mesa svg.chevron {
  width: 12px;
  height: 12px;
  stroke: #F4EDE2;
  transition: transform var(--transition-fast);
}
.nav-item-mesa:hover .nav-link-mesa svg.chevron {
  transform: rotate(180deg);
}

.nav-divider-mesa {
  width: 1px;
  height: 24px;
  background-color: rgba(255, 255, 255, 0.2);
}

.search-btn-mesa {
  background: transparent;
  border: none;
  color: #F4EDE2;
  font-size: 0.95rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  cursor: pointer;
  transition: color var(--transition-fast);
}
.search-btn-mesa:hover {
  color: #FFFFFF;
}

/* White Pill Button (Serve With Us / Donate) */
.btn-serve-pill {
  background-color: #FFF7EC;
  color: #082826 !important;
  font-family: var(--font-sans);
  font-size: 0.925rem;
  font-weight: 600;
  padding: 0.65rem 1.35rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  transition: all var(--transition-fast);
}
.btn-serve-pill:hover {
  background-color: #FFFFFF;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(0,0,0,0.22);
}

/* 3. Hero Section (Mesa Exact Layout) */
.hero-mesa {
  background-color: #082826;
  padding: 3.5rem 0 6rem 0;
  position: relative;
  overflow: hidden;
  text-align: center;
}
.hero-mesa-headline {
  font-family: var(--font-serif);
  font-size: clamp(2.4rem, 5.2vw, 4.4rem);
  font-weight: 400;
  color: #F5EAD4;
  margin: 0 auto 2.75rem auto;
  max-width: 960px;
  line-height: 1.14;
  letter-spacing: -0.015em;
}

/* Big Horizontal Slider Card */
.hero-slider-card {
  position: relative;
  max-width: 1140px;
  margin: 0 auto;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 25px 65px rgba(0, 0, 0, 0.45);
  aspect-ratio: 16 / 9;
  max-height: 540px;
  background-color: #041716;
}

.hero-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.85s cubic-bezier(0.22, 0.61, 0.36, 1), visibility 0.85s ease;
}
.hero-slide.active {
  opacity: 1;
  visibility: visible;
}
.hero-slide-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1.03);
  transition: transform 6s ease;
}
.hero-slide.active .hero-slide-img {
  transform: scale(1);
}

/* Gradient Overlay with Big Overlay Keyword */
.hero-slide-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(8, 40, 38, 0.72) 0%, rgba(8, 40, 38, 0.2) 40%, rgba(8, 40, 38, 0.65) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: clamp(2rem, 5.5vw, 4rem);
}
.hero-slide-title {
  font-family: var(--font-serif);
  font-size: clamp(2.2rem, 5.5vw, 4.4rem);
  font-weight: 400;
  color: #FFFFFF;
  letter-spacing: -0.015em;
  text-shadow: 0 4px 20px rgba(0,0,0,0.6);
  margin: 0;
}

/* Circular Peach Arrow Buttons */
.slider-arrow-btn {
  position: absolute;
  bottom: 2rem;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #FCE8CE;
  color: #1B1F1D;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0,0,0,0.3);
  transition: transform 0.2s ease, background-color 0.2s ease;
  z-index: 10;
  font-size: 1.35rem;
  line-height: 1;
}
.slider-arrow-btn:hover {
  transform: scale(1.1);
  background-color: #FFFFFF;
}
.slider-arrow-prev {
  left: 2rem;
}
.slider-arrow-next {
  right: 2rem;
}

/* Search Modal Overlay */
.search-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(8, 40, 38, 0.94);
  backdrop-filter: blur(8px);
  z-index: 3000;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}
.search-modal-overlay.open {
  display: flex;
}
.search-modal-box {
  width: 100%;
  max-width: 640px;
  position: relative;
}
.search-modal-input {
  width: 100%;
  padding: 1.25rem 2rem;
  font-size: 1.35rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 9999px;
  color: #FFFFFF;
  outline: none;
}
.search-modal-input:focus {
  border-color: #F5EAD4;
  background: rgba(255, 255, 255, 0.15);
}
.search-modal-close {
  position: absolute;
  top: -3.5rem;
  right: 0;
  background: transparent;
  border: none;
  color: #FFFFFF;
  font-size: 2.5rem;
  cursor: pointer;
}
'''

with open('assets/css/components.css', 'a', encoding='utf-8') as f:
    f.write(mesa_css)

print("Appended exact Mesa styles to components.css")
