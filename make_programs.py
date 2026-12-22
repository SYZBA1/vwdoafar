import os
from template_helpers import get_header, get_footer

def create_programs():
    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thematic Programs — VWDO | Integrated Community Empowerment</title>
  <meta name="description" content="Explore VWDO's 8 core thematic development programs across education, disability, women empowerment, clean water, climate adaptation and food security in Afar.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('programs')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/asgefen-school-exterior.jpg');">
      <div class="container">
        <span class="eyebrow eyebrow-green">What We Do</span>
        <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.6rem); margin-bottom: 1.25rem;">Our 8 Thematic Programs</h1>
        <p style="font-size: var(--text-body-lg); max-width: 780px; color: var(--vw-ink-light);">
          VWDO addresses the multifaceted challenges of pastoralist and agro-pastoralist communities through integrated interventions that protect vulnerable lives and foster self-reliance.
        </p>
      </div>
    </section>

    <!-- Program 1: Education -->
    <section id="education" class="bg-cloud" style="padding: var(--section-pad-y) 0; border-bottom: 1px solid var(--vw-line);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div>
            <span class="badge badge-green" style="margin-bottom: 1rem;">Core Program 1</span>
            <h2>Access to Quality Education</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Marginalized pastoralist children in Afar face severe obstacles in accessing schooling due to geographical remoteness and nomadic livelihoods. VWDO constructs schools from early childhood through secondary education, ensuring pastoralist children have safe, proximate learning environments.
            </p>
            <ul style="color: var(--vw-ink-light); margin-bottom: 1.5rem;">
              <li><strong>5 Schools Built:</strong> Kindergarten, primary schools, classroom expansions, and Komame High School.</li>
              <li><strong>Daily School Feeding &amp; Materials:</strong> School uniforms, exercise books, stationery and nutritious lunches to prevent dropouts.</li>
              <li><strong>Model Kindergarten:</strong> 1,600+ children graduated and transitioned into elementary education.</li>
            </ul>
            <a href="projects.html?category=education" class="btn btn-green">View Education Projects &rarr;</a>
          </div>
          <div>
            <div class="hero-image-card">
              <img src="assets/img/projects/komame-highschool-main.jpg" alt="Komame High School in Afar">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program 2: Disability (Hope Center) -->
    <section id="disability" class="bg-sand-light" style="padding: var(--section-pad-y) 0; border-bottom: 1px solid var(--vw-line);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div style="order: 2;">
            <span class="badge badge-terracotta" style="margin-bottom: 1rem;">Core Program 2</span>
            <h2>Access to Education &amp; Care for Disabilities</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              In Afar Region, out of ~1.39 million people, 9,950 are persons with disabilities (PWDs). In Zone 5 alone there are 1,221 PWDs (1,132 in rural areas), with 399 PWDs in Sumu Robi Woreda. Due to traditional stigma and absence of infrastructure, they face extreme marginalization.
            </p>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              VWDO initiated the <strong>Hope Center for Disabilities</strong> designed to accommodate up to 150 PWDs with shelter, food, healthcare, specialized basic education, and vocational skills training.
            </p>
            <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
              <a href="hope-center.html" class="btn btn-primary">Hope Center Details &rarr;</a>
              <a href="donate.html#hope-center" class="btn btn-outline">Support Construction</a>
            </div>
          </div>
          <div style="order: 1;">
            <div class="hero-image-card">
              <img src="assets/img/projects/hope-center-child-afar.jpg" alt="Child in Afar hoping for Hope Center services">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program 3: Women Empowerment -->
    <section id="women-empowerment" class="bg-cloud" style="padding: var(--section-pad-y) 0; border-bottom: 1px solid var(--vw-line);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div>
            <span class="badge badge-gold" style="margin-bottom: 1rem;">Core Program 3</span>
            <h2>Women &amp; Girls Empowerment</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Harmful traditional practices, early marriage, and heavy domestic burdens historically impeded girls from secondary and tertiary education. VWDO constructed the first-ever <strong>Model Girls' Boarding Dormitory</strong> in Sumu Robi Woreda, providing complete boarding, meals, clothes, sanitary pads, mentoring, and academic tutoring.
            </p>
            <ul style="color: var(--vw-ink-light); margin-bottom: 1.5rem;">
              <li><strong>Academic Success:</strong> 85+ girls advanced from the dormitory to attend national universities.</li>
              <li><strong>British Council CSSP:</strong> Gender-sensitive pedagogy and direct assistance in 4 primary schools.</li>
              <li><strong>Women IGA:</strong> Seed revolving funds and business training for female-headed households.</li>
            </ul>
            <a href="projects.html?category=women" class="btn btn-green">See Women Empowerment &rarr;</a>
          </div>
          <div>
            <div class="hero-image-card">
              <img src="assets/img/projects/girls-dormitory-graduates.jpg" alt="Girls Boarding Dormitory graduates in Afar">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program 4: WASH -->
    <section id="wash" class="bg-sand-light" style="padding: var(--section-pad-y) 0; border-bottom: 1px solid var(--vw-line);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div style="order: 2;">
            <span class="badge badge-green" style="margin-bottom: 1rem;">Core Program 4</span>
            <h2>Water &amp; Sanitation (WASH)</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Clean potable water is the foundation of life and education in arid Afar. VWDO partnered with Reach Unreached People (RURP Korea) to build the Daletiy Water Project, delivering high-volume clean water through distribution networks.
            </p>
            <ul style="color: var(--vw-ink-light); margin-bottom: 1.5rem;">
              <li><strong>4,000+ Community Beneficiaries:</strong> Providing safe drinking water for Daletiy school pupils and surrounding pastoralist clans.</li>
              <li><strong>Health Transformation:</strong> Dramatic drop in waterborne diseases among children and reduced walking distances for women.</li>
            </ul>
            <a href="projects.html?category=water" class="btn btn-green">View Water Projects &rarr;</a>
          </div>
          <div style="order: 1;">
            <div class="hero-image-card">
              <img src="assets/img/projects/daletiy-water-tap-clean-water.jpg" alt="Daletiy clean water tap installation">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program 5: Food Security & Livelihood -->
    <section id="food-security" class="bg-cloud" style="padding: var(--section-pad-y) 0; border-bottom: 1px solid var(--vw-line);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div>
            <span class="badge badge-gold" style="margin-bottom: 1rem;">Core Program 5</span>
            <h2>Food Security &amp; Livelihood Promotion</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Recurrent droughts driven by El Niño threaten pastoralist cattle and agro-pastoral crops. VWDO introduces small-scale irrigation, seed distributions, and agro-ecological techniques to safeguard household resilience.
            </p>
            <ul style="color: var(--vw-ink-light); margin-bottom: 1.5rem;">
              <li><strong>Seed Distribution:</strong> 700 vulnerable farmers in Kewet Woreda provided drought-tolerant seeds in collaboration with CPA-UK.</li>
              <li><strong>School Farm Project:</strong> Irrigation farm producing fresh vegetables to enrich school feeding programs and teach farming techniques.</li>
              <li><strong>Drought Emergency Relief:</strong> Direct food and cooking oil distribution during critical periods.</li>
            </ul>
            <a href="projects.html?category=livelihood" class="btn btn-green">See Livelihood Work &rarr;</a>
          </div>
          <div>
            <div class="hero-image-card">
              <img src="assets/img/projects/seed-distribution-700-farmers-1.jpg" alt="Seed distribution to 700 farmers">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program 6: Environmental Protection & Agro-ecology -->
    <section id="environment" class="bg-sand-light" style="padding: var(--section-pad-y) 0; border-bottom: 1px solid var(--vw-line);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div style="order: 2;">
            <span class="badge badge-green" style="margin-bottom: 1rem;">Core Program 6</span>
            <h2>Environmental Protection &amp; Agro-ecology</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Through our active consortium membership with <strong>PELUM Ethiopia</strong>, VWDO trains local farmers in agro-ecological principles, organic compost preparation, natural biopesticides, and tree planting to restore soil fertility and combat desert encroachment.
            </p>
            <a href="contact.html?type=environment" class="btn btn-outline">Collaborate on Ecology</a>
          </div>
          <div style="order: 1;">
            <div class="hero-image-card">
              <img src="assets/img/projects/school-farm-crops.jpg" alt="Agro-ecological crops and farming">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program 7: Climate Change Adaptation (Melkajeba Farm) -->
    <section id="climate" class="bg-cloud" style="padding: var(--section-pad-y) 0; border-bottom: 1px solid var(--vw-line);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div>
            <span class="badge badge-terracotta" style="margin-bottom: 1rem;">Core Program 7</span>
            <h2>Climate Change Mitigation &amp; Adaptation</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              Following specialized International Training Program (ITP) in Sweden on climate change mitigation and adaptation, VWDO conducted a comprehensive assessment on pastoral and agro-pastoral livelihood options in Sumu Robi district.
            </p>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              <strong>Future Strategic Project:</strong> The <strong>Melkajeba Small Irrigation Farm</strong> is designed as a climate-resilient agricultural demonstration zone to equip pastoralists with climate-proof irrigation techniques. Seeking implementation partners.
            </p>
            <a href="donate.html#climate-need" class="btn btn-primary">Partner for Melkajeba Farm &rarr;</a>
          </div>
          <div>
            <div class="hero-image-card">
              <img src="assets/img/projects/school-farm-irrigation.jpg" alt="Irrigation canal in arid pastoral landscape">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program 8: Peace & Reconciliation -->
    <section id="peace" class="bg-sand-light" style="padding: var(--section-pad-y) 0;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center;">
          <div style="order: 2;">
            <span class="badge badge-green" style="margin-bottom: 1rem;">Core Program 8</span>
            <h2>Peace &amp; Community Reconciliation</h2>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              At the regional boundary between Afar and Amhara, long-rooted traditional resource disputes have historically created tragic conflict. Following a conflict that left local children motherless, VWDO established Asgefen School to provide an enduring sanctuary for children and cultivate inter-community dialogue.
            </p>
            <p style="font-size: 1.05rem; line-height: 1.7; color: var(--vw-ink-light);">
              VWDO brings community elders, local administrators, and women together across borders to transform historic fault lines into corridors of mutual cooperation, peaceful grazing access, and joint educational welfare.
            </p>
            <a href="contact.html?type=peace" class="btn btn-outline">Support Peace Initiatives</a>
          </div>
          <div style="order: 1;">
            <div class="hero-image-card">
              <img src="assets/img/projects/cssp-capacity-building.jpg" alt="Community elders and administrators in dialogue">
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''
    with open('programs.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created programs.html")

create_programs()
