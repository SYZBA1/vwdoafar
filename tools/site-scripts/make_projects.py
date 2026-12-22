import os
from template_helpers import get_header, get_footer

def create_projects():
    projects_data = [
        {
            "id": "asgefen",
            "title": "Asgefen Primary School",
            "category": "education afar",
            "status": "Completed (Handed to Government)",
            "status_badge": "badge-green",
            "location": "Asgefen Kebele, Sumu Robi Woreda, Afar",
            "donor": "Supported by IDRB-Ethiopia (US) & CPA-UK",
            "year": "Established 2006 (c. 2021 update)",
            "image": "assets/img/projects/asgefen-school-exterior.jpg",
            "desc": "Built to serve children of marginalized pastoralist society. Reached Grade 8 level benefiting ~650 students with full classrooms, educational materials, and school feeding. Now successfully handed over to the government."
        },
        {
            "id": "komame-kg",
            "title": "Komame Kindergarten",
            "category": "education afar seeking",
            "status": "Seeking Partner to Reopen",
            "status_badge": "badge-gold",
            "location": "Komame Town, Sumu Robi Woreda, Afar",
            "donor": "Founded 2004; looking for funding partner",
            "year": "2004–Present (Over 1,600 Graduates)",
            "image": "assets/img/projects/komame-kg-children.jpg",
            "desc": "First VWDO project that created initial early childhood access in a district with no prior school. Over 1,600 children graduated into primary education. Currently seeking funding partners to resume operations."
        },
        {
            "id": "girls-dormitory",
            "title": "Model Girls' Boarding Dormitory",
            "category": "education women afar ongoing",
            "status": "Ongoing Operational",
            "status_badge": "badge-green",
            "location": "Komame Town, Afar Region",
            "donor": "Embassy of Japan (Built 2012), Finland Embassy & CPA-UK",
            "year": "2012–Present (85+ to University)",
            "image": "assets/img/projects/girls-dormitory-exterior.jpg",
            "desc": "First and model girls' boarding dormitory in Sumu Robi Woreda. Hosts female students through Grade 10 with feeding, clothing, sanitary supplies, academic tutoring and mentoring. Over 85 girls have advanced to university."
        },
        {
            "id": "komame-highschool",
            "title": "Komame High School",
            "category": "education afar",
            "status": "Completed (Handed to Government)",
            "status_badge": "badge-green",
            "location": "Komame Town, Afar Region",
            "donor": "Constructed with grant from Embassy of Japan",
            "year": "Built in 2012",
            "image": "assets/img/projects/komame-highschool-main.jpg",
            "desc": "First secondary school in the district, complete with furnished classrooms, library blocks, and sanitary latrines. Handed over to regional government education bureau to serve secondary students across the woreda."
        },
        {
            "id": "daletiy-water",
            "title": "Daletiy Clean Water Project",
            "category": "water afar",
            "status": "Completed & Serving Community",
            "status_badge": "badge-green",
            "location": "Daletiy Kebele, Afar Region",
            "donor": "Supported by Reach Unreached People (RURP, South Korea)",
            "year": "Implemented c. 2015",
            "image": "assets/img/projects/daletiy-water-tap-clean-water.jpg",
            "desc": "Water supply project providing potable piped water to Daletiy primary school children and over 4,000 pastoralist community members, drastically reducing waterborne illness and women's trek distances."
        },
        {
            "id": "hope-center",
            "title": "Hope Center for Disabilities",
            "category": "disability afar seeking ongoing",
            "status": "Phase 1 Complete / Phase 2 Seeking Funds",
            "status_badge": "badge-gold",
            "location": "Sumu Robi Woreda, Zone 5, Afar",
            "donor": "Partnered with Go-Design Inc. (Phase 1)",
            "year": "Under Active Development",
            "image": "assets/img/projects/hope-center-architectural-3d.jpg",
            "desc": "Land secured and Phase 1 construction underway. Designed to provide shelter, nutrition, healthcare, and vocational skills to up to 150 persons with disabilities. Urgently seeking partners for furnishing and operations."
        },
        {
            "id": "compassion-amhara",
            "title": "Compassion School in Abayatir",
            "category": "education amhara",
            "status": "Completed & Handed Over",
            "status_badge": "badge-green",
            "location": "Abayatir, North Shewa, Amhara Region",
            "donor": "Funded by CPA (UK) & Full Gospel Church",
            "year": "Benefiting ~500 Students",
            "image": "assets/img/projects/compassion-amhara-school.jpg",
            "desc": "Constructed for community compassion and church collaboration in North Shewa Zone. Benefiting approximately 500 children from poorest households with ongoing educational and nutritional support."
        },
        {
            "id": "additional-classrooms",
            "title": "Additional Classroom Blocks",
            "category": "education afar",
            "status": "Completed",
            "status_badge": "badge-green",
            "location": "Komame KG, Asgefen & Komame High School",
            "donor": "Supported by Go-Design Inc. (USA)",
            "year": "c. 2014",
            "image": "assets/img/projects/additional-classrooms-go-design.jpg",
            "desc": "Three separate blocks of modern, well-ventilated classrooms built across three school compounds to resolve classroom overcrowding and accommodate growing student intake."
        },
        {
            "id": "daletiy-fentigera",
            "title": "Daletiy & Fentigera First Cycle Schools",
            "category": "education afar",
            "status": "Completed",
            "status_badge": "badge-green",
            "location": "Delety & Fetigera Kebeles, Sumu Robi, Afar",
            "donor": "Funded by Embassy of Japan in Ethiopia",
            "year": "Built in 2013",
            "image": "assets/img/projects/daletiy-school.jpg",
            "desc": "Two primary school buildings serving over 500 pastoralist children in remote kebeles, ensuring children do not have to migrate long distances to access lower primary education."
        },
        {
            "id": "cssp-girls",
            "title": "CSSP Girls' Education Project",
            "category": "education women afar",
            "status": "Completed Phase",
            "status_badge": "badge-green",
            "location": "4 Selected Primary Schools, Afar",
            "donor": "Funded by British Council (CSSP)",
            "year": "c. 2014–2016",
            "image": "assets/img/projects/cssp-girls-education-british-council.jpg",
            "desc": "Innovative direct grant providing tutorial services, mentoring, and gender-sensitive pedagogy training for teachers across four primary schools to retain marginalized girls in school."
        },
        {
            "id": "seed-distribution",
            "title": "Seed Distribution for 700 Needy Farmers",
            "category": "livelihood amhara",
            "status": "Completed Relief & Recovery",
            "status_badge": "badge-green",
            "location": "Kewet Woreda, Semen Shewa, Amhara",
            "donor": "Financial assistance from CPA-UK",
            "year": "2016 Drought Relief Response",
            "image": "assets/img/projects/seed-distribution-700-farmers-1.jpg",
            "desc": "Provided certified crop seeds for 700 vulnerable farming households following severe El Niño drought, allowing families to restore their agricultural livelihoods and avert famine."
        },
        {
            "id": "school-farm",
            "title": "Irrigation School Farm Project",
            "category": "livelihood afar ongoing",
            "status": "Active / Educational",
            "status_badge": "badge-green",
            "location": "Sumu Robi Woreda, Afar",
            "donor": "VWDO Community Initiative",
            "year": "Ongoing",
            "image": "assets/img/projects/school-farm-irrigation.jpg",
            "desc": "Small-scale irrigation farming initiative designed to enrich the daily school feeding program with fresh vegetables while teaching pastoralist students modern farming methods."
        },
        {
            "id": "drought-relief",
            "title": "El Niño Drought Food & Biscuit Relief",
            "category": "livelihood afar amhara",
            "status": "Completed Humanitarian Response",
            "status_badge": "badge-green",
            "location": "Komame KG (Afar) & Sefi Beret (Amhara)",
            "donor": "Partnered with Go-Design Inc. & CPA-UK",
            "year": "May–June 2016",
            "image": "assets/img/projects/relief-food-komame-kg-1.jpg",
            "desc": "Emergency nutritional intervention distributing food items, edible oil, and fortified biscuits to prevent school dropouts and child malnourishment during catastrophic regional drought."
        },
        {
            "id": "child-sponsorship-prog",
            "title": "Orphan & Vulnerable Child Sponsorship",
            "category": "education afar seeking ongoing",
            "status": "Ongoing & Expanding",
            "status_badge": "badge-gold",
            "location": "Sumu Robi Woreda, Afar Region",
            "donor": "Individual & Faith-Based Sponsors",
            "year": "Active Program",
            "image": "assets/img/projects/child-sponsorship-1.jpg",
            "desc": "Financial and material support covering monthly educational accommodations, clothing, school uniforms, and health check-ups for orphaned pastoralist children."
        },
        {
            "id": "materials-goro",
            "title": "150 Students Educational Supplies Support",
            "category": "education addis",
            "status": "Completed Community Grant",
            "status_badge": "badge-green",
            "location": "Goro Kebele, Addis Ababa",
            "donor": "Supported by Redeemer Church of St. Louis (USA)",
            "year": "Targeted Assistance",
            "image": "assets/img/projects/addis-ababa-materials-goro-1.jpg",
            "desc": "Distribution of comprehensive school bags, textbooks, notebooks, and learning supplies to 150 underprivileged urban students to foster educational persistence."
        },
        {
            "id": "melkajeba-farm",
            "title": "Melkajeba Small Irrigation Climate Farm",
            "category": "livelihood afar seeking",
            "status": "Proposal Ready / Seeking Partner",
            "status_badge": "badge-gold",
            "location": "Melkajeba, Sumu Robi District, Afar",
            "donor": "Prepared following ITP Sweden Training",
            "year": "Future Strategic Need",
            "image": "assets/img/projects/school-farm-crops.jpg",
            "desc": "Climate-resilient agriculture project based on comprehensive livelihood assessments. Designed to demonstrate sustainable irrigation techniques for agro-pastoralists facing erratic rainfall."
        }
    ]

    cards_html = ""
    for p in projects_data:
        cards_html += f'''
        <div class="project-card" data-category="{p['category']}">
          <div class="project-card-image">
            <img src="{p['image']}" alt="{p['title']}" loading="lazy">
            <span class="badge {p['status_badge']} project-card-status">{p['status']}</span>
          </div>
          <div class="project-card-body">
            <div class="project-meta">
              <span>📍 {p['location']}</span>
              <span>📅 {p['year']}</span>
            </div>
            <h3 style="font-size: 1.25rem; margin-bottom: 0.65rem;">{p['title']}</h3>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              {p['desc']}
            </p>
            <div style="margin-top: auto; padding-top: 0.85rem; border-top: 1px solid var(--vw-line); font-size: 0.8rem; color: var(--vw-green); font-weight: 600;">
              {p['donor']}
            </div>
          </div>
        </div>
        '''

    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Projects Portfolio — VWDO | Verified Impact &amp; Case Studies</title>
  <meta name="description" content="Browse VWDO's portfolio of completed and ongoing development projects across Afar and Amhara: schools, water pipelines, girls dormitory and drought relief.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('projects')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/komame-kg-children.jpg');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow eyebrow-green">Verified Field Portfolio</span>
        <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.6rem); margin-bottom: 1.25rem;">Projects Portfolio &amp; Case Studies</h1>
        <p style="font-size: var(--text-body-lg); max-width: 780px; margin: 0 auto; color: var(--vw-ink-light);">
          Every project below reflects documented interventions executed by VWDO with bilateral embassies, international NGOs, and community leadership.
        </p>
      </div>
    </section>

    <section class="bg-cloud" style="padding: 3.5rem 0 6rem 0;">
      <div class="container">
        <!-- Interactive Filter Bar -->
        <div class="filter-bar" role="toolbar" aria-label="Filter Projects">
          <button class="filter-btn active" data-filter="all">All Projects (16)</button>
          <button class="filter-btn" data-filter="education">Education</button>
          <button class="filter-btn" data-filter="women">Women &amp; Girls</button>
          <button class="filter-btn" data-filter="water">Water (WASH)</button>
          <button class="filter-btn" data-filter="livelihood">Livelihood &amp; Relief</button>
          <button class="filter-btn" data-filter="disability">Disability Care</button>
          <button class="filter-btn" data-filter="seeking">Seeking Funding</button>
          <button class="filter-btn" data-filter="afar">Afar Region</button>
          <button class="filter-btn" data-filter="amhara">Amhara Region</button>
        </div>

        <!-- Project Cards Grid -->
        <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));">
          {cards_html}
        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('projects.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created projects.html")

create_projects()
