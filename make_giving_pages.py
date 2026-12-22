import os
from template_helpers import get_header, get_footer

def create_donate():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Donate &amp; Ways to Give — VWDO | Support Afar Communities</title>
  <meta name="description" content="Support VWDO's certified humanitarian and educational projects in Afar and Amhara. Bank wire transfer, sponsorship pledges, and urgent funding priorities.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('give')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url(\'assets/img/projects/daletiy-water-tap-clean-water.jpg\');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow eyebrow-green">Financial Stewardship &amp; Giving</span>
        <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.6rem); margin-bottom: 1.25rem;">Ways to Support VWDO</h1>
        <p style="font-size: var(--text-body-lg); max-width: 780px; margin: 0 auto; color: var(--vw-ink-light);">
          Every contribution goes directly toward building schools, feeding vulnerable students, furnishing the Hope Center for Disabilities, and providing clean water in Afar.
        </p>
      </div>
    </section>

    <!-- Donation Tabs Hub -->
    <section class="bg-cloud" style="padding: 4rem 0;">
      <div class="container container-narrow">
        
        <div class="tabs-nav" role="tablist">
          <button class="tab-btn active" data-tab="tab-bank" role="tab">Bank Transfer (Official)</button>
          <button class="tab-btn" data-tab="tab-local" role="tab">Local Payment (Chapa / Telebirr)</button>
          <button class="tab-btn" data-tab="tab-international" role="tab">International Cards / PayPal</button>
          <button class="tab-btn" data-tab="tab-sponsor" role="tab">Child Sponsorship</button>
        </div>

        <!-- Tab 1: Bank Transfer -->
        <div id="tab-bank" class="tab-pane active" role="tabpanel">
          <div class="form-box">
            <span class="badge badge-green" style="margin-bottom: 1rem;">Direct Wire Transfer</span>
            <h3 style="margin-bottom: 1rem;">Official Institutional Bank Details</h3>
            <p style="color: var(--vw-ink-muted); margin-bottom: 1.5rem; font-size: 0.95rem;">
              For maximum security and compliance with Ethiopian Charity Agency regulations, certified wire instructions are issued directly by the Executive Secretariat.
            </p>
            
            <div style="background: var(--vw-sand); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--vw-green); margin-bottom: 2rem;">
              <strong>Account Name:</strong> Voice of Wilderness Developmental Organization<br>
              <strong>Organization Reg.:</strong> Ethiopian Resident Charity No. 2177<br>
              <strong>Designated Banks:</strong> Commercial Bank of Ethiopia (CBE) &amp; Awash International Bank<br>
              <strong>SWIFT Code:</strong> Available on official certified invoice for international wires
            </div>

            <div style="padding: 1.5rem; border: 1.5px dashed var(--vw-line); border-radius: var(--radius-md); text-align: center;">
              <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Request Official Wire Instructions</h4>
              <p style="font-size: 0.88rem; color: var(--vw-ink-muted); margin-bottom: 1.25rem;">
                Submit your contact email or telephone to immediately receive VWDO's signed banking credentials with stamp.
              </p>
              <form style="display: flex; gap: 0.75rem; max-width: 480px; margin: 0 auto; flex-wrap: wrap;">
                <input type="email" class="form-control" placeholder="Enter your email address" required style="flex: 1; min-width: 220px;">
                <button type="submit" class="btn btn-green">Send Wire Info</button>
              </form>
            </div>
          </div>
        </div>

        <!-- Tab 2: Local Payment Gateways -->
        <div id="tab-local" class="tab-pane" role="tabpanel">
          <div class="form-box text-center" style="text-align: center;">
            <span class="badge badge-gold" style="margin-bottom: 1rem;">Phase 2 Implementation</span>
            <h3 style="margin-bottom: 1rem;">Telebirr &amp; Chapa Gateway Integration</h3>
            <p style="color: var(--vw-ink-muted); max-width: 540px; margin: 0 auto 2rem auto; font-size: 0.95rem;">
              Direct merchant onboarding with Ethio Telecom Telebirr and Chapa is currently underway. In the interim, please use direct bank transfer or contact the finance office.
            </p>
            <div style="display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 2rem;">
              <div style="padding: 1.5rem 2.5rem; border: 1px solid var(--vw-line); border-radius: var(--radius-md); background: var(--vw-sand-light);">
                <strong>Telebirr Pay</strong>
                <p style="font-size: 0.8rem; color: var(--vw-green); margin-top: 0.25rem;">Merchant Account Pending</p>
              </div>
              <div style="padding: 1.5rem 2.5rem; border: 1px solid var(--vw-line); border-radius: var(--radius-md); background: var(--vw-sand-light);">
                <strong>Chapa Gateway</strong>
                <p style="font-size: 0.8rem; color: var(--vw-green); margin-top: 0.25rem;">Merchant Account Pending</p>
              </div>
            </div>
            <a href="contact.html?type=donation" class="btn btn-outline">Contact Finance Office</a>
          </div>
        </div>

        <!-- Tab 3: International Cards / PayPal -->
        <div id="tab-international" class="tab-pane" role="tabpanel">
          <div class="form-box">
            <span class="badge badge-terracotta" style="margin-bottom: 1rem;">Global Giving</span>
            <h3 style="margin-bottom: 1rem;">International Donors &amp; Foundations</h3>
            <p style="color: var(--vw-ink-muted); margin-bottom: 1.5rem; font-size: 0.95rem;">
              VWDO accepts international grants, church mission donations, and foundation wires via SWIFT routing through our accredited partner networks.
            </p>
            <form>
              <div class="form-group">
                <label class="form-label">Full Name or Organization *</label>
                <input type="text" class="form-control" required placeholder="Your Name or Foundation">
              </div>
              <div class="form-group">
                <label class="form-label">Email Address *</label>
                <input type="email" class="form-control" required placeholder="contact@domain.com">
              </div>
              <div class="form-group">
                <label class="form-label">Intended Grant / Pledge Area</label>
                <select class="form-control">
                  <option>Hope Center for Disabilities (Phase 2 / 3)</option>
                  <option>Komame Kindergarten Reopening</option>
                  <option>Girls Dormitory &amp; University Bursary</option>
                  <option>Clean Water Pipeline Expansion</option>
                  <option>General Unrestricted Humanitarian Fund</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Estimated Donation Amount (USD / EUR / GBP)</label>
                <input type="text" class="form-control" placeholder="e.g. $500, $2,500, $10,000">
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">Submit International Donation Inquiry</button>
            </form>
          </div>
        </div>

        <!-- Tab 4: Child Sponsorship -->
        <div id="tab-sponsor" class="tab-pane" role="tabpanel">
          <div class="form-box text-center" style="text-align: center;">
            <span class="badge badge-green" style="margin-bottom: 1rem;">Sponsorship Portal</span>
            <h3 style="margin-bottom: 1rem;">Direct Child Sponsorship</h3>
            <p style="color: var(--vw-ink-muted); max-width: 580px; margin: 0 auto 1.5rem auto; font-size: 0.95rem;">
              Sponsor an orphaned or highly vulnerable pastoralist child in Sumu Robi Woreda. Your monthly pledge covers educational materials, uniforms, daily school feeding, and healthcare.
            </p>
            <a href="sponsor.html" class="btn btn-green btn-lg">Open Child Sponsorship Portal &rarr;</a>
          </div>
        </div>

      </div>
    </section>

    <!-- Urgent Funding Priorities (From Fact Bank §6.4) -->
    <section class="bg-sand" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-terracotta">Documented Future Needs</span>
          <h2>Urgent Program Funding Priorities</h2>
          <p>These priorities are extracted directly from VWDO's official institutional profile and strategic plan.</p>
        </div>

        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
          
          <!-- Need 1 -->
          <div class="card" style="border-top: 4px solid var(--vw-gold);">
            <span class="badge badge-gold" style="align-self: flex-start; margin-bottom: 0.75rem;">High Priority</span>
            <h4>Reopening Komame Kindergarten</h4>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); margin-bottom: 1rem;">
              Our foundational project with 1,600+ graduates is currently closed due to lack of operational funding. The government has no policy to run KGs in remote areas. Seeking partners to restore early childhood access.
            </p>
            <a href="contact.html?type=komame-kg" class="btn btn-outline btn-sm" style="margin-top: auto;">Support KG Reopen</a>
          </div>

          <!-- Need 2 -->
          <div class="card" style="border-top: 4px solid var(--vw-green);">
            <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.75rem;">Active Construction</span>
            <h4>Hope Center for Disabilities</h4>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); margin-bottom: 1rem;">
              Phase 1 structure is erected. Seeking funding partners for Phase 2 (interior furnishing, specialized assistive mobility equipment) and Phase 3 (operational care and feeding for 150 PWDs).
            </p>
            <a href="hope-center.html" class="btn btn-primary btn-sm" style="margin-top: auto;">View Center Details</a>
          </div>

          <!-- Need 3 -->
          <div class="card" style="border-top: 4px solid var(--vw-terracotta);">
            <span class="badge badge-terracotta" style="align-self: flex-start; margin-bottom: 0.75rem;">Climate Adaptation</span>
            <h4>Melkajeba Small Irrigation Farm</h4>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); margin-bottom: 1rem;">
              Following Sweden ITP climate training, assessment completed for climate-resilient agriculture in Sumu Robi. Designed to equip pastoralists with small-scale irrigation amidst erratic rainfall.
            </p>
            <a href="contact.html?type=melkajeba" class="btn btn-outline btn-sm" style="margin-top: auto;">Partner for Farm</a>
          </div>

          <!-- Need 4 -->
          <div class="card" style="border-top: 4px solid var(--vw-green);">
            <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.75rem;">Education Continuity</span>
            <h4>Pre-University Girls Bursary</h4>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); margin-bottom: 1rem;">
              Over 40 girls graduated from Komame boarding dormitory joined preparatory classes at Shewa Robit and Awash. They require room, board and tutorial support until university matriculation.
            </p>
            <a href="contact.html?type=girls-bursary" class="btn btn-outline btn-sm" style="margin-top: auto;">Sponsor a Student</a>
          </div>

        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('donate.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created donate.html")

def create_sponsor():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sponsor an Afar Child — VWDO | Direct Educational Sponsorship</title>
  <meta name="description" content="Sponsor an orphaned or vulnerable child in Afar. Provide school uniforms, exercise books, daily meals and mentoring through VWDO. Reg. No. 2177.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('give')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url(\'assets/img/projects/hero-afar-children.jpg\');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow eyebrow-green">Child Sponsorship Portal</span>
        <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.6rem); margin-bottom: 1.25rem;">Change the Future of an Afar Child</h1>
        <p style="font-size: var(--text-body-lg); max-width: 780px; margin: 0 auto; color: var(--vw-ink-light);">
          Many children in Afar cannot cover basic school and living costs. VWDO helps orphaned children with direct monthly support for uniforms, learning supplies, feeding, and medical care.
        </p>
      </div>
    </section>

    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: flex-start;">
          
          <!-- Information & Child Protection Policy -->
          <div>
            <span class="eyebrow eyebrow-terracotta">Our Commitment</span>
            <h2>How Child Sponsorship Works</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              In remote pastoralist communities, orphans and children from impoverished households face high risks of malnutrition, early marriage, and early school abandonment. Your sponsorship provides a complete safety net:
            </p>

            <div style="display: flex; flex-direction: column; gap: 1.25rem; margin: 2rem 0;">
              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--vw-green-light); color: var(--vw-green); display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0;">1</div>
                <div>
                  <strong>Complete School Provision</strong>
                  <p style="font-size: 0.9rem; color: var(--vw-ink-muted); margin: 0.2rem 0 0 0;">Two tailored school uniforms per year, notebooks, exercise books, pencils, and school bags.</p>
                </div>
              </div>

              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--vw-gold-light); color: #B57D00; display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0;">2</div>
                <div>
                  <strong>Nutritional &amp; Healthcare Security</strong>
                  <p style="font-size: 0.9rem; color: var(--vw-ink-muted); margin: 0.2rem 0 0 0;">Daily school feeding support and clinical healthcare check-ups at the local health post.</p>
                </div>
              </div>

              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--vw-terracotta-light); color: var(--vw-terracotta); display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0;">3</div>
                <div>
                  <strong>Academic Mentoring &amp; Progress Updates</strong>
                  <p style="font-size: 0.9rem; color: var(--vw-ink-muted); margin: 0.2rem 0 0 0;">Local field coordinators track school attendance and share annual academic report cards with sponsors.</p>
                </div>
              </div>
            </div>

            <!-- Child Dignity Alert -->
            <div style="background: var(--vw-sand); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--vw-terracotta);">
              <strong style="color: var(--vw-terracotta); display: block; margin-bottom: 0.4rem;">Child Protection &amp; Dignity Policy</strong>
              <p style="font-size: 0.85rem; color: var(--vw-ink-light); margin: 0; line-height: 1.55;">
                In accordance with international child safeguarding standards, VWDO strictly upholds child dignity. We never publish sensitive individual medical or personal histories online. Once matched, sponsors receive certified progress dossiers.
              </p>
            </div>
          </div>

          <!-- Sponsorship Pledge Form -->
          <div>
            <div class="form-box">
              <span class="badge badge-green" style="margin-bottom: 0.75rem;">Sponsorship Pledge</span>
              <h3 style="margin-bottom: 0.5rem;">Sponsor a Child Today</h3>
              <p style="font-size: 0.88rem; color: var(--vw-ink-muted); margin-bottom: 1.5rem;">
                Fill out the pledge form below. Our sponsorship coordinator will contact you with child matching details and payment options.
              </p>

              <form>
                <div class="form-group">
                  <label class="form-label">Your Full Name *</label>
                  <input type="text" class="form-control" required placeholder="Full Name">
                </div>
                <div class="form-group">
                  <label class="form-label">Email Address *</label>
                  <input type="email" class="form-control" required placeholder="your.email@example.com">
                </div>
                <div class="form-group">
                  <label class="form-label">Phone / WhatsApp *</label>
                  <input type="tel" class="form-control" required placeholder="+251 ... or International">
                </div>
                <div class="form-group">
                  <label class="form-label">Country of Residence *</label>
                  <input type="text" class="form-control" required placeholder="Country">
                </div>
                <div class="form-group">
                  <label class="form-label">Sponsorship Commitment Level</label>
                  <select class="form-control">
                    <option>Monthly Sponsorship (1 Child)</option>
                    <option>Monthly Sponsorship (2 Children)</option>
                    <option>Annual Lump-Sum Sponsorship (1 Child)</option>
                    <option>Classroom Sponsorship (Multiple Children)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Special Inquiries or Message</label>
                  <textarea class="form-control" placeholder="Any specific questions or preferences..."></textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Submit Sponsorship Pledge</button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('sponsor.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created sponsor.html")

def create_hope_center():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hope Center for Disabilities — VWDO | Shelter, Education &amp; Vocational Care</title>
  <meta name="description" content="VWDO Hope Center for Disabilities in Sumu Robi Woreda, Afar. Serving up to 150 persons with disabilities with shelter, food, healthcare, basic education and vocational training.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('programs')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url(\'assets/img/projects/hope-center-architectural-3d.jpg\');">
      <div class="container">
        <span class="eyebrow eyebrow-terracotta">Flagship Inclusion Initiative</span>
        <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.6rem); margin-bottom: 1.25rem;">Hope Center for Disabilities</h1>
        <p style="font-size: var(--text-body-lg); max-width: 780px; color: var(--vw-ink-light);">
          A dedicated residential sanctuary providing specialized education, medical rehabilitation, nutritional care, and vocational training for persons with disabilities in Afar Regional State.
        </p>
      </div>
    </section>

    <!-- Context & Statistics -->
    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3.5rem; align-items: center;">
          <div>
            <span class="eyebrow eyebrow-green">The Need in Afar Region</span>
            <h2>Overcoming Stigma &amp; Isolation</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Official assessment data documented in VWDO's organizational profile reveals an urgent humanitarian situation:
            </p>
            <ul style="font-size: 1rem; color: var(--vw-ink-light); margin-bottom: 1.5rem; line-height: 1.7;">
              <li><strong>Afar Regional State:</strong> Out of 1,390,270 people, <strong>9,950 are persons with disabilities</strong>.</li>
              <li><strong>Zone 5:</strong> Contains <strong>1,221 PWDs</strong>, out of which <strong>1,132 live in remote rural areas</strong> with zero accessibility infrastructure.</li>
              <li><strong>Sumu Robi Woreda:</strong> Has <strong>399 identified persons with disabilities</strong> living in extreme deprivation.</li>
            </ul>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Due to rugged terrain, harsh climate, nomadic movement, and societal taboos, children with mobility, visual, and cognitive impairments are often confined to homesteads without access to schools or assistive devices. The Hope Center was conceived to restore their human dignity and rights.
            </p>
          </div>

          <div>
            <div class="hero-image-card">
              <img src="assets/img/projects/hope-center-child-afar.jpg" alt="Child in Afar hoping for Hope Center support">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- The 3 Phases -->
    <section class="bg-sand" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-gold">Development Roadmap</span>
          <h2>The 3-Phase Implementation Plan</h2>
          <p>Designed for sustainable phased delivery with international architectural and engineering partners.</p>
        </div>

        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
          
          <div class="card" style="border-top: 5px solid var(--vw-green);">
            <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.75rem;">Phase 1: Completed</span>
            <h3>Land &amp; Structural Construction</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted); margin-bottom: 1rem;">
              Land secured from regional authorities. Site grading, structural foundation, and core building envelopes initiated and constructed in partnership with Go-Design Inc. (USA).
            </p>
            <div style="font-size: 0.85rem; font-weight: 700; color: var(--vw-green); margin-top: auto;">
              ✓ Land Secured &amp; Base Structure Built
            </div>
          </div>

          <div class="card" style="border-top: 5px solid var(--vw-gold);">
            <span class="badge badge-gold" style="align-self: flex-start; margin-bottom: 0.75rem;">Phase 2: Urgently Seeking Funds</span>
            <h3>Furnishing &amp; Assistive Equipment</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted); margin-bottom: 1rem;">
              Procurement of specialized dorm beds, wheelchairs, crutches, hearing aids, tactile learning materials, physiotherapy equipment, kitchen utensils, and solar lighting systems.
            </p>
            <div style="font-size: 0.85rem; font-weight: 700; color: #B57D00; margin-top: auto;">
              ⚡ Funding Target: Equipment &amp; Furnishing
            </div>
          </div>

          <div class="card" style="border-top: 5px solid var(--vw-terracotta);">
            <span class="badge badge-terracotta" style="align-self: flex-start; margin-bottom: 0.75rem;">Phase 3: Operational Support</span>
            <h3>Running Costs &amp; Care Staff</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted); margin-bottom: 1rem;">
              Enrolling up to 150 beneficiaries (including ~100 school-aged children and 50 adults) with daily food, healthcare, special education teachers, caregivers, and vocational instructors.
            </p>
            <div style="font-size: 0.85rem; font-weight: 700; color: var(--vw-terracotta); margin-top: auto;">
              ⚡ Funding Target: Operational Sponsorship
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Architectural Rendering & Field Photos -->
    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-green">Architectural Vision</span>
          <h2>Field Progress &amp; Architectural Plans</h2>
          <p>Architectural 3D renderings and ground development photos from the project site in Sumu Robi.</p>
        </div>

        <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2rem;">
          <div class="hero-image-card">
            <img src="assets/img/projects/hope-center-architectural-3d.jpg" alt="Hope Center Architectural 3D Rendering">
          </div>
          <div style="display: flex; flex-direction: column; gap: 2rem;">
            <div class="hero-image-card" style="height: 50%;">
              <img src="assets/img/projects/hope-center-excavation.jpg" alt="Hope Center site grading with heavy machinery">
            </div>
            <div class="hero-image-card" style="height: 50%;">
              <img src="assets/img/projects/hope-center-foundation.jpg" alt="Foundation trenching at Hope Center site">
            </div>
          </div>
        </div>

        <div style="text-align: center; margin-top: 3.5rem;">
          <a href="donate.html#tab-bank" class="btn btn-primary btn-lg">Partner to Complete Phase 2 &rarr;</a>
          <a href="contact.html?type=hope-center" class="btn btn-outline btn-lg" style="margin-left: 1rem;">Request Detailed Proposal</a>
        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('hope-center.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created hope-center.html")

create_donate()
create_sponsor()
create_hope_center()
