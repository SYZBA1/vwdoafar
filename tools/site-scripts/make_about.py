import os
from template_helpers import get_header, get_footer

def create_about():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>About Us — VWDO | 20-Year Legacy of Pastoralist Community Development</title>
  <meta name="description" content="Learn about Voice of Wilderness Developmental Organization (VWDO), founded in 2006 by Beletew Mengesha, serving communities in Afar and Amhara. Reg #2177.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('about')}

  <main id="main-content">
    <!-- Header Banner -->
    <section class="page-hero" style="background-image: url('assets/img/projects/komame-highschool-main.jpg');">
      <div class="container">
        <span class="eyebrow eyebrow-green">Who We Are</span>
        <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.6rem); margin-bottom: 1.25rem;">20 Years Serving Afar &amp; Amhara Communities</h1>
        <p style="font-size: var(--text-body-lg); max-width: 780px; color: var(--vw-ink-light);">
          Voice of Wilderness Developmental Organization (VWDO) is an indigenous, not-for-profit Ethiopian Resident Charity Organization dedicated to holistic, sustainable development in remote pastoralist regions.
        </p>
      </div>
    </section>

    <!-- General Overview & Story -->
    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3.5rem; align-items: center;">
          <div>
            <span class="eyebrow eyebrow-terracotta">Our History &amp; Registration</span>
            <h2>Founded on Grassroots Commitment</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              VWDO was founded and registered in <strong>2006</strong> by the Justice Bureau of the Afar National Regional State, one of the most remote and climatically vulnerable regions in Ethiopia. In <strong>February 2011</strong>, VWDO achieved national registration as an Ethiopian Resident Charity Organization by the Ethiopian Charities and Societies Agency under <strong>Registration Number 2177</strong>.
            </p>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              The founding vision originated with <strong>Beletew Mengesha</strong> and a dedicated group of educationalists and development practitioners who had collaborated jointly with partner programs since 2002 to advance Education for All (EFA) among marginalized pastoralist clans.
            </p>
            <div style="margin-top: 1.5rem; padding: 1.25rem; background: var(--vw-sand); border-left: 4px solid var(--vw-green); border-radius: 0 var(--radius-sm) var(--radius-sm) 0;">
              <strong>National Charity Registration:</strong> No. 2177 (Federal Charities and Societies Agency)<br>
              <strong>Regional Founding:</strong> 2006 (Afar National Regional State Justice Bureau)
            </div>
          </div>

          <div>
            <div class="hero-image-card" style="aspect-ratio: 4/3;">
              <img src="assets/img/projects/komame-kg-children.jpg" alt="Children enrolled in VWDO education programs">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision, Mission & Core Values -->
    <section class="bg-sand" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
          <!-- Vision -->
          <div class="card" style="border-top: 5px solid var(--vw-green);">
            <span class="eyebrow eyebrow-green">Our Vision</span>
            <h3 style="margin-bottom: 1rem;">Flourishing Communities</h3>
            <p style="font-size: 1.05rem; line-height: 1.6;">
              To see improved quality of life in a sustainable manner for the rural and urban communities of Afar and Ethiopia.
            </p>
          </div>

          <!-- Mission -->
          <div class="card" style="border-top: 5px solid var(--vw-gold);">
            <span class="eyebrow eyebrow-gold">Our Mission</span>
            <h3 style="margin-bottom: 1rem;">Holistic Empowerment</h3>
            <p style="font-size: 1.05rem; line-height: 1.6;">
              Providing intellectual, social and economic empowerment of the community at large focusing on women, children and people with disabilities through integrated development work.
            </p>
          </div>

          <!-- Core Values -->
          <div class="card" style="border-top: 5px solid var(--vw-terracotta);">
            <span class="eyebrow eyebrow-terracotta">Our Principles</span>
            <h3 style="margin-bottom: 1rem;">Integrity &amp; Compassion</h3>
            <p style="font-size: 1.05rem; line-height: 1.6;">
              Rooted in transparent, accountable and measurable stewardship, mutual respect for pastoralist culture, gender equity, and non-discrimination.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 8 Strategic Objectives -->
    <section id="strategic-objectives" class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-green">Strategic Direction</span>
          <h2>Our 8 Strategic Objectives</h2>
          <p>Documented in VWDO's certified constitution and institutional profile.</p>
        </div>

        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
          <div class="card icon-card">
            <div class="card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
            <h4>1. Construction of Schools</h4>
            <p>Building quality kindergartens, primary schools, classrooms and high school blocks in underserved pastoralist kebeles.</p>
          </div>

          <div class="card icon-card">
            <div class="card-icon card-icon-gold"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>
            <h4>2. Child Sponsorship</h4>
            <p>Direct assistance to orphans and vulnerable pastoralist children to cover educational supplies, feeding and clothes.</p>
          </div>

          <div class="card icon-card">
            <div class="card-icon card-icon-terracotta"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg></div>
            <h4>3. Psychosocial Support</h4>
            <p>Targeted counseling, mentoring and emotional rehabilitation for highly vulnerable families and traumatized youth.</p>
          </div>

          <div class="card icon-card">
            <div class="card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg></div>
            <h4>4. Pure Water for Communities</h4>
            <p>Developing solar and gravity-fed water pipelines to provide potable water to schools and drought-affected settlements.</p>
          </div>

          <div class="card icon-card">
            <div class="card-icon card-icon-gold"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
            <h4>5. Capacity Building</h4>
            <p>Community sensitization, gender-sensitive pedagogy training for teachers, and pastoralist leadership orientation.</p>
          </div>

          <div class="card icon-card">
            <div class="card-icon card-icon-terracotta"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></div>
            <h4>6. Income Generating Activities (IGA)</h4>
            <p>Empowering women and persons with disabilities through cooperative revolving funds, livestock and handicraft enterprises.</p>
          </div>

          <div class="card icon-card">
            <div class="card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg></div>
            <h4>7. Multi-Stakeholder Partnerships</h4>
            <p>Working in close institutional alignment with communities, government bureaus, regional authorities and local/global NGOs.</p>
          </div>

          <div class="card icon-card">
            <div class="card-icon card-icon-gold"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
            <h4>8. Food Security &amp; Livelihood</h4>
            <p>Promoting small-scale irrigation farming, seed distribution, agro-ecology and climate change mitigation practices.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Governance & Structure -->
    <section id="leadership" class="bg-sand-light" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-terracotta">Accountable Governance</span>
          <h2>Organizational Structure &amp; Leadership</h2>
          <p>Democratic oversight by a General Assembly and a 5-member elected Board of prominent educationalists and development experts.</p>
        </div>

        <div style="max-width: 720px; margin: 0 auto 3.5rem auto;">
          <img src="assets/svg/governance-chart.svg" alt="VWDO Governance Architecture Chart" style="width: 100%;">
        </div>

        <!-- Leadership Profiles -->
        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
          <div class="card">
            <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.75rem;">Executive Leadership</span>
            <h3>Beletew Mengesha</h3>
            <p style="font-weight: 600; color: var(--vw-green); margin-bottom: 0.75rem;">Founder &amp; Executive Director</p>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Visionary founder with over 20 years of dedicated humanitarian and educational development leadership in Afar and Amhara regions. Oversees all strategic operations, government liaison, and international donor compliance.
            </p>
            <div style="font-size: 0.85rem; color: var(--vw-ink-light); margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--vw-line);">
              Tele: +251 -911-69 55 75 | Email: voicewdo@gmail.com
            </div>
          </div>

          <div class="card">
            <span class="badge badge-gold" style="align-self: flex-start; margin-bottom: 0.75rem;">Board Oversight</span>
            <h3>5-Member Board of Directors</h3>
            <p style="font-weight: 600; color: var(--vw-gold); margin-bottom: 0.75rem;">Elected by General Assembly</p>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Composed of 5 prominent educationalists, development practitioners, and active advocates for Education for All (EFA). Entitled to oversee routine program audits, budget allocations, and institutional policies.
            </p>
            <div style="font-size: 0.85rem; color: var(--vw-ink-light); margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--vw-line);">
              Bi-annual performance audits &amp; policy approval
            </div>
          </div>

          <div class="card">
            <span class="badge badge-terracotta" style="align-self: flex-start; margin-bottom: 0.75rem;">Field Operations</span>
            <h3>Komame Project Office</h3>
            <p style="font-weight: 600; color: var(--vw-terracotta); margin-bottom: 0.75rem;">Sumu Robi Woreda, Afar Region</p>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Resident field officers and program supervisors managing daily school feeding, teacher liaison, dormitory welfare, community water points, and the ongoing Hope Center construction.
            </p>
            <div style="font-size: 0.85rem; color: var(--vw-ink-light); margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--vw-line);">
              Field Coordination: Komame Town, Afar
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Credibility, Donors & Consortia -->
    <section id="credibility" class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-green">Verified Track Record</span>
          <h2>Institutional Partners &amp; Consortia Memberships</h2>
          <p>VWDO actively collaborates with respected national networks and bilateral donors.</p>
        </div>

        <div style="margin-bottom: 3.5rem;">
          <h4 style="text-align: center; margin-bottom: 1.5rem; color: var(--vw-ink-muted);">Consortia Memberships</h4>
          <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 1.25rem;">
            <div style="background: var(--vw-sand); padding: 1.15rem 1.75rem; border-radius: var(--radius-pill); font-weight: 700; color: var(--vw-ink);">
              Basic Education Network Ethiopia (BEN-E)
            </div>
            <div style="background: var(--vw-sand); padding: 1.15rem 1.75rem; border-radius: var(--radius-pill); font-weight: 700; color: var(--vw-ink);">
              Union of Ethiopian Women Charitable Association (UEWCA)
            </div>
            <div style="background: var(--vw-sand); padding: 1.15rem 1.75rem; border-radius: var(--radius-pill); font-weight: 700; color: var(--vw-ink);">
              Christian Relief and Development Association (CRDA)
            </div>
            <div style="background: var(--vw-sand); padding: 1.15rem 1.75rem; border-radius: var(--radius-pill); font-weight: 700; color: var(--vw-ink);">
              PELUM Ethiopia (Agro-ecology &amp; Land Degradation)
            </div>
          </div>
        </div>

        <div>
          <h4 style="text-align: center; margin-bottom: 1.5rem; color: var(--vw-ink-muted);">Honored Donors &amp; Supporting Partners</h4>
          <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>Embassy of Japan in Ethiopia</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">Funded Komame High School, Girls Dormitory &amp; Primary Schools</p>
            </div>
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>Embassy of Finland in Ethiopia</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">Supported Girls Boarding Dormitory operational running</p>
            </div>
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>Christian Partners in Africa (CPA-UK)</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">Abayatir School, Girls Dormitory &amp; Seed distribution</p>
            </div>
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>Go-Design Inc. (USA)</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">3 Additional Classroom blocks &amp; Hope Center Phase 1</p>
            </div>
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>IDRB-Ethiopia (USA)</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">Supported Asgefen Primary School &amp; student feeding</p>
            </div>
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>British Council (CSSP)</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">Gender-sensitive girls' education in 4 primary schools</p>
            </div>
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>Reach Unreached People (RURP Korea)</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">Financed the Daletiy Community Clean Water Project</p>
            </div>
            <div class="card" style="padding: 1.5rem; text-align: center;">
              <strong>Redeemer Church St. Louis (USA)</strong>
              <p style="font-size: 0.85rem; margin-top: 0.5rem;">Educational materials support for 150 needy students</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''
    with open('about.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created about.html")

create_about()
