import os
from template_helpers import get_header, get_footer

def create_where_we_work():
    header_html = get_header('programs')
    footer_html = get_footer()
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Where We Work — VWDO | Operating in Afar, Amhara &amp; Addis Ababa</title>
  <meta name="description" content="Explore VWDO's real interactive geographic map across Afar Regional State, Amhara Regional State, and Addis Ababa.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
  <!-- Leaflet CSS for Real Interactive Map -->
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
</head>
<body>
  {header_html}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/girls-dormitory-exterior.jpg');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow">Geographic Footprint</span>
        <h1>Where We Work</h1>
        <p style="max-width: 780px; margin: 0 auto;">
          Explore our field network across the rugged pastoralist terrain of Afar Regional State and the agro-pastoralist zones of Amhara Regional State, anchored by our Addis Ababa secretariat.
        </p>
      </div>
    </section>

    <!-- Real Interactive Map Section -->
    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-green">Interactive Field Map</span>
          <h2>Field Operations Map</h2>
          <p>Click on any marker below to view our active schools, water pipelines, project offices, and field centers.</p>
        </div>

        <!-- Real Leaflet Map Container -->
        <div id="vwdo-real-map" aria-label="Interactive map of VWDO project sites in Ethiopia"></div>

        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 2rem; margin-top: 2rem; font-size: 0.9rem; color: var(--vw-ink-muted);">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: #2E7D3A;"></span>
            <span><strong>Afar Hub:</strong> Komame, Asgefen, Daletiy &amp; Fentigera</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: #E7A41C;"></span>
            <span><strong>Amhara Hub:</strong> Abayatir &amp; Sefi Beret</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: #B5412B;"></span>
            <span><strong>National HQ:</strong> Addis Ababa</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Deep Dive Facility Cards -->
    <section class="bg-sand" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow eyebrow-terracotta">Field Facilities</span>
          <h2>Detailed Project Centers</h2>
        </div>

        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
          
          <div id="komame" class="card">
            <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.75rem;">Afar Regional State</span>
            <h3>Komame Town (District Capital)</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Capital city of Sumu Robi Woreda. Base of the <strong>VWDO Field Project Office</strong>. Coordinates five distinct infrastructure facilities: Komame Kindergarten, Komame High School (built by Japan Embassy), Model Girls' Boarding Dormitory, and the upcoming Hope Center for Disabilities.
            </p>
          </div>

          <div id="asgefen" class="card">
            <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.75rem;">Afar Regional State</span>
            <h3>Asgefen Kebele</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Location of <strong>Asgefen Primary School</strong>, established in 2006 to provide education following traditional regional clashes. Successfully expanded to Grade 8 level with Go-Design classroom blocks, benefiting ~650 students before government handover.
            </p>
          </div>

          <div id="daletiy" class="card">
            <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.75rem;">Afar Regional State</span>
            <h3>Daletiy &amp; Fentigera Kebeles</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Home to two lower-primary schools constructed with Embassy of Japan grants in 2013, and the landmark <strong>Daletiy Water Project</strong> funded by RURP South Korea, which supplies clean potable water to over 4,000 community members.
            </p>
          </div>

          <div id="amhara" class="card">
            <span class="badge badge-gold" style="align-self: flex-start; margin-bottom: 0.75rem;">Amhara Regional State</span>
            <h3>Abayatir &amp; Sefi Beret (North Shewa)</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Location of the church-based Compassion School (500+ pupils) built with Christian Partners in Africa (CPA), relief biscuit distribution at Sefi Beret Primary, and certified seed distribution to 700 drought-affected farmers in Kewet Woreda.
            </p>
          </div>

          <div id="addis" class="card">
            <span class="badge badge-terracotta" style="align-self: flex-start; margin-bottom: 0.75rem;">National Headquarters</span>
            <h3>Addis Ababa (Head Office)</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted);">
              Houses executive secretariat, donor compliance, finance, and consortia liaisons (CRDA, BEN-E, UEWCA, PELUM). Also hosted the targeted educational materials distribution for 150 needy students in Goro Kebele supported by Redeemer Church of St. Louis.
            </p>
          </div>

        </div>
      </div>
    </section>
  </main>

  {footer_html}

  <!-- Leaflet JS & Real Map Initialization -->
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {{
      // Initialize Leaflet map centered on Afar/Amhara corridor
      var map = L.map('vwdo-real-map', {{
        scrollWheelZoom: false
      }}).setView([10.35, 40.10], 8);

      // OpenStreetMap Tiles
      L.tileLayer('https://{{s}}.tile.openstreetmap.org/{{z}}/{{x}}/{{y}}.png', {{
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }}).addTo(map);

      // Custom Pin Markers
      var sites = [
        {{
          name: "Komame (Field Project Office &amp; High School)",
          lat: 10.450,
          lng: 40.280,
          color: "#2E7D3A",
          image: "assets/img/projects/komame-highschool-main.jpg",
          desc: "District Capital of Sumu Robi Woreda. Houses VWDO Field Project Office, Komame High School, Kindergarten, and Girls' Boarding Dormitory."
        }},
        {{
          name: "Asgefen Primary School",
          lat: 10.530,
          lng: 40.350,
          color: "#2E7D3A",
          image: "assets/img/projects/asgefen-school-exterior.jpg",
          desc: "Grade 1–8 Primary School established in 2006 benefiting ~650 pastoralist students with school feeding and classrooms."
        }},
        {{
          name: "Daletiy &amp; Fentigera (WASH &amp; Schools)",
          lat: 10.660,
          lng: 40.420,
          color: "#2E7D3A",
          image: "assets/img/projects/daletiy-water-tap-clean-water.jpg",
          desc: "Major clean water project supplying 4,000+ residents, plus two primary school buildings built with Japan Embassy grant."
        }},
        {{
          name: "Abayatir &amp; Sefi Beret (Amhara Region)",
          lat: 9.980,
          lng: 39.880,
          color: "#E7A41C",
          image: "assets/img/projects/compassion-amhara-school.jpg",
          desc: "Compassion School (500+ students) and 2016 drought relief seed distribution to 700 needy farmers in Kewet Woreda."
        }},
        {{
          name: "Addis Ababa (National Head Office)",
          lat: 9.010,
          lng: 38.760,
          color: "#B5412B",
          image: "assets/img/projects/addis-ababa-materials-goro-1.jpg",
          desc: "Executive Directorate, national donor compliance, and 150-student educational materials support in Goro Kebele."
        }}
      ];

      sites.forEach(function(s) {{
        var markerHtml = '<div style="background-color:' + s.color + '; width: 18px; height: 18px; border-radius: 50%; border: 3px solid #FFFFFF; box-shadow: 0 2px 8px rgba(0,0,0,0.4);"></div>';
        var customIcon = L.divIcon({{
          html: markerHtml,
          className: 'custom-leaflet-marker',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        }});

        var popupContent = '<div class="map-popup">' +
          '<h4>' + s.name + '</h4>' +
          '<p>' + s.desc + '</p>' +
          '<img src="' + s.image + '" alt="' + s.name + '">' +
          '</div>';

        L.marker([s.lat, s.lng], {{ icon: customIcon }})
          .addTo(map)
          .bindPopup(popupContent);
      }});
    }});
  </script>
