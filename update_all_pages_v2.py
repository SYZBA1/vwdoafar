import os
from template_helpers import get_header, get_footer

# 1. Update index.html
with open('index.html', 'r', encoding='utf-8') as f:
    idx_content = f.read()

# Replace header in index.html
header_start = idx_content.find('<!-- Accessibility Skip Link -->')
header_end = idx_content.find('<!-- MAIN CONTENT -->')
if header_start != -1 and header_end != -1:
    idx_content = idx_content[:header_start] + get_header('home') + "\n\n  " + idx_content[header_end:]
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(idx_content)
    print("Updated index.html header")

# 2. Re-run make_about.py with hero background image
with open('make_about.py', 'r', encoding='utf-8') as f:
    about_code = f.read()
about_code = about_code.replace(
    '<section class="bg-sand-light" style="padding: 4.5rem 0 3.5rem 0; border-bottom: 1px solid var(--vw-sand-border);">',
    '<section class="page-hero" style="background-image: url(\'assets/img/projects/komame-highschool-main.jpg\');">'
)
with open('make_about.py', 'w', encoding='utf-8') as f:
    f.write(about_code)

# 3. Re-run make_programs.py with hero background image
with open('make_programs.py', 'r', encoding='utf-8') as f:
    prog_code = f.read()
prog_code = prog_code.replace(
    '<section class="bg-sand-light" style="padding: 4.5rem 0 3.5rem 0; border-bottom: 1px solid var(--vw-sand-border);">',
    '<section class="page-hero" style="background-image: url(\'assets/img/projects/asgefen-school-exterior.jpg\');">'
)
with open('make_programs.py', 'w', encoding='utf-8') as f:
    f.write(prog_code)

# 4. Re-run make_projects.py with hero background image
with open('make_projects.py', 'r', encoding='utf-8') as f:
    proj_code = f.read()
proj_code = proj_code.replace(
    '<section class="bg-sand-light" style="padding: 4.5rem 0 3.5rem 0; border-bottom: 1px solid var(--vw-sand-border);">',
    '<section class="page-hero" style="background-image: url(\'assets/img/projects/komame-kg-children.jpg\');">'
)
with open('make_projects.py', 'w', encoding='utf-8') as f:
    f.write(proj_code)

# 5. Re-run make_giving_pages.py with hero background images
with open('make_giving_pages.py', 'r', encoding='utf-8') as f:
    giving_code = f.read()
