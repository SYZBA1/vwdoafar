import os
from template_helpers import get_header, get_footer

def create_news():
    news_items = [
        {
            "title": "Global Action Week (GAW) Celebrated Across Afar Schools",
            "date": "Community Advocacy Event",
            "category": "Education & Advocacy",
            "badge": "badge-green",
            "image": "assets/img/projects/global-action-week-gaw-1.jpg",
            "summary": "Hundreds of pastoralist school children, community elders, teachers, and regional officials gathered in Sumu Robi to celebrate Global Action Week for Education, championing universal access to schooling for marginalized boys and girls."
        },
        {
            "title": "Great Running in Afar Hosted with International Partners",
            "date": "Cross-Cultural Community Event",
            "category": "Community Outreach",
            "badge": "badge-gold",
            "image": "assets/img/projects/great-running-afar-donors-1.jpg",
            "summary": "VWDO organized the annual Great Running in Afar, bringing together visiting American donors, regional youth, and local clans to foster sportsmanship, cultural exchange, and raise awareness for pastoralist education."
        },
        {
            "title": "Emergency Drought Response: Food & Biscuit Distribution in Komame & Sefi Beret",
            "date": "Humanitarian Relief",
            "category": "Emergency Relief",
            "badge": "badge-terracotta",
            "image": "assets/img/projects/relief-food-komame-kg-1.jpg",
            "summary": "In response to catastrophic El Niño climatic conditions, VWDO teamed up with Go-Design Inc. and Christian Partners in Africa (CPA) to supply school feeding, fortified biscuits, and cooking oil to curb malnourishment and school dropouts."
        },
        {
            "title": "CSSP Gender-Sensitive Pedagogy & Capacity Building Workshops",
            "date": "Teacher Training",
            "category": "Women & Girls",
            "badge": "badge-green",
            "image": "assets/img/projects/cssp-capacity-building.jpg",
            "summary": "Supported by the British Council CSSP grant, intensive orientation workshops were convened for teachers, women associations, and local elders to institutionalize child-friendly, gender-sensitive classroom environments."
        },
        {
            "title": "Seed Provision Empowers 700 Farming Households in Kewet Woreda",
            "date": "Livelihood Recovery",
            "category": "Food Security",
            "badge": "badge-gold",
            "image": "assets/img/projects/seed-distribution-700-farmers-1.jpg",
            "summary": "Over 700 needy farmers received certified agricultural seeds to restore devastated croplands following prolonged regional drought, ensuring household food security and agricultural resilience."
        },
        {
            "title": "District Football Club Kit & Sports Mentorship by VWDO",
            "date": "Youth Development",
            "category": "Youth & Sports",
            "badge": "badge-green",
            "image": "assets/img/projects/district-football-club-1.jpg",
            "summary": "Empowering pastoralist youth through healthy recreation and team-building: VWDO supplied complete uniforms, footballs, and sports equipment to the Sumu Robi district level youth football team."
        }
    ]

    items_html = ""
    for item in news_items:
        items_html += f'''
        <div class="card" style="padding: 0; overflow: hidden; border-radius: var(--radius-lg);">
          <div style="height: 220px; overflow: hidden;">
            <img src="{item['image']}" alt="{item['title']}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <div style="padding: 1.75rem; display: flex; flex-direction: column; flex-grow: 1;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
              <span class="badge {item['badge']}">{item['category']}</span>
              <span style="font-size: 0.8rem; color: var(--vw-ink-muted);">📅 {item['date']}</span>
            </div>
            <h3 style="font-size: 1.2rem; margin-bottom: 0.75rem;">{item['title']}</h3>
            <p style="font-size: 0.9rem; color: var(--vw-ink-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              {item['summary']}
            </p>
          </div>
        </div>
        '''

    content = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>News &amp; Field Updates — VWDO | Community Sensitization &amp; Events</title>
  <meta name="description" content="Read field updates, emergency relief dispatches, and community sensitization events from Voice of Wilderness Developmental Organization.">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body>
  {get_header('resources')}

  <main id="main-content">
    <section class="page-hero" style="background-image: url('assets/img/projects/relief-food-komame-kg-1.jpg');">
      <div class="container text-center" style="text-align: center;">
        <span class="eyebrow eyebrow-green">Dispatches from the Field</span>
        <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.6rem); margin-bottom: 1.25rem;">News &amp; Field Updates</h1>
        <p style="font-size: var(--text-body-lg); max-width: 780px; margin: 0 auto; color: var(--vw-ink-light);">
          Documenting community mobilization, teacher training workshops, relief distributions, and cultural exchange in Afar and Amhara.
        </p>
      </div>
    </section>

    <section class="bg-cloud" style="padding: 3.5rem 0 6rem 0;">
      <div class="container">
        <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));">
          {items_html}
        </div>
      </div>
    </section>
  </main>

  {get_footer()}
</body>
</html>'''

    with open('news.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Created news.html")

create_news()