</body>
</html>'''

    with open('where-we-work.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created where-we-work.html with real Leaflet map")

def create_resources():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Publications &amp; Resources — VWDO | Official PDF Center</title>
  <meta name="description" content="Download official VWDO documents: Organizational Profile, Project Portfolios, Website Requirement Documentation, and Annual Reports. Registered Charity No. 2177.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('resources')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/komame-highschool-library.jpg');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow">Transparency &amp; Governance</span>
        <h1>Publications &amp; Resource Center</h1>
        <p style="max-width: 780px; margin: 0 auto;">
          Access verified organizational reports, institutional profiles, strategic evaluations, and audit compliance documents.
        </p>
      </div>
    </section>

    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        
        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
          
          <div class="card" style="border-top: 4px solid var(--vw-green);">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
              <span class="badge badge-green">Organizational Profile</span>
              <span style="font-size: 0.8rem; color: var(--vw-ink-muted);">PDF · 2.5 MB</span>
            </div>
            <h3>VWDO Brief Organizational Profile</h3>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); line-height: 1.6; margin-bottom: 1.5rem;">
              Complete 15-page certified profile detailing 20-year history, 6 thematic areas, 8 strategic objectives, 8 international donors, 4 consortia, and 16 project portfolios in Afar and Amhara.
            </p>
            <div style="margin-top: auto;">
              <a href="assets/pdf/VWDO-Profile-New.pdf" download class="btn btn-green btn-sm" style="width: 100%;">
                Download Profile PDF &darr;
              </a>
            </div>
          </div>

          <div class="card" style="border-top: 4px solid var(--vw-gold);">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
              <span class="badge badge-gold">Verified Specifications</span>
              <span style="font-size: 0.8rem; color: var(--vw-ink-muted);">PDF · 400 KB</span>
            </div>
            <h3>NGO Website Requirement Form</h3>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); line-height: 1.6; margin-bottom: 1.5rem;">
              Client-confirmed requirement document specifying the 10 required modules, donation workflows, bilingual readiness, and institutional facts for vwdoafar.org.
            </p>
            <div style="margin-top: auto;">
              <a href="assets/pdf/VWDO-Requirement-Form.pdf" download class="btn btn-primary btn-sm" style="width: 100%;">
                Download Requirement Form &darr;
              </a>
            </div>
          </div>

          <div class="card" style="border-top: 4px solid var(--vw-terracotta);">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
              <span class="badge badge-terracotta">Full Documentation</span>
              <span style="font-size: 0.8rem; color: var(--vw-ink-muted);">PDF · 12.8 MB</span>
            </div>
            <h3>VWDO Website Documentation v2.0</h3>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); line-height: 1.6; margin-bottom: 1.5rem;">
              Comprehensive build documentation, design tokens, component architecture, Fact Bank, and Joomla port brief prepared by Zebra Digital Solution.
            </p>
            <div style="margin-top: auto;">
              <a href="assets/pdf/VWDO-Website-Documentation.pdf" download class="btn btn-outline btn-sm" style="width: 100%;">
                Download Technical Spec &darr;
              </a>
            </div>
          </div>

        </div>

        <div style="margin-top: 4rem; padding: 2.5rem; background: var(--vw-sand); border-radius: var(--radius-lg); text-align: center;">
          <h3 style="margin-bottom: 0.75rem;">Annual Financial &amp; Audit Reports</h3>
          <p style="max-width: 650px; margin: 0 auto 1.5rem auto; font-size: 0.95rem; color: var(--vw-ink-light);">
            In strict compliance with the Federal Charities and Societies Agency, annual external audited balance sheets and program evaluations are open to accredited partners and government ministries.
          </p>
          <a href="contact.html?type=audit" class="btn btn-green">Request Certified Audit Copies</a>
        </div>

      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('resources.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created resources.html with hero image")

def create_gallery():
    photos = [
        ("assets/img/projects/hero-afar-children.jpg", "Afar pastoralist children enrolled in VWDO education programs", "education"),
        ("assets/img/projects/komame-kg-children.jpg", "Komame Kindergarten students in uniform", "education"),
        ("assets/img/projects/asgefen-school-exterior.jpg", "Asgefen Primary School block constructed by VWDO", "schools"),
        ("assets/img/projects/asgefen-students-yard.jpg", "Asgefen students gathered in school compound", "schools"),
        ("assets/img/projects/asgefen-classroom.jpg", "Classroom learning session at Asgefen Primary School", "schools"),
        ("assets/img/projects/komame-highschool-main.jpg", "Komame High School built with Embassy of Japan grant", "schools"),
        ("assets/img/projects/komame-highschool-library.jpg", "Library shelves at Komame High School", "schools"),
        ("assets/img/projects/girls-dormitory-exterior.jpg", "Model Girls Boarding Dormitory in Komame town", "dormitory"),
        ("assets/img/projects/girls-dormitory-interior.jpg", "Dormitory living quarters for pastoralist female students", "dormitory"),
        ("assets/img/projects/girls-dormitory-graduates.jpg", "Girls dormitory students advancing to university prep", "dormitory"),
        ("assets/img/projects/daletiy-water-tap-clean-water.jpg", "Daletiy clean water tap benefiting 4,000+ residents", "water"),
        ("assets/img/projects/daletiy-water-pipes.jpg", "Water pipeline pipes delivered to Daletiy project site", "water"),
        ("assets/img/projects/daletiy-water-installation.jpg", "Technicians assembling pipeline junction at Daletiy", "water"),
        ("assets/img/projects/school-farm-irrigation.jpg", "School farm irrigation canal supporting school feeding", "farm"),
        ("assets/img/projects/school-farm-crops.jpg", "Lush agro-ecological crop demonstration plot", "farm"),
        ("assets/img/projects/seed-distribution-700-farmers-1.jpg", "Distributing certified drought seeds to 700 farmers", "relief"),
        ("assets/img/projects/relief-food-komame-kg-1.jpg", "Drought relief food distribution for Komame KG families", "relief"),
        ("assets/img/projects/relief-oil-distribution.jpg", "Emergency cooking oil provisions during El Niño drought", "relief"),
        ("assets/img/projects/relief-biscuit-sefi-beret-1.jpg", "High-energy biscuit distribution at Sefi Beret Primary", "relief"),
        ("assets/img/projects/hope-center-architectural-3d.jpg", "Architectural 3D concept of Hope Center for Disabilities", "hope"),
        ("assets/img/projects/hope-center-excavation.jpg", "Site excavation work for Hope Center in Sumu Robi", "hope"),
        ("assets/img/projects/cssp-girls-education-british-council.jpg", "Girls participating in British Council CSSP training", "dormitory"),
        ("assets/img/projects/cssp-capacity-building.jpg", "Community awareness workshop on girls education rights", "community"),
        ("assets/img/projects/great-running-afar-donors-1.jpg", "Great Running in Afar event with international visitors", "community"),
        ("assets/img/projects/great-running-afar-donors-2.jpg", "Youth runner in the Afar community running event", "community"),
        ("assets/img/projects/global-action-week-gaw-1.jpg", "Global Action Week (GAW) celebration for Education for All", "community"),
        ("assets/img/projects/district-football-club-1.jpg", "District level youth football club sponsored with sports kit", "sports")
    ]

    items_html = ""
    for path, caption, cat in photos:
        items_html += f'''
        <div class="project-card" data-category="{cat}" style="overflow: hidden;">
          <a href="{path}" data-lightbox="gallery" data-caption="{caption}" style="display: block; height: 240px; overflow: hidden;">
            <img src="{path}" alt="{caption}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease;">
          </a>
          <div style="padding: 1rem; font-size: 0.85rem; color: var(--vw-ink-light); line-height: 1.45;">
            {caption}
          </div>
        </div>
        '''

    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Photo &amp; Media Gallery — VWDO | Authentic Field Imagery</title>
  <meta name="description" content="View genuine photographic records of VWDO's work in Afar and Amhara: schools, water projects, girls boarding dormitory, and relief feeding.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('programs')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/global-action-week-gaw-1.jpg');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow">Authentic Field Documentation</span>
        <h1>Photo &amp; Field Gallery</h1>
        <p style="max-width: 780px; margin: 0 auto;">
          Every image below captures verified community activities, school construction, water projects, and relief efforts conducted by VWDO.
        </p>
      </div>
    </section>

    <section class="bg-cloud" style="padding: 3.5rem 0 6rem 0;">
      <div class="container">
        
        <div class="filter-bar" role="toolbar">
          <button class="filter-btn active" data-filter="all">All Photos (27)</button>
          <button class="filter-btn" data-filter="schools">Schools &amp; Classrooms</button>
          <button class="filter-btn" data-filter="dormitory">Girls Dormitory</button>
          <button class="filter-btn" data-filter="water">Water Projects</button>
          <button class="filter-btn" data-filter="farm">School Farm &amp; Crops</button>
          <button class="filter-btn" data-filter="relief">Relief &amp; Seed Support</button>
          <button class="filter-btn" data-filter="community">Community &amp; Sports</button>
        </div>

        <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));">
          {items_html}
        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('gallery.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created gallery.html with hero image")

def create_get_involved():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Get Involved — VWDO | Volunteer, Careers &amp; Procurement Tenders</title>
  <meta name="description" content="Explore opportunities to volunteer with VWDO, apply for professional vacancies, or participate in procurement bids and tenders.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('get-involved')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/great-running-afar-donors-1.jpg');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow">Community &amp; Career Hub</span>
        <h1>Get Involved with VWDO</h1>
        <p style="max-width: 780px; margin: 0 auto;">
          Join our mission through volunteer service, professional field careers, or transparent commercial procurement tenders.
        </p>
      </div>
    </section>

    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        
        <div id="volunteer" style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-bottom: 5rem; align-items: flex-start;">
          <div>
            <span class="eyebrow eyebrow-green">Volunteer Program</span>
            <h2>Offer Your Skills in the Field</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              VWDO welcomes dedicated volunteers in education pedagogy, healthcare, special-needs education, civil engineering, water sanitation, and grant writing. Volunteers work alongside our local staff in Addis Ababa or at the Komame field project site.
            </p>
            <div style="background: var(--vw-sand); padding: 1.5rem; border-radius: var(--radius-md); margin-top: 1.5rem;">
              <strong>Key Volunteer Skill Needs:</strong>
              <ul style="margin: 0.75rem 0 0 1.25rem; font-size: 0.95rem; color: var(--vw-ink-light);">
                <li>Specialized Education for Children with Disabilities</li>
                <li>Pedagogical Mentoring for Rural Primary Teachers</li>
                <li>Solar Water Pump Maintenance &amp; Plumbing</li>
                <li>Digital Literacy &amp; High School Computer Training</li>
              </ul>
            </div>
          </div>

          <div class="form-box">
            <h3 style="margin-bottom: 0.5rem;">Volunteer Application</h3>
            <p style="font-size: 0.88rem; color: var(--vw-ink-muted); margin-bottom: 1.5rem;">
              Submit your profile and availability. We will review your qualifications and reach out.
            </p>
            <form>
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input type="text" class="form-control" required placeholder="Your Full Name">
              </div>
              <div class="form-group">
                <label class="form-label">Email Address *</label>
                <input type="email" class="form-control" required placeholder="contact@example.com">
              </div>
              <div class="form-group">
                <label class="form-label">Phone Number *</label>
                <input type="tel" class="form-control" required placeholder="+251 ...">
              </div>
              <div class="form-group">
                <label class="form-label">Professional Background / Skills</label>
                <input type="text" class="form-control" placeholder="e.g. Teaching, Health, Engineering">
              </div>
              <div class="form-group">
                <label class="form-label">Availability &amp; Motivation</label>
                <textarea class="form-control" placeholder="When are you available and why do you wish to volunteer?"></textarea>
              </div>
              <button type="submit" class="btn btn-green" style="width: 100%;">Submit Volunteer Application</button>
            </form>
          </div>
        </div>

        <div id="vacancies" style="padding-top: 3rem; border-top: 1px solid var(--vw-line); margin-bottom: 5rem;">
          <div class="section-header">
            <span class="eyebrow eyebrow-gold">Career Opportunities</span>
            <h2>Current Vacancies</h2>
            <p>Committed to equal opportunity, non-discrimination, and child safeguarding standards.</p>
          </div>

          <div style="background: var(--vw-sand-light); border: 1.5px dashed var(--vw-line); border-radius: var(--radius-lg); padding: 3rem; text-align: center; max-width: 680px; margin: 0 auto;">
            <div style="font-size: 2.5rem; margin-bottom: 1rem;">💼</div>
            <h4>No Active Openings at Present</h4>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted); margin-bottom: 1.5rem;">
              There are currently no open recruitment positions. You may register your CV with our HR department for future project openings in Afar and Addis Ababa.
            </p>
            <a href="mailto:voicewdo@gmail.com?subject=Talent%20Pool%20CV%20Submission" class="btn btn-outline btn-sm">
              Email CV to voicewdo@gmail.com
            </a>
          </div>
        </div>

        <div id="tenders" style="padding-top: 3rem; border-top: 1px solid var(--vw-line);">
          <div class="section-header">
            <span class="eyebrow eyebrow-terracotta">Procurement &amp; Bids</span>
            <h2>Tenders, RFP &amp; Expressions of Interest</h2>
            <p>VWDO upholds competitive, transparent procurement protocols for all donor-funded purchases.</p>
          </div>

          <div class="card" style="max-width: 780px; margin: 0 auto; padding: 2.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
              <span class="badge badge-gold">Upcoming Notice</span>
              <span style="font-size: 0.85rem; color: var(--vw-ink-muted);">Ref: VWDO-TND-2026/01</span>
            </div>
            <h3>Hope Center Phase 2 Furnishing &amp; Equipment Procurement</h3>
            <p style="font-size: 0.95rem; color: var(--vw-ink-muted); line-height: 1.6; margin-bottom: 1.5rem;">
              Notice of upcoming invitation to bid for licensed suppliers of specialized assistive devices (wheelchairs, orthopedic beds) and solar power inverter packages for the Hope Center in Sumu Robi Woreda.
            </p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--vw-line); padding-top: 1rem; font-size: 0.85rem; color: var(--vw-ink-light); flex-wrap: wrap; gap: 1rem;">
              <span><strong>Status:</strong> Terms of Reference (ToR) in Preparation</span>
              <a href="contact.html?type=tender" class="btn btn-outline btn-sm">Inquire with Procurement Unit</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('get-involved.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created get-involved.html with hero image")

def create_contact():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Us — VWDO | Executive Directorate &amp; Offices</title>
  <meta name="description" content="Contact Voice of Wilderness Developmental Organization (VWDO). Executive Director Beletew Mengesha, telephone +251-911-69 55 75, email voicewdo@gmail.com.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('contact')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/cssp-capacity-building.jpg');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow">Reach Our Secretariat</span>
        <h1>Contact VWDO</h1>
        <p style="max-width: 780px; margin: 0 auto;">
          Connect directly with our leadership, field coordination teams, and partnership officers.
        </p>
      </div>
    </section>

    <section class="bg-cloud" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 4rem; align-items: flex-start;">
          
          <div>
            <span class="eyebrow eyebrow-terracotta">Official Contacts</span>
            <h2>Direct Communications</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light); margin-bottom: 2rem;">
              We welcome institutional inquiries from donors, embassies, researchers, church partners, and prospective volunteers.
            </p>

            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
              
              <div class="card" style="padding: 1.75rem;">
                <span class="badge badge-green" style="align-self: flex-start; margin-bottom: 0.5rem;">Executive Directorate</span>
                <h4 style="margin-bottom: 0.25rem;">Beletew Mengesha</h4>
                <p style="color: var(--vw-green); font-weight: 600; font-size: 0.9rem; margin-bottom: 0.75rem;">Executive Director &amp; Founder</p>
                <div style="font-size: 0.9rem; color: var(--vw-ink-light); line-height: 1.6;">
                  <strong>Telephone:</strong> +251 -911-69 55 75<br>
                  <strong>Official Email:</strong> <a href="mailto:voicewdo@gmail.com" style="color: var(--vw-green); text-decoration: underline;">voicewdo@gmail.com</a>
                </div>
              </div>

              <div class="card" style="padding: 1.75rem;">
                <span class="badge badge-gold" style="align-self: flex-start; margin-bottom: 0.5rem;">National Head Office</span>
                <h4 style="margin-bottom: 0.25rem;">Addis Ababa Secretariat</h4>
                <div style="font-size: 0.9rem; color: var(--vw-ink-light); line-height: 1.6;">
                  Addis Ababa, Ethiopia<br>
                  Ethiopian Resident Charity Reg. No. 2177
                </div>
              </div>

              <div class="card" style="padding: 1.75rem;">
                <span class="badge badge-terracotta" style="align-self: flex-start; margin-bottom: 0.5rem;">Regional Operations</span>
                <h4 style="margin-bottom: 0.25rem;">Komame Project Office</h4>
                <div style="font-size: 0.9rem; color: var(--vw-ink-light); line-height: 1.6;">
                  Komame Town, Sumu Robi Woreda<br>
                  Afar National Regional State, Ethiopia
                </div>
              </div>

            </div>
          </div>

          <div>
            <div class="form-box">
              <span class="badge badge-green" style="margin-bottom: 0.75rem;">Inquiry Form</span>
              <h3 style="margin-bottom: 0.5rem;">Send a Message</h3>
              <p style="font-size: 0.88rem; color: var(--vw-ink-muted); margin-bottom: 1.5rem;">
                Your message will be routed directly to the Executive Director's office.
              </p>

              <form>
                <div class="form-group">
                  <label class="form-label">Full Name or Organization *</label>
                  <input type="text" class="form-control" required placeholder="Your Name or Organization">
                </div>
                <div class="form-group">
                  <label class="form-label">Email Address *</label>
                  <input type="email" class="form-control" required placeholder="your.email@example.com">
                </div>
                <div class="form-group">
                  <label class="form-label">Telephone Number</label>
                  <input type="tel" class="form-control" placeholder="+251 ... or International">
                </div>
                <div class="form-group">
                  <label class="form-label">Inquiry Topic *</label>
                  <select class="form-control">
                    <option>Donor / Institutional Partnership</option>
                    <option>Hope Center for Disability Funding</option>
                    <option>Child Sponsorship Inquiry</option>
                    <option>Volunteer Application</option>
                    <option>Media, Research or Academic Request</option>
                    <option>General Information</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Message *</label>
                  <textarea class="form-control" required placeholder="Write your message here..."></textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Transmit Message to VWDO</button>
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

    with open('contact.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created contact.html with hero image")

create_where_we_work()
create_resources()
create_gallery()
create_get_involved()
create_contact()