giving_code = giving_code.replace(
    'create_donate():\n    content = f\'\'\'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Donate &amp; Ways to Give — VWDO | Support Afar Communities</title>\n  <meta name="description" content="Support VWDO\'s certified humanitarian and educational projects in Afar and Amhara. Bank wire transfer, sponsorship pledges, and urgent funding priorities.">\n  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">\n  <link rel="stylesheet" href="assets/css/tokens.css">\n  <link rel="stylesheet" href="assets/css/base.css">\n  <link rel="stylesheet" href="assets/css/components.css">\n</head>\n<body>\n  {get_header(\'give\')}\n\n  <main id="main-content">\n    <section class="bg-sand-light" style="padding: 4.5rem 0 3.5rem 0; border-bottom: 1px solid var(--vw-sand-border);">',
    'create_donate():\n    content = f\'\'\'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Donate &amp; Ways to Give — VWDO | Support Afar Communities</title>\n  <meta name="description" content="Support VWDO\'s certified humanitarian and educational projects in Afar and Amhara. Bank wire transfer, sponsorship pledges, and urgent funding priorities.">\n  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">\n  <link rel="stylesheet" href="assets/css/tokens.css">\n  <link rel="stylesheet" href="assets/css/base.css">\n  <link rel="stylesheet" href="assets/css/components.css">\n</head>\n<body>\n  {get_header(\'give\')}\n\n  <main id="main-content">\n    <section class="page-hero" style="background-image: url(\\\'assets/img/projects/daletiy-water-tap-clean-water.jpg\\\');">'
)
giving_code = giving_code.replace(
    'create_sponsor():\n    content = f\'\'\'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Sponsor an Afar Child — VWDO | Direct Educational Sponsorship</title>\n  <meta name="description" content="Sponsor an orphaned or vulnerable child in Afar. Provide school uniforms, exercise books, daily meals and mentoring through VWDO. Reg. No. 2177.">\n  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">\n  <link rel="stylesheet" href="assets/css/tokens.css">\n  <link rel="stylesheet" href="assets/css/base.css">\n  <link rel="stylesheet" href="assets/css/components.css">\n</head>\n<body>\n  {get_header(\'give\')}\n\n  <main id="main-content">\n    <section class="bg-sand-light" style="padding: 4.5rem 0 3.5rem 0; border-bottom: 1px solid var(--vw-sand-border);">',
    'create_sponsor():\n    content = f\'\'\'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Sponsor an Afar Child — VWDO | Direct Educational Sponsorship</title>\n  <meta name="description" content="Sponsor an orphaned or vulnerable child in Afar. Provide school uniforms, exercise books, daily meals and mentoring through VWDO. Reg. No. 2177.">\n  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">\n  <link rel="stylesheet" href="assets/css/tokens.css">\n  <link rel="stylesheet" href="assets/css/base.css">\n  <link rel="stylesheet" href="assets/css/components.css">\n</head>\n<body>\n  {get_header(\'give\')}\n\n  <main id="main-content">\n    <section class="page-hero" style="background-image: url(\\\'assets/img/projects/hero-afar-children.jpg\\\');">'
)
giving_code = giving_code.replace(
    'create_hope_center():\n    content = f\'\'\'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Hope Center for Disabilities — VWDO | Shelter, Education &amp; Vocational Care</title>\n  <meta name="description" content="VWDO Hope Center for Disabilities in Sumu Robi Woreda, Afar. Serving up to 150 persons with disabilities with shelter, food, healthcare, basic education and vocational training.">\n  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">\n  <link rel="stylesheet" href="assets/css/tokens.css">\n  <link rel="stylesheet" href="assets/css/base.css">\n  <link rel="stylesheet" href="assets/css/components.css">\n</head>\n<body>\n  {get_header(\'programs\')}\n\n  <main id="main-content">\n    <section class="bg-sand-light" style="padding: 4.5rem 0 3.5rem 0; border-bottom: 1px solid var(--vw-sand-border);">',
    'create_hope_center():\n    content = f\'\'\'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Hope Center for Disabilities — VWDO | Shelter, Education &amp; Vocational Care</title>\n  <meta name="description" content="VWDO Hope Center for Disabilities in Sumu Robi Woreda, Afar. Serving up to 150 persons with disabilities with shelter, food, healthcare, basic education and vocational training.">\n  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">\n  <link rel="stylesheet" href="assets/css/tokens.css">\n  <link rel="stylesheet" href="assets/css/base.css">\n  <link rel="stylesheet" href="assets/css/components.css">\n</head>\n<body>\n  {get_header(\'programs\')}\n\n  <main id="main-content">\n    <section class="page-hero" style="background-image: url(\\\'assets/img/projects/hope-center-architectural-3d.jpg\\\');">'
)
with open('make_giving_pages.py', 'w', encoding='utf-8') as f:
    f.write(giving_code)

# 6. Re-run make_news.py with hero background image
with open('make_news.py', 'r', encoding='utf-8') as f:
    news_code = f.read()
news_code = news_code.replace(
    '<section class="bg-sand-light" style="padding: 4.5rem 0 3.5rem 0; border-bottom: 1px solid var(--vw-sand-border);">',
    '<section class="page-hero" style="background-image: url(\'assets/img/projects/relief-food-komame-kg-1.jpg\');">'
)
with open('make_news.py', 'w', encoding='utf-8') as f:
    f.write(news_code)

print("Updated generator scripts ready to run.")
