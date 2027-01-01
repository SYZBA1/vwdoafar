(function () {
  const translations = {
    en: {
      home: "Home", who: "Who We Are", what: "What We Do", where: "Where We Work",
      give: "Give", news: "News", resources: "Resources", contact: "Contact",
      donate: "Donate", search: "Search", serve: "Serve With Us", switch: "አማርኛ",
      organization: "Organization", efficiency: "Our efficiency", newsletter: "Join our mailing list",
      subscribe: "Subscribe", follow: "Follow us", legal: "Privacy", terms: "Terms and Conditions",
      newsletterText: "Get the latest news about VWDO's community programs, field stories from Afar & Amhara, and how you can make a difference.",
      footerDesc: "VWDO empowers pastoralist communities, women, children and people with disabilities in Ethiopia.",
      copyright: "© 2026 Voice of Wilderness Developmental Organization. All rights reserved.",
      legalNotice: "Voice of Wilderness Developmental Organization (VWDO) is an Ethiopian Resident Charity. Reg. No. 2177."
    },
    am: {
      home: "መነሻ", who: "ስለ እኛ", what: "ምን እንሰራለን", where: "የምንሰራበት",
      give: "ለመርዳት", news: "ዜና", resources: "ምንጮች", contact: "አግኙን",
      donate: "ለግሱ", search: "ፈልግ", serve: "ከእኛ ጋር ያገልግሉ", switch: "English",
      organization: "ድርጅት", efficiency: "የእኛ ቅልጥፍና", newsletter: "ወደ ደብዳቤ ዝርዝር ይቀላቀሉ",
      subscribe: "ይመዝገቡ", follow: "ይከተሉን", legal: "ግላዊነት", terms: "ውሎዎች እና ሁኔታዎች",
      newsletterText: "የVWDO የማህበረሰብ ፕሮግራሞች፣ የአፋር እና የአማራ የመስክ ታሪኮች እና እንዴት ልዩነት ማምጣት እንደሚችሉ ወቅታዊ መረጃ ያግኙ።",
      footerDesc: "VWDO የኢትዮጵያን የእረኛ ማህበረሰቦችን፣ ሴቶችን፣ ህፃናትን እና አካል ጉዳተኞችን ያበረታታል።",
      copyright: "© 2026 የዱር ድምጽ የልማት ድርጅት (VWDO)። ሁሉም መብቶች የተጠበቁ ናቸው።",
      legalNotice: "የዱር ድምጽ የልማት ድርጅት (VWDO) የኢትዮጵያ ነዋሪ በጎ አድራጎት ድርጅት ነው። የምዝገባ ቁጥር 2177።"
    }
  };

  const exactText = {
    "Who We Are": { en: "Who We Are", am: "ስለ እኛ" },
    "What We Do": { en: "What We Do", am: "ምን እንሰራለን" },
    "Where We Work": { en: "Where We Work", am: "የምንሰራበት" },
    "Get Involved": { en: "Get Involved", am: "ይቀላቀሉ" },
    "Donate": { en: "Donate", am: "ለግሱ" },
    "Donate to VWDO": { en: "Donate to VWDO", am: "ለVWDO ለግሱ" },
    "Contact Us": { en: "Contact Us", am: "አግኙን" },
    "Publications & Reports": { en: "Publications & Reports", am: "ህትመቶች እና ሪፖርቶች" },
    "News & Field Updates": { en: "News & Field Updates", am: "ዜና እና የመስክ መረጃ" },
    "Photo Gallery": { en: "Photo Gallery", am: "የፎቶ ማዕከለ-ስዕላት" },
    "Our Programs": { en: "Our Programs", am: "የእኛ ፕሮግራሞች" },
    "Our Projects": { en: "Our Projects", am: "የእኛ ፕሮጄክቶች" },
    "Learn More": { en: "Learn More", am: "ተጨማሪ ይወቁ" },
    "Subscribe": { en: "Subscribe", am: "ይመዝገቡ" },
    "Submit": { en: "Submit", am: "አስገባ" },
    "Send Message": { en: "Send Message", am: "መልእክት ላክ" },
    "Full Name": { en: "Full Name", am: "ሙሉ ስም" },
    "Email Address": { en: "Email Address", am: "ኢሜይል አድራሻ" },
    "Your Message": { en: "Your Message", am: "መልእክትዎ" },
    "Home": { en: "Home", am: "መነሻ" },
    "How to Help": { en: "How to Help", am: "እንዴት መርዳት እንደሚቻል" },
    "News": { en: "News", am: "ዜና" },
    "Projects": { en: "Projects", am: "ፕሮጀክቶች" },
    "Report": { en: "Report", am: "ሪፖርት" },
    "Careers": { en: "Careers", am: "ስራዎች" },
    "Volunteer": { en: "Volunteer", am: "በበጎ ፈቃደኝነት" },
    "Log in": { en: "Log in", am: "ግባ" },
    "Search": { en: "Search", am: "ፈልግ" },
    "Education": { en: "Education", am: "ትምህርት" },
    "Programs": { en: "Programs", am: "ፕሮግራሞች" },
    "Projects Portfolio": { en: "Projects Portfolio", am: "የፕሮጀክቶች ማህደር" },
    "Field Locations": { en: "Field Locations", am: "የስራ ቦታዎች" },
    "Our Mission": { en: "Our Mission", am: "የእኛ ተልዕኮ" },
    "Our Vision": { en: "Our Vision", am: "የእኛ ራዕይ" },
    "Our Values": { en: "Our Values", am: "የእኛ እሴቶች" },
    "Leadership": { en: "Leadership", am: "አመራር" },
    "Contact": { en: "Contact", am: "አግኙን" },
    "Contact Us": { en: "Contact Us", am: "አግኙን" },
    "About VWDO": { en: "About VWDO", am: "ስለ VWDO" },
    "Latest news": { en: "Latest news", am: "ወቅታዊ ዜና" },
    "Ways to Give": { en: "Ways to Give", am: "የመለገስ መንገዶች" },
    "Sponsor a Child": { en: "Sponsor a Child", am: "ህፃን ይደግፉ" },
    "Privacy": { en: "Privacy", am: "ግላዊነት" },
    "Terms": { en: "Terms", am: "ውሎዎች" },
    "Terms and Conditions": { en: "Terms and Conditions", am: "ውሎዎች እና ሁኔታዎች" },
    "Phone": { en: "Phone", am: "ስልክ" },
    "Email": { en: "Email", am: "ኢሜይል" },
    "Address": { en: "Address", am: "አድራሻ" },
    "Message": { en: "Message", am: "መልእክት" },
    "Read More": { en: "Read More", am: "ተጨማሪ ያንብቡ" },
    "View Details": { en: "View Details", am: "ዝርዝር ይመልከቱ" },
    "Voice of Wilderness": { en: "Voice of Wilderness", am: "የዱር ድምጽ" },
    "Leadership & Governance": { en: "Leadership & Governance", am: "አመራር እና አስተዳደር" },
    "Our Strategy": { en: "Our Strategy", am: "የእኛ ስትራቴጂ" },
    "Annual Report": { en: "Annual Report", am: "ዓመታዊ ሪፖርት" },
    "Field locations": { en: "Field locations", am: "የመስክ ቦታዎች" },
    "Komame Town": { en: "Komame Town", am: "ኮማሜ ከተማ" },
    "Asgefen Kebele": { en: "Asgefen Kebele", am: "አስገፈን ቀበሌ" },
    "Daletiy & Fentigera": { en: "Daletiy & Fentigera", am: "ዳሌቲ እና ፈንቲገራ" },
    "Projects portfolio": { en: "Projects portfolio", am: "የፕሮጀክቶች ማህደር" },
    "Hope Center for Disability": { en: "Hope Center for Disability", am: "የአካል ጉዳተኞች ተስፋ ማዕከል" },
    "Hope Center": { en: "Hope Center", am: "ተስፋ ማዕከል" },
    "Women Empowerment": { en: "Women Empowerment", am: "የሴቶች ማብቃት" },
    "Clean Water": { en: "Clean Water", am: "ንጹህ ውሃ" },
    "Food Security": { en: "Food Security", am: "የምግብ ዋስትና" },
    "Careers & Vacancies": { en: "Careers & Vacancies", am: "ስራዎች እና ክፍት ቦታዎች" },
    "Tenders & Bids": { en: "Tenders & Bids", am: "ጨረታዎች" },
    "Annual Profile": { en: "Annual Profile", am: "ዓመታዊ መገለጫ" },
    "Donor Help": { en: "Donor Help", am: "የለጋሾች እርዳታ" },
    "Program services": { en: "Program services", am: "የፕሮግራም አገልግሎቶች" },
    "Management and general": { en: "Management and general", am: "አስተዳደር እና አጠቃላይ" },
    "Fundraising": { en: "Fundraising", am: "የገንዘብ ማሰባሰብ" },
    "Staff Login": { en: "Staff Login", am: "የሰራተኞች መግቢያ" },
    "Gallery": { en: "Gallery", am: "ማዕከለ-ስዕላት" },
    "Resources": { en: "Resources", am: "ምንጮች" },
    "Empowering Afar communities for lasting change": { en: "Empowering Afar communities for lasting change", am: "ለዘላቂ ለውጥ የአፋር ማህበረሰቦችን ማብቃት" },
    "VWDO works alongside pastoralist communities to expand education, improve essential services and strengthen livelihoods across Afar and Amhara.": { en: "VWDO works alongside pastoralist communities to expand education, improve essential services and strengthen livelihoods across Afar and Amhara.", am: "VWDO በአፋር እና በአማራ ክልሎች ትምህርትን ለማስፋፋት፣ መሰረታዊ አገልግሎቶችን ለማሻሻል እና የኑሮ ሁኔታን ለማጠናከር ከአርብቶ አደር ማህበረሰቦች ጋር በጋራ ይሰራል።" },
    "Support our work": { en: "Support our work", am: "ስራችንን ይደግፉ" },
    "Our Verified Vision": { en: "Our Verified Vision", am: "የእኛ ራዕይ" },
    "Our Core Mission": { en: "Our Core Mission", am: "የእኛ ተልዕኮ" },
    "How We Work": { en: "How We Work", am: "የምንሰራበት መንገድ" },
    "Working Hand in Hand with Communities, Government and Partners": { en: "Working Hand in Hand with Communities, Government and Partners", am: "ከማህበረሰቦች፣ ከመንግስት እና ከአጋሮች ጋር እጅ ለእጅ ተያይዘን መስራት" },
    "Community": { en: "Community", am: "ማህበረሰብ" },
    "Ownership & Needs": { en: "Ownership & Needs", am: "ባለቤትነት እና ፍላጎቶች" },
    "Knowledge & Growth": { en: "Knowledge & Growth", am: "እውቀት እና እድገት" },
    "Partnerships": { en: "Partnerships", am: "አጋርነት" },
    "Government, NGOs & Donors": { en: "Government, NGOs & Donors", am: "መንግስት፣ መንግስታዊ ያልሆኑ ድርጅቶች እና ለጋሾች" },
    "IMPACT": { en: "IMPACT", am: "ተጽዕኖ" }
  };

  function language() {
    return localStorage.getItem("vwdo-language") || "en";
  }

  function text(key) {
    return translations[language()][key];
  }

  function replaceExistingShell() {
    document.querySelectorAll(".site-header, .site-header-mesa, .announcement-bar, .announcement-bar-mesa").forEach(el => el.remove());
  }

  function buildHeader() {
    const lang = language();
    const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const activeFor = {
      "about.html": "who",
      "strategy.html": "who",
      "where-we-work.html": "where",
      "programs.html": "what",
      "hope-center.html": "what",
      "projects.html": "projects",
      "get-involved.html": "help",
      "news.html": "news",
      "gallery.html": "news",
      "resources.html": "news"
    };
    const activePage = activeFor[currentPage];
    const header = document.createElement("header");
    header.className = "global-site-header";
    header.innerHTML = `
      <div class="global-utility-bar">
        <div class="global-utility-inner">
          <div class="global-utility-left">
            <a class="global-crisis" href="projects.html"><span aria-hidden="true">△</span> Projects</a>
            <a class="global-report" href="resources.html"><span aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span> Report</a>
          </div>
          <nav aria-label="Utility navigation">
            <a class="global-login" href="login.html"><span aria-hidden="true">♙</span> Log in</a>
            <a href="get-involved.html">Careers</a>
            <a href="get-involved.html#volunteer">Volunteer</a>
            <button type="button" class="global-utility-language">${text("switch")}</button>
          </nav>
        </div>
      </div>
      <div class="global-main-bar">
        <div class="global-site-header-inner">
          <a class="global-brand" href="index.html" aria-label="VWDO home">
            <img src="assets/img/logo.svg" alt="VWDO">
            <span class="global-brand-copy">
              <span class="global-brand-title">VWDO</span>
              <span class="global-brand-subtitle">Voice of Wilderness</span>
            </span>
          </a>
          <nav class="global-nav" aria-label="Main navigation">
            <div class="global-nav-item">
              <a class="${activePage === "who" ? "active" : ""}" href="about.html">${text("who")}</a>
              <div class="global-mega-menu">
                <a href="about.html">About VWDO</a>
                <a href="leadership.html">Leadership &amp; Governance</a>
                <a href="strategy.html">Our Strategy</a>
                <a href="resources.html">Annual Report</a>
                <a href="volunteer-partner.html">Careers</a>
              </div>
            </div>
            <div class="global-nav-item">
              <a class="${activePage === "where" ? "active" : ""}" href="where-we-work.html">${text("where")}</a>
              <div class="global-mega-menu">
                <a href="where-we-work.html">Field locations</a>
                <a href="where-we-work.html#komame">Komame Town</a>
                <a href="where-we-work.html#asgefen">Asgefen Kebele</a>
                <a href="where-we-work.html#daletiy">Daletiy &amp; Fentigera</a>
                <a href="projects.html">Projects portfolio</a>
              </div>
            </div>
            <div class="global-nav-item">
              <a class="${activePage === "what" ? "active" : ""}" href="programs.html">${text("what")}</a>
              <div class="global-mega-menu">
                <a href="programs.html#education">Education</a>
                <a href="hope-center.html">Hope Center for Disability</a>
                <a href="programs.html#women-empowerment">Women Empowerment</a>
                <a href="programs.html#wash">Clean Water</a>
                <a href="programs.html#food-security">Food Security</a>
              </div>
            </div>
            <div class="global-nav-item">
              <a class="${activePage === "help" ? "active" : ""}" href="get-involved.html">How to Help</a>
              <div class="global-mega-menu">
                <a href="get-involved.html#volunteer">Volunteer</a>
                <a href="get-involved.html#vacancies">Careers &amp; Vacancies</a>
                <a href="get-involved.html#tenders">Tenders &amp; Bids</a>
                <a href="donate.html">Ways to Give</a>
                <a href="sponsor.html">Sponsor a Child</a>
              </div>
            </div>
            <div class="global-nav-item">
              <a class="${activePage === "news" ? "active" : ""}" href="news.html">${text("news")}</a>
              <div class="global-mega-menu">
                <a href="news.html">Latest news</a>
                <a href="gallery.html">Photo Gallery</a>
                <a href="resources.html">Publications &amp; Reports</a>
                <a href="resources.html">Annual Profile</a>
                <a href="projects.html">Field Impact</a>
              </div>
            </div>
          </nav>
          <button class="global-search" type="button" aria-label="${text("search")}">⌕</button>
          <a class="global-donate" href="donate.html">${text("donate")} <span class="global-donate-heart" aria-hidden="true">♡</span></a>
          <button class="global-menu-toggle" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span><span></span></button>
        </div>
      </div>
      <div class="global-mobile-drawer" aria-label="Mobile navigation" hidden>
        <div class="global-mobile-drawer-head">
          <a class="global-mobile-brand" href="index.html" aria-label="VWDO home">
            <img src="assets/img/logo.svg" alt="VWDO">
            <span>VWDO</span>
          </a>
          <button class="global-mobile-close" type="button" aria-label="Close menu">&times;</button>
        </div>
        <div class="global-mobile-accordions">
          <div class="global-mobile-acc">
            <div class="global-mobile-acc-row">
              <a href="about.html">${text("who")}</a>
              <button type="button" class="global-mobile-acc-btn" aria-expanded="false" aria-label="${text("who")}">⌄</button>
            </div>
            <div class="global-mobile-acc-panel" hidden>
              <a href="about.html">About VWDO</a>
              <a href="about.html#leadership">Leadership &amp; Governance</a>
              <a href="strategy.html">Our Strategy</a>
              <a href="resources.html">Annual Report</a>
              <a href="volunteer-partner.html">Careers</a>
            </div>
          </div>
          <div class="global-mobile-acc">
            <div class="global-mobile-acc-row">
              <a href="where-we-work.html">${text("where")}</a>
              <button type="button" class="global-mobile-acc-btn" aria-expanded="false" aria-label="${text("where")}">⌄</button>
            </div>
            <div class="global-mobile-acc-panel" hidden>
              <a href="where-we-work.html">Field locations</a>
              <a href="where-we-work.html#komame">Komame Town</a>
              <a href="where-we-work.html#asgefen">Asgefen Kebele</a>
              <a href="where-we-work.html#daletiy">Daletiy &amp; Fentigera</a>
              <a href="projects.html">Projects portfolio</a>
            </div>
          </div>
          <div class="global-mobile-acc">
            <div class="global-mobile-acc-row">
              <a href="programs.html">${text("what")}</a>
              <button type="button" class="global-mobile-acc-btn" aria-expanded="false" aria-label="${text("what")}">⌄</button>
            </div>
            <div class="global-mobile-acc-panel" hidden>
              <a href="/outcome/education">Education</a>
              <a href="/outcome/disability">Hope Center for Disability</a>
              <a href="/outcome/women-empowerment">Women Empowerment</a>
              <a href="/outcome/wash">Clean Water</a>
              <a href="/outcome/food-security">Food Security</a>
            </div>
          </div>
          <div class="global-mobile-acc">
            <div class="global-mobile-acc-row">
              <a href="get-involved.html">How to Help</a>
              <button type="button" class="global-mobile-acc-btn" aria-expanded="false" aria-label="How to Help">⌄</button>
            </div>
            <div class="global-mobile-acc-panel" hidden>
              <a href="get-involved.html#volunteer">Volunteer</a>
              <a href="get-involved.html#vacancies">Careers &amp; Vacancies</a>
              <a href="get-involved.html#tenders">Tenders &amp; Bids</a>
              <a href="donate.html">Ways to Give</a>
              <a href="sponsor.html">Sponsor a Child</a>
            </div>
          </div>
          <div class="global-mobile-acc">
            <div class="global-mobile-acc-row">
              <a href="news.html">${text("news")}</a>
              <button type="button" class="global-mobile-acc-btn" aria-expanded="false" aria-label="${text("news")}">⌄</button>
            </div>
            <div class="global-mobile-acc-panel" hidden>
              <a href="news.html">Latest news</a>
              <a href="gallery.html">Photo Gallery</a>
              <a href="resources.html">Publications &amp; Reports</a>
              <a href="resources.html">Annual Profile</a>
              <a href="projects.html">Field Impact</a>
            </div>
          </div>
        </div>
        <div class="global-mobile-utility">
          <a class="global-mobile-alert" href="projects.html"><span aria-hidden="true">△</span> <span>Projects</span></a>
          <a href="resources.html"><span aria-hidden="true">📄</span> <span>Report</span></a>
          <button type="button" class="global-mobile-search"><span aria-hidden="true">⌕</span> <span>${text("search")}</span></button>
          <a href="login.html"><span aria-hidden="true">♙</span> <span>Log in</span></a>
          <a href="get-involved.html"><span aria-hidden="true">💼</span> <span>Careers</span></a>
          <a href="get-involved.html#volunteer"><span aria-hidden="true">✋</span> <span>Volunteer</span></a>
          <button type="button" class="global-utility-language"><span aria-hidden="true">🌐</span> <span>${text("switch")}</span></button>
          <div class="global-mobile-socials">
            <a href="https://facebook.com" aria-label="Facebook">f</a>
            <a href="https://instagram.com" aria-label="Instagram">ig</a>
            <a href="https://youtube.com" aria-label="YouTube">yt</a>
            <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>`;
    document.body.prepend(header);

    const drawer = header.querySelector(".global-mobile-drawer");
    const openBtn = header.querySelector(".global-menu-toggle");
    const closeBtn = header.querySelector(".global-mobile-close");
    function setDrawer(open) {
      drawer.hidden = !open;
      drawer.classList.toggle("open", open);
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }
    openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    header.querySelectorAll(".global-mobile-acc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const panel = btn.closest(".global-mobile-acc").querySelector(".global-mobile-acc-panel");
        const isOpen = panel.hidden;
        panel.hidden = !isOpen;
        btn.setAttribute("aria-expanded", String(isOpen));
        btn.textContent = isOpen ? "⌃" : "⌄";
      });
    });
    const mobileSearch = header.querySelector(".global-mobile-search");
    if (mobileSearch) {
      mobileSearch.addEventListener("click", () => {
        setDrawer(false);
        openSearchModal();
      });
    }
    header.querySelectorAll(".global-utility-language").forEach(button => button.addEventListener("click", function () {
      localStorage.setItem("vwdo-language", language() === "en" ? "am" : "en");
      window.location.reload();
    }));
    header.querySelector(".global-search").addEventListener("click", openSearchModal);
    header.querySelectorAll(".global-mega-menu").forEach(menu => {
      if (menu.querySelector(".global-mega-image")) return;
      const image = document.createElement("img");
      image.className = "global-mega-image";
      const navItem = menu.closest(".global-nav-item");
      const link = navItem && navItem.querySelector(":scope > a");
      const href = link ? link.getAttribute("href") : "";
      const imageByPage = {
        "about.html": "assets/img/projects/hope-center-foundation.jpg",
        "where-we-work.html": "assets/img/projects/daletiy-water-tap-clean-water.jpg",
        "programs.html": "assets/img/projects/komame-kg-children.jpg",
        "get-involved.html": "assets/img/projects/great-running-afar-donors-1.jpg",
        "news.html": "assets/img/projects/global-action-week-gaw-1.jpg"
      };
      image.src = imageByPage[href] || "assets/img/projects/hope-center-foundation.jpg";
      image.alt = "VWDO community and environment program";
      menu.prepend(image);
    });
    let lastScroll = 0;
    window.addEventListener("scroll", () => {
      const scrolled = window.scrollY > 24;
      header.classList.toggle("scrolled", scrolled);
      lastScroll = window.scrollY;
    }, { passive: true });
  }

  function partnerI18n(key) {
    const dict = window.VWDO_PARTNERS_I18N || {
      en: { eyebrow: "Our Partners", title: "Trusted Global & Local Partners", subtitle: "", footerLabel: "Partners" },
      am: { eyebrow: "አጋሮቻችን", title: "ታማኝ ዓለም አቀፍ እና አገር አቀፍ አጋሮች", subtitle: "", footerLabel: "አጋሮች" }
    };
    return (dict[language()] || dict.en)[key];
  }

  function renderPartnerLogo(partner) {
    if (partner.logoSrc) {
      return `<img src="${partner.logoSrc}" alt="${escapeHtml(partner.alt)}" loading="lazy">`;
    }
    return partner.svg || `<span>${escapeHtml(partner.shortName[language()] || partner.shortName.en)}</span>`;
  }

  function buildPartnersSection() {
    const section = document.getElementById("vwdo-partners-section");
    const partners = window.VWDO_PARTNERS || [];
    if (section && partners.length) {
      const lang = language();
      const renderItems = isClone => partners.map(p => {
        const label = p.name[lang] || p.name.en;
        const country = p.country[lang] || p.country.en;
        const inner = `
          <div class="vw-partner-logo" aria-hidden="true">${renderPartnerLogo(p)}</div>
          <div class="vw-partner-meta">
            <span class="vw-partner-name">${escapeHtml(label)}</span>
            <span class="vw-partner-country">${escapeHtml(country)}</span>
          </div>`;
        return `<li class="vw-partner-item"${isClone ? ' aria-hidden="true"' : ""}>
          ${p.url
            ? `<a class="vw-partner-card" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}"${isClone ? ' tabindex="-1"' : ""}>${inner}</a>`
            : `<div class="vw-partner-card" aria-label="${escapeHtml(label)}">${inner}</div>`}
        </li>`;
      }).join("");

      section.innerHTML = `
        <div class="container">
          <div class="vw-partners-header">
            <span class="eyebrow eyebrow-green">${escapeHtml(partnerI18n("eyebrow"))}</span>
            <h2 id="vwdo-partners-heading">${escapeHtml(partnerI18n("title"))}</h2>
            <p>${escapeHtml(partnerI18n("subtitle"))}</p>
          </div>
          <div class="vw-partners-marquee">
            <ul class="vw-partners-track">
              ${renderItems(false)}
              ${renderItems(true)}
            </ul>
          </div>
        </div>`;
    }

    const donorsGrid = document.getElementById("vwdo-donors-grid");
    if (donorsGrid && partners.length) {
      const lang = language();
      const renderDonorLogoItems = (isClone) => partners.map(p => {
        const label = p.name[lang] || p.name.en;
        const inner = `<div class="vw-partner-logo" aria-hidden="true">${renderPartnerLogo(p)}</div>`;
        return `<li class="vw-partner-item"${isClone ? ' aria-hidden="true"' : ""}>
          ${p.url
            ? `<a class="vw-partner-card" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}"${isClone ? ' tabindex="-1"' : ""}>${inner}</a>`
            : `<div class="vw-partner-card" aria-label="${escapeHtml(label)}">${inner}</div>`}
        </li>`;
      }).join("");

      donorsGrid.className = "vw-partners-marquee";
      donorsGrid.innerHTML = `
        <ul class="vw-partners-track">
          ${renderDonorLogoItems(false)}
          ${renderDonorLogoItems(true)}
        </ul>`;
    }
  }

  function buildFounderQuote() {
    const container = document.getElementById("vwdo-founder-quote");
    const dict = window.VWDO_FOUNDER_I18N;
    if (!container || !dict) return;
    const t = dict[language()] || dict.en;
    container.innerHTML = `
      <div class="vw-founder-heading">
        <span class="vw-founder-bar" aria-hidden="true"></span>
        <h3>${escapeHtml(t.sectionTitle)}</h3>
      </div>
      <div class="vw-founder-stage">
        <div class="vw-founder-portrait">
          <img src="assets/img/beletew-mengesha.jpg" alt="${escapeHtml(t.author)}" style="object-position: center top;">
        </div>
        <blockquote class="vw-founder-card">
          <span class="vw-founder-mark" aria-hidden="true">“</span>
          <p class="vw-founder-text">${escapeHtml(t.quote)}</p>
          <footer class="vw-founder-meta">
            <strong>${escapeHtml(t.author)}</strong>
            <span>${escapeHtml(t.role)}</span>
          </footer>
        </blockquote>
      </div>`;
  }

  function renderNewsEditorial(root, articles) {
    const i18n = window.VWDO_NEWS_I18N || {
      en: { newsHeading: "News and features", pressHeading: "Press releases", readArticle: "Read the article", learnMore: "Learn more", mediaCenter: "VISIT OUR MEDIA CENTER" },
      am: { newsHeading: "ዜና እና ዝግጅቶች", pressHeading: "ጋዜጣዊ መግለጫዎች", readArticle: "ጽሑፉን ያንብቡ", learnMore: "ተጨማሪ ይወቁ", mediaCenter: "የሚዲያ ማዕከላችንን ይጎብኙ" }
    };
    const lang = language();
    const t = i18n[lang] || i18n.en;
    const published = articles.filter(a => a.status === "published");
    const hero = published.find(a => a.placement === "hero") || published[0];
    const features = published.filter(a => !a.isPressRelease && a.placement === "feature" && a.slug !== hero?.slug);
    const compact = published.filter(a => !a.isPressRelease && a.placement === "compact");
    const press = published.filter(a => a.isPressRelease || a.placement === "press");
    if (!hero) return;

    root.innerHTML = `
      <div class="container">
        <div class="vw-ed-header">
          <span class="vw-ed-bar" aria-hidden="true"></span>
          <h2>${escapeHtml(t.newsHeading)}</h2>
        </div>

        <article class="vw-ed-hero">
          <div class="vw-ed-hero-media">
            <img src="${hero.coverImage}" alt="${escapeHtml(hero.title[lang] || hero.title.en)}">
          </div>
          <div class="vw-ed-hero-box">
            <span class="vw-ed-kicker">${escapeHtml(hero.category[lang] || hero.category.en)}</span>
            <h3>${escapeHtml(hero.title[lang] || hero.title.en)}</h3>
            <p>${escapeHtml(hero.excerpt[lang] || hero.excerpt.en)}</p>
            <a class="vw-ed-hero-cta" href="/news/${hero.slug}">${escapeHtml(t.readArticle)}</a>
          </div>
        </article>

        <div class="vw-ed-grid">
          ${features.map((item, idx) => `
            <article class="vw-ed-card">
              <div class="vw-ed-card-media">
                <img src="${item.coverImage}" alt="${escapeHtml(item.title[lang] || item.title.en)}" loading="lazy">
              </div>
              <div class="vw-ed-card-body">
                <span class="vw-ed-card-kicker">${escapeHtml(item.category[lang] || item.category.en)}</span>
                <h3>${escapeHtml(item.title[lang] || item.title.en)}</h3>
                <a class="vw-ed-card-cta" href="/news/${item.slug}">${escapeHtml(idx % 2 === 0 ? t.readArticle : t.learnMore)}</a>
              </div>
            </article>
          `).join("")}
        </div>

        <div class="vw-ed-compact-grid">
          ${compact.map(item => `
            <a class="vw-ed-compact-card" href="/news/${item.slug}">
              <div class="vw-ed-compact-media">
                <img src="${item.coverImage}" alt="${escapeHtml(item.title[lang] || item.title.en)}" loading="lazy">
              </div>
              <div class="vw-ed-compact-body">
                <span class="vw-ed-card-kicker">${escapeHtml(item.category[lang] || item.category.en)}</span>
                <h3>${escapeHtml(item.title[lang] || item.title.en)}</h3>
                <time>${escapeHtml(item.date[lang] || item.date.en)}</time>
              </div>
            </a>
          `).join("")}
        </div>

        <div class="vw-ed-press">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" aria-hidden="true"></span>
            <h2>${escapeHtml(t.pressHeading)}</h2>
          </div>
          <ul class="vw-ed-press-grid">
            ${press.map(p => `
              <li>
                <a href="/news/${p.slug}">
                  <strong>${escapeHtml(p.title[lang] || p.title.en)}</strong>
                  <time>${escapeHtml(p.date[lang] || p.date.en)}</time>
                </a>
              </li>
            `).join("")}
          </ul>
          <div class="vw-ed-media-wrap">
            <a class="vw-ed-media-link" href="resources.html">${escapeHtml(t.mediaCenter)}</a>
          </div>
        </div>
      </div>`;
    observeReveals(root);
  }

  function fetchArticlesList() {
    return fetch("/api/articles")
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .catch(() => fetch("/assets/data/articles.json").then(r => (r.ok ? r.json() : Promise.reject())));
  }

  function buildNewsEditorial() {
    const root = document.getElementById("vwdo-news-editorial");
    if (!root) return;
    fetchArticlesList()
      .then(list => renderNewsEditorial(root, list))
      .catch(() => {});
  }

  function buildExploreMap() {
    const root = document.getElementById("vwdo-explore-map");
    if (!root) return;
    const lang = language();
    const copy = {
      en: {
        kicker: "2 regions, 6+ active field sites",
        heading: "Explore our work",
        viewList: "View as list ☰",
        viewMap: "View as map 🗺",
        legendActive: "VWDO program locations with projects",
        legendOffice: "VWDO headquarters & regional outreach",
        exploreSite: "Explore location →"
      },
      am: {
        kicker: "2 ክልሎች፣ 6+ የመስክ ጣቢያዎች",
        heading: "ሥራዎቻችንን ይመልከቱ",
        viewList: "በዝርዝር ይመልከቱ ☰",
        viewMap: "በካርታ ይመልከቱ 🗺",
        legendActive: "የVWDO ፕሮጀክቶች የሚገኙባቸው ቦታዎች",
        legendOffice: "የVWDO ዋና ጽ/ቤት እና ቅርንጫፎች",
        exploreSite: "ቦታውን ይመልከቱ →"
      }
    }[lang];

    const sites = [
      {
        id: "komame",
        lat: 10.12, lng: 40.06, type: "active",
        name: { en: "Komame Town", am: "ኮማሜ ከተማ" },
        region: { en: "Afar Region · Sumu Robi Woreda", am: "አፋር ክልል · ሱሙ ሮቢ ወረዳ" },
        desc: { en: "VWDO Field Project Office, Komame Kindergarten, Komame High School, Model Girls' Boarding Dormitory, and Hope Center.", am: "የVWDO የመስክ ጽ/ቤት፣ ኪንደርጋርተን፣ ሁለተኛ ደረጃ ት/ቤት፣ የሴቶች ማደሪያ እና የተስፋ ማዕከል።" },
        url: "/location/komame"
      },
      {
        id: "asgefen",
        lat: 10.22, lng: 39.96, type: "active",
        name: { en: "Asgefen Kebele", am: "አስገፈን ቀበሌ" },
        region: { en: "Afar Region · Sumu Robi Woreda", am: "አፋር ክልል · ሱሙ ሮቢ ወረዳ" },
        desc: { en: "Asgefen Primary School (Grades 1–8) serving ~650 pastoralist students with daily school feeding.", am: "ለ650 አርብቶ አደር ተማሪዎች ትምህርት እና ምገባ የሚሰጥ አንደኛ ደረጃ ት/ቤት።" },
        url: "/location/asgefen"
      },
      {
        id: "daletiy",
        lat: 10.35, lng: 40.18, type: "active",
        name: { en: "Daletiy", am: "ዳሌቲ" },
        region: { en: "Afar Region · WASH & Education", am: "አፋር ክልል · ንጹህ ውሃ እና ትምህርት" },
        desc: { en: "Clean water pipeline supplying 4,000+ residents and Daletiy first-cycle primary school.", am: "ከ4,000 በላይ ነዋሪዎችን ተጠቃሚ ያደረገ የንጹህ ውሃ መስመር እና አንደኛ ደረጃ ት/ቤት።" },
        url: "/location/daletiy"
      },
      {
        id: "fentigera",
        lat: 10.28, lng: 40.12, type: "active",
        name: { en: "Fentigera", am: "ፈንቲገራ" },
        region: { en: "Afar Region · Education", am: "አፋር ክልል · ትምህርት" },
        desc: { en: "First-cycle primary school constructed in partnership with the Embassy of Japan.", am: "ከጃፓን ኤምባሲ ጋር በመተባበር የተገነባ አንደኛ ደረጃ ት/ቤት።" },
        url: "/location/fentigera"
      },
      {
        id: "abayatir",
        lat: 9.98, lng: 39.88, type: "active",
        name: { en: "Abayatir & Sefi Beret", am: "አባያቲር እና ሰፊ በረት" },
        region: { en: "Amhara Region · North Shewa", am: "አማራ ክልል · ሰሜን ሸዋ" },
        desc: { en: "Compassion Community School (500+ pupils), school feeding, and peace dialogues.", am: "የማህበረሰብ ት/ቤት (500+ ተማሪዎች)፣ የት/ቤት ምገባ እና የሰላም ውይይቶች።" },
        url: "/location/abayatir"
      },
      {
        id: "kewet",
        lat: 10.02, lng: 39.72, type: "active",
        name: { en: "Kewet Woreda", am: "ቀወት ወረዳ" },
        region: { en: "Amhara Region · Food Security", am: "አማራ ክልል · የምግብ ዋስትና" },
        desc: { en: "Drought-tolerant seed distribution empowering 700 smallholder farming households.", am: "700 አርሶ አደር ቤተሰቦችን ያበረታታ የምርጥ ዘር ስርጭት።" },
        url: "/location/kewet"
      },
      {
        id: "addis",
        lat: 9.03, lng: 38.74, type: "office",
        name: { en: "Addis Ababa", am: "አዲስ አበባ" },
        region: { en: "VWDO Headquarters", am: "የVWDO ዋና ጽ/ቤት" },
        desc: { en: "Executive Secretariat, donor coordination, and Ethiopian Resident Charity Reg. No. 2177 hub.", am: "ዋና ሴክሬታሪያት፣ የለጋሾች ማስተባበሪያ እና የምዝገባ ቁጥር 2177 ጽ/ቤት።" },
        url: "contact.html"
      }
    ];

    let viewMode = "map";
    let selectedId = sites[0].id;
    let leafletMap = null;

    function ensureLeaflet(cb) {
      if (window.L) return cb();
      if (!document.getElementById("vwdo-leaflet-css")) {
        const css = document.createElement("link");
        css.id = "vwdo-leaflet-css";
        css.rel = "stylesheet";
        css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(css);
      }
      if (!document.getElementById("vwdo-leaflet-js")) {
        const js = document.createElement("script");
        js.id = "vwdo-leaflet-js";
        js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        js.onload = cb;
        document.body.appendChild(js);
      } else {
        setTimeout(() => ensureLeaflet(cb), 150);
      }
    }

    function updateCard(site) {
      const card = root.querySelector(".vw-map-card");
      if (!card || !site) return;
      card.innerHTML = `
        <span class="vw-map-card-region">${escapeHtml(site.region[lang])}</span>
        <h3>${escapeHtml(site.name[lang])}</h3>
        <p>${escapeHtml(site.desc[lang])}</p>
        <a href="${site.url}">${escapeHtml(copy.exploreSite)}</a>`;
    }

    function initRealMap() {
      const el = document.getElementById("vwdoRealHomeMap");
      if (!el || !window.L) return;
      if (leafletMap) { leafletMap.remove(); leafletMap = null; }
      leafletMap = L.map(el, { scrollWheelZoom: false }).setView([9.85, 39.65], 8);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 18
      }).addTo(leafletMap);

      sites.forEach(s => {
        const isOffice = s.type === "office";
        const marker = L.circleMarker([s.lat, s.lng], {
          radius: s.id === selectedId ? 10 : 7,
          fillColor: isOffice ? "#d1d5db" : "#f5c430",
          color: s.id === selectedId ? "#29A84A" : "#ffffff",
          weight: s.id === selectedId ? 3 : 1.5,
          opacity: 1,
          fillOpacity: 0.95
        }).addTo(leafletMap);
        marker.bindTooltip(s.name[lang], { direction: "top", offset: [0, -6] });
        marker.on("click", () => {
          selectedId = s.id;
          updateCard(s);
          leafletMap.panTo([s.lat, s.lng]);
        });
      });
    }

    function render() {
      const active = sites.find(s => s.id === selectedId) || sites[0];
      root.innerHTML = `
        <div class="vw-map-top">
          <div class="container">
            <span class="vw-map-kicker">${escapeHtml(copy.kicker)}</span>
            <h2>${escapeHtml(copy.heading)}</h2>
          </div>
        </div>
        <div class="vw-map-canvas">
          <button type="button" class="vw-map-toggle">${escapeHtml(viewMode === "map" ? copy.viewList : copy.viewMap)}</button>
          ${viewMode === "map" ? `
            <div class="vw-map-stage">
              <div id="vwdoRealHomeMap" class="vw-real-map"></div>
              <div class="vw-map-card">
                <span class="vw-map-card-region">${escapeHtml(active.region[lang])}</span>
                <h3>${escapeHtml(active.name[lang])}</h3>
                <p>${escapeHtml(active.desc[lang])}</p>
                <a href="${active.url}">${escapeHtml(copy.exploreSite)}</a>
              </div>
              <div class="vw-map-legend">
                <div><span class="vw-leg-dot is-active"></span>${escapeHtml(copy.legendActive)}</div>
                <div><span class="vw-leg-dot is-office"></span>${escapeHtml(copy.legendOffice)}</div>
              </div>
            </div>
          ` : `
            <div class="container vw-map-list-wrap">
              <div class="vw-map-list">
                ${sites.map(s => `
                  <a class="vw-map-list-item" href="${s.url}">
                    <span class="vw-map-card-region">${escapeHtml(s.region[lang])}</span>
                    <h3>${escapeHtml(s.name[lang])}</h3>
                    <p>${escapeHtml(s.desc[lang])}</p>
                    <span class="vw-map-list-go">${escapeHtml(copy.exploreSite)}</span>
                  </a>
                `).join("")}
              </div>
            </div>
          `}
        </div>`;

      root.querySelector(".vw-map-toggle").onclick = () => {
        viewMode = viewMode === "map" ? "list" : "map";
        render();
      };
      if (viewMode === "map") {
        ensureLeaflet(initRealMap);
      }
      observeReveals(root);
    }

    render();
  }

  function buildWhereWeWorkPage() {
    const root = document.getElementById("vwdo-where-root");
    const i18n = window.VWDO_LOCATIONS_I18N;
    const locations = window.VWDO_LOCATIONS_DATA;
    if (!root || !i18n || !locations) return;
    const lang = language();
    const t = i18n[lang] || i18n.en;

    const topStories = [
      { kicker: { en: "Education & Advocacy", am: "ትምህርት እና ቅስቀሳ" }, title: { en: "Global Action Week Celebrated Across Afar Schools", am: "ዓለም አቀፍ የትምህርት ሳምንት በአፋር ት/ቤቶች ተከበረ" }, url: "/news/global-action-week-afar-schools" },
      { kicker: { en: "Clean Water", am: "ንጹህ ውሃ" }, title: { en: "Daletiy Clean Water Pipeline Reaches Over 4,000 Residents", am: "የዳሌቲ ንጹህ ውሃ መስመር ከ4,000 በላይ ነዋሪዎችን ደረሰ" }, url: "/news/daletiy-clean-water-pipeline" },
      { kicker: { en: "Women & Girls", am: "ሴቶች እና ልጃገረዶች" }, title: { en: "Model Girls' Boarding Dormitory Achieves 96% Retention", am: "የሞዴል ሴቶች አዳሪ ማደሪያ 96% ማቆየት አስመዘገበ" }, url: "/news/girls-boarding-dormitory-retention" },
      { kicker: { en: "Emergency Relief", am: "የአደጋ ጊዜ እርዳታ" }, title: { en: "Food & Biscuit Distribution in Komame & Sefi Beret", am: "በኮማሜ እና ሰፊ በረት የምግብ እና ብስኩት ስርጭት" }, url: "/news/emergency-drought-response-komame-sefi-beret" },
      { kicker: { en: "Food Security", am: "የምግብ ዋስትና" }, title: { en: "Seed Provision Empowers 700 Farming Households in Kewet", am: "የምርጥ ዘር ስርጭት 700 ቤተሰቦችን በቀወት አበረታታ" }, url: "/news/seed-provision-kewet-woreda" },
      { kicker: { en: "Disability Inclusion", am: "የአካል ጉዳተኞች ተሳትፎ" }, title: { en: "Hope Center Phase 1 Construction Progresses in Afar", am: "በአፋር የተስፋ ማዕከል ምዕራፍ 1 ግንባታ እየተከናወነ ነው" }, url: "/news/hope-center-phase-1-progress" }
    ];

    root.innerHTML = `
      <section class="vw-loc-watch">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar vw-ed-bar-alert" aria-hidden="true"></span>
            <h2>${escapeHtml(t.fieldWatchTitle)}</h2>
          </div>
          <p class="vw-prog-focus-copy">
            ${escapeHtml(t.fieldWatchIntro)}
            <span class="vw-prog-focus-mark">${escapeHtml(t.fieldWatchHighlight)}</span>
          </p>
          <div class="vw-prog-grid">
            ${locations.map(loc => `
              <a class="vw-prog-card vw-loc-card" href="/location/${loc.slug}">
                <div class="vw-prog-card-media">
                  <img src="${loc.img}" alt="${escapeHtml(loc.name[lang] || loc.name.en)}" loading="lazy">
                </div>
                <div class="vw-prog-card-body vw-loc-card-body">
                  <div class="vw-prog-card-head">
                    <h3>${escapeHtml(loc.name[lang] || loc.name.en)}</h3>
                    <span aria-hidden="true">&rsaquo;</span>
                  </div>
                  <p>${escapeHtml(loc.cardSummary[lang] || loc.cardSummary.en)}</p>
                </div>
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="vw-loc-stories">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" aria-hidden="true"></span>
            <h2>${escapeHtml(t.topStoriesTitle)}</h2>
          </div>
          <ul class="vw-ed-press-grid">
            ${topStories.map(s => `
              <li>
                <a href="${s.url}">
                  <span class="vw-ed-card-kicker">${escapeHtml(s.kicker[lang] || s.kicker.en)}</span>
                  <strong>${escapeHtml(s.title[lang] || s.title.en)}</strong>
                </a>
              </li>
            `).join("")}
          </ul>
        </div>
      </section>`;

    observeReveals(root);
  }

  function buildLocationDetailPage() {
    const root = document.getElementById("vwdo-location-root");
    const i18n = window.VWDO_LOCATIONS_I18N;
    const locations = window.VWDO_LOCATIONS_DATA;
    if (!root || !i18n || !locations) return;
    const lang = language();
    const t = i18n[lang] || i18n.en;
    const parts = window.location.pathname.split("/").filter(Boolean);
    const slug = new URLSearchParams(window.location.search).get("slug") || (parts[0] === "location" ? parts[1] : "");
    const loc = locations.find(l => l.slug === slug) || locations[0];
    const name = loc.name[lang] || loc.name.en;
    const shareUrl = encodeURIComponent(window.location.href);
    const shareTitle = encodeURIComponent(name);

    document.title = `${name} — VWDO`;
    root.innerHTML = `
      <div class="vw-out-hero">
        <img src="${loc.img}" alt="${escapeHtml(name)}">
      </div>
      <section class="vw-out-band">
        <div class="container vw-out-band-grid">
          <div>
            <span class="vw-out-kicker">${escapeHtml(loc.kicker[lang] || loc.kicker.en)}</span>
            <h1>${escapeHtml(name)}</h1>
            <div class="vw-loc-band-meta">
              <span class="vw-loc-alert-tag">△ ${escapeHtml(t.alertTag)}</span>
              <div class="vw-loc-share">
                <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
                <a href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
                <a href="mailto:?subject=${shareTitle}&body=${shareUrl}" aria-label="Email">✉</a>
              </div>
            </div>
          </div>
          <p>${escapeHtml(loc.overview[lang] || loc.overview.en)}</p>
        </div>
      </section>

      <section class="vw-loc-alert-band">
        <div class="container vw-loc-alert-grid">
          <div>
            <div class="vw-loc-alert-head">
              <span aria-hidden="true">△</span>
              <h2>${escapeHtml(loc.alertTitle[lang] || loc.alertTitle.en)}</h2>
            </div>
            <ul>
              ${(loc.alertBullets[lang] || loc.alertBullets.en).map(b => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
            <a class="vw-loc-alert-link" href="hope-center.html">${escapeHtml(t.learnMore)}</a>
          </div>
          <div class="vw-loc-alert-cta">
            <a href="donate.html" class="vw-loc-donate-white">${escapeHtml(t.donateBtn)} &rsaquo;</a>
          </div>
        </div>
      </section>

      <section class="vw-loc-facts-sec">
        <div class="container vw-loc-facts-grid">
          <div class="vw-loc-facts-col">
            <div class="vw-ed-header">
              <span class="vw-ed-bar" aria-hidden="true"></span>
              <h2>${escapeHtml(t.siteFactsTitle)}</h2>
            </div>
            <ul>
              ${(loc.facts[lang] || loc.facts.en).map(f => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
          <div class="vw-loc-facts-col">
            <div class="vw-ed-header">
              <span class="vw-ed-bar" aria-hidden="true"></span>
              <h2>${escapeHtml(t.vwdoResponseTitle)}</h2>
            </div>
            <ul>
              ${(loc.response[lang] || loc.response.en).map(r => `<li>${escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      <section class="vw-loc-briefing">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" aria-hidden="true"></span>
            <h2>${escapeHtml(t.briefingTitle)}</h2>
          </div>
          <p class="vw-loc-brief-intro">${escapeHtml(loc.briefingIntro[lang] || loc.briefingIntro.en)}</p>
          <div class="vw-loc-accordions">
            ${(loc.accordions[lang] || loc.accordions.en).map(item => `
              <details class="vw-loc-acc">
                <summary>${escapeHtml(item.q)}</summary>
                <p>${escapeHtml(item.a)}</p>
              </details>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="vw-out-stories">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" aria-hidden="true"></span>
            <h2>${escapeHtml(t.newsTitle)}</h2>
          </div>
          <div class="vw-ed-grid">
            <article class="vw-ed-card">
              <div class="vw-ed-card-media">
                <img src="assets/img/projects/global-action-week-gaw-1.jpg" alt="Global Action Week" loading="lazy">
              </div>
              <div class="vw-ed-card-body">
                <span class="vw-ed-card-kicker">${escapeHtml(loc.kicker[lang] || loc.kicker.en)}</span>
                <h3>Global Action Week (GAW) Celebrated Across Afar Schools</h3>
                <a class="vw-ed-card-cta" href="/news/global-action-week-afar-schools">${escapeHtml(t.learnMore)}</a>
              </div>
            </article>
            <article class="vw-ed-card">
              <div class="vw-ed-card-media">
                <img src="assets/img/projects/relief-food-komame-kg-1.jpg" alt="Emergency Drought Response" loading="lazy">
              </div>
              <div class="vw-ed-card-body">
                <span class="vw-ed-card-kicker">${escapeHtml(t.alertTag)}</span>
                <h3>Emergency Drought Response &amp; School Feeding</h3>
                <a class="vw-out-story-pill" href="donate.html">${escapeHtml(t.supportWork)}</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="vw-out-reports">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" aria-hidden="true"></span>
            <h2>${escapeHtml(t.reportsTitle)}</h2>
          </div>
          <ul class="vw-out-report-list">
            <li>
              <a class="vw-out-report-row" href="/news/vwdo-2026-annual-report">
                <span class="vw-out-report-badge">${escapeHtml(t.reportBadge)}</span>
                <div class="vw-out-report-meta">
                  <strong>VWDO 2026 Organizational Profile &amp; Annual Impact Report</strong>
                  <time>December 16, 2026</time>
                </div>
              </a>
            </li>
            <li>
              <a class="vw-out-report-row" href="resources.html">
                <span class="vw-out-report-badge">${escapeHtml(t.reportBadge)}</span>
                <div class="vw-out-report-meta">
                  <strong>${escapeHtml(name)} Field Assessment &amp; Beneficiary Summary</strong>
                  <time>November 20, 2026</time>
                </div>
              </a>
            </li>
          </ul>

          <div class="vw-ed-press" style="margin-top:3rem;">
            <div class="vw-ed-header">
              <span class="vw-ed-bar" aria-hidden="true"></span>
              <h2>${escapeHtml(t.pressTitle)}</h2>
            </div>
            <ul class="vw-ed-press-grid">
              <li><a href="/news/japan-embassy-komame-high-school"><strong>VWDO &amp; Embassy of Japan Inaugurate Komame High School Expansion</strong><time>December 23, 2026</time></a></li>
              <li><a href="/news/daletiy-clean-water-pipeline"><strong>Daletiy Clean Water Pipeline Reaches Over 4,000 Pastoralist Residents</strong><time>December 22, 2026</time></a></li>
            </ul>
            <div class="vw-ed-media-wrap">
              <a class="vw-ed-media-link" href="news.html">${escapeHtml(t.loadMore)}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="vw-loc-quote-band">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" style="background:#fff;" aria-hidden="true"></span>
            <h2 style="color:#fff;">${escapeHtml(t.storiesTitle)}</h2>
          </div>
          <div class="vw-loc-quote-stage">
            <div class="vw-loc-quote-photo">
              <img src="${loc.quoteImg}" alt="${escapeHtml(name)}">
            </div>
            <blockquote class="vw-loc-quote-card">
              <span class="vw-loc-quote-mark" aria-hidden="true">“</span>
              <p>${escapeHtml(lang === "am" ? loc.quote.amText : loc.quote.text)}</p>
              <a href="news.html">${escapeHtml(t.learnMore)}</a>
            </blockquote>
          </div>
          <div class="vw-loc-quote-attr">
            <strong>${escapeHtml(lang === "am" ? loc.quote.amAuthor : loc.quote.author)}</strong>
            <span>${escapeHtml(loc.quote.place)}</span>
          </div>
        </div>
      </section>

      <section class="vw-loc-donate-sec">
        <div class="container">
          <div class="vw-loc-donate-box">
            <div>
              <h2>${escapeHtml(t.donateNowTitle)}</h2>
              <p>${escapeHtml(t.donateNowDesc)}</p>
            </div>
            <a href="donate.html" class="vw-loc-give-btn">${escapeHtml(t.giveToday)} ♡</a>
          </div>
        </div>
      </section>`;

    root.querySelectorAll('a[href="donate.html"]').forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        const modalBtn = document.querySelector(".global-donate");
        if (modalBtn) modalBtn.click();
      });
    });
    observeReveals(root);
  }

  function buildProgramsPage() {
    const root = document.getElementById("vwdo-programs-root");
    const i18n = window.VWDO_PROGRAMS_I18N;
    const programs = window.VWDO_PROGRAMS_DATA;
    const nodes = window.VWDO_STRATEGIC_NODES;
    if (!root || !i18n || !programs || !nodes) return;
    const lang = language();
    const t = i18n[lang] || i18n.en;

    root.innerHTML = `
      <div class="vw-prog-hero">
        <img src="assets/img/projects/asgefen-school-exterior.jpg" alt="${escapeHtml(t.heroTitle)}">
      </div>
      <section class="vw-prog-intro-wrap">
        <div class="vw-prog-intro-card">
          <div class="vw-prog-intro-top">
            <span>${escapeHtml(t.orgName)}</span>
            <a class="vw-prog-explore" href="#where-we-focus">${escapeHtml(t.exploreGoals)} ⌄</a>
          </div>
          <h1>${escapeHtml(t.heroTitle)}</h1>
          <p>${escapeHtml(t.heroDesc)}</p>
        </div>
      </section>

      <section id="where-we-focus" class="vw-prog-focus">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" aria-hidden="true"></span>
            <h2>${escapeHtml(t.focusTitle)}</h2>
          </div>
          <p class="vw-prog-focus-copy">
            ${escapeHtml(t.focusDesc)}
            <span class="vw-prog-focus-mark">${escapeHtml(t.focusHighlight)}</span>
          </p>

          <div class="vw-prog-grid">
            ${programs.map(p => `
              <a class="vw-prog-card${p.featured ? " is-featured" : ""}" href="/outcome/${p.slug}">
                <div class="vw-prog-card-media">
                  <img src="${p.img}" alt="${escapeHtml(p.title[lang] || p.title.en)}" loading="lazy">
                </div>
                <div class="vw-prog-card-body">
                  <div class="vw-prog-card-head">
                    <h3>${escapeHtml(p.title[lang] || p.title.en)}</h3>
                    <span aria-hidden="true">&rsaquo;</span>
                  </div>
                  <p>${escapeHtml(p.cardSummary[lang] || p.cardSummary.en)}</p>
                </div>
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="vw-prog-going">
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar" aria-hidden="true"></span>
            <h2>${escapeHtml(t.goingTitle)}</h2>
          </div>
          <p class="vw-prog-going-copy">
            ${escapeHtml(t.goingDesc)}
            <a href="about.html#strategic-objectives">${escapeHtml(t.goingLink)}</a>
          </p>

          <div class="vw-prog-wheel">
            <div class="vw-prog-wheel-ring" aria-hidden="true">
              <span class="vw-wheel-spoke vw-spoke-1"></span>
              <span class="vw-wheel-spoke vw-spoke-2"></span>
              <span class="vw-wheel-spoke vw-spoke-3"></span>
            </div>
            <div class="vw-prog-nodes">
              ${nodes.map((n, idx) => `
                <div class="vw-prog-node vw-node-${idx + 1}">
                  <span class="vw-prog-node-icon" aria-hidden="true">${n.icon}</span>
                  <span class="vw-prog-node-label">${escapeHtml(n.label[lang] || n.label.en)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>`;

    observeReveals(root);
  }

  function buildOutcomePage() {
    const root = document.getElementById("vwdo-outcome-root");
    const i18n = window.VWDO_PROGRAMS_I18N;
    const programs = window.VWDO_PROGRAMS_DATA;
    if (!root || !i18n || !programs) return;
    const lang = language();
    const t = i18n[lang] || i18n.en;
    const parts = window.location.pathname.split("/").filter(Boolean);
    const slug = new URLSearchParams(window.location.search).get("slug") || (parts[0] === "outcome" ? parts[1] : "");
    const prog = programs.find(p => p.slug === slug) || programs[0];
    let activeGoal = 0;

    function renderOutcome() {
      const goals = prog.goals || [];
      const g = goals[activeGoal] || goals[0];
      document.title = `${prog.title[lang] || prog.title.en} — VWDO`;

      root.innerHTML = `
        <div class="vw-out-hero">
          <img src="${prog.img}" alt="${escapeHtml(prog.title[lang] || prog.title.en)}">
        </div>
        <section class="vw-out-band">
          <div class="container vw-out-band-grid">
            <div>
              <span class="vw-out-kicker">${escapeHtml(t.outcomeKicker)}</span>
              <h1>${escapeHtml(prog.title[lang] || prog.title.en)}</h1>
            </div>
            <p>${escapeHtml(prog.overview[lang] || prog.overview.en)}</p>
          </div>
        </section>

        ${g ? `
          <section class="vw-out-goals">
            <div class="container">
              <div class="vw-out-goals-top">
                <div>
                  <div class="vw-ed-header">
                    <span class="vw-ed-bar" aria-hidden="true"></span>
                    <h2>${escapeHtml(t.goalsTitle)}</h2>
                  </div>
                  <p class="vw-out-goals-intro">${escapeHtml(t.goalsIntro)}</p>
                </div>
                <div class="vw-out-steps" role="tablist" aria-label="${escapeHtml(t.goalsTitle)}">
                  ${goals.map((_, idx) => `
                    <button type="button" class="vw-out-step${idx === activeGoal ? " active" : ""}" data-goal-idx="${idx}">${idx + 1}</button>
                  `).join("")}
                </div>
              </div>

              <div class="vw-out-goal-stage">
                <div class="vw-out-goal-media">
                  <img src="${g.img}" alt="${escapeHtml(g.title[lang] || g.title.en)}">
                </div>
                <div class="vw-out-goal-card">
                  <h3>${escapeHtml(g.title[lang] || g.title.en)}</h3>
                  <hr>
                  <strong>${escapeHtml(t.howWeGetThere)}</strong>
                  <ul>
                    ${(g.steps[lang] || g.steps.en).map(s => `<li>${escapeHtml(s)}</li>`).join("")}
                  </ul>
                  <a class="vw-out-goal-link" href="${prog.projectsUrl}">${escapeHtml(t.seeProjects)} &rarr;</a>
                </div>
              </div>
            </div>
          </section>
        ` : ""}

        ${(prog.stories && prog.stories.length) ? `
          <section class="vw-out-stories">
            <div class="container">
              <div class="vw-ed-grid">
                ${prog.stories.map((st, idx) => `
                  <article class="vw-ed-card">
                    <div class="vw-ed-card-media">
                      <img src="${st.img}" alt="${escapeHtml(st.title[lang] || st.title.en)}" loading="lazy">
                    </div>
                    <div class="vw-ed-card-body">
                      <span class="vw-ed-card-kicker">${escapeHtml(st.kicker[lang] || st.kicker.en)}</span>
                      <h3>${escapeHtml(st.title[lang] || st.title.en)}</h3>
                      <a class="${idx === 0 ? "vw-out-story-pill" : "vw-ed-card-cta"}" href="${st.url}">${escapeHtml(t.learnMore)}</a>
                    </div>
                  </article>
                `).join("")}
              </div>
            </div>
          </section>
        ` : ""}

        ${(prog.reports && prog.reports.length) ? `
          <section class="vw-out-reports">
            <div class="container">
              <div class="vw-ed-header">
                <span class="vw-ed-bar" aria-hidden="true"></span>
                <h2>${escapeHtml(t.reportsTitle)}</h2>
              </div>
              <ul class="vw-out-report-list">
                ${prog.reports.map(r => `
                  <li>
                    <a class="vw-out-report-row" href="${r.url}">
                      <span class="vw-out-report-badge">${escapeHtml(t.reportBadge)}</span>
                      <div class="vw-out-report-meta">
                        <strong>${escapeHtml(r.title[lang] || r.title.en)}</strong>
                        <time>${escapeHtml(r.date[lang] || r.date.en)}</time>
                      </div>
                    </a>
                  </li>
                `).join("")}
              </ul>
              <div class="vw-ed-media-wrap">
                <a class="vw-ed-media-link" href="resources.html">${escapeHtml(t.loadMore)}</a>
              </div>
            </div>
          </section>
        ` : ""}`;

      root.querySelectorAll("[data-goal-idx]").forEach(btn => {
        btn.onclick = () => {
          activeGoal = Number(btn.dataset.goalIdx);
          renderOutcome();
        };
      });
      observeReveals(root);
    }

    renderOutcome();
  }

  function buildArticlePage() {
    const root = document.getElementById("vwdo-article-view");
    if (!root) return;
    const lang = language();
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    const slug = new URLSearchParams(window.location.search).get("slug") || (pathParts[0] === "news" ? pathParts[1] : "");

    fetchArticlesList()
      .then(list => {
        const published = list.filter(a => a.status === "published");
        const art = published.find(a => a.slug === slug) || published[0];
        if (!art) return;
        const title = art.title[lang] || art.title.en;
        const cat = art.category[lang] || art.category.en;
        const date = art.date[lang] || art.date.en;
        const excerpt = art.excerpt[lang] || art.excerpt.en;
        const related = published.filter(a => a.slug !== art.slug).slice(0, 2);
        const backLabel = lang === "am" ? "← ወደ ዜና እና ዝግጅቶች ተመለስ" : "← Back to News & features";
        const relatedHeading = lang === "am" ? "ተዛማጅ ዜናዎች" : "Related stories";
        const shareUrl = encodeURIComponent(window.location.href);
        const shareTitle = encodeURIComponent(title);

        document.title = `${title} — VWDO`;
        root.innerHTML = `
          <div class="vw-art-hero">
            <img src="${art.coverImage}" alt="${escapeHtml(title)}">
          </div>
          <div class="vw-art-header-card">
            <div class="vw-art-header-top">
              <span class="vw-art-kicker">${escapeHtml(cat)}</span>
              <div class="vw-art-share" aria-label="Share article">
                <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">f</a>
                <a href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">in</a>
                <a href="mailto:?subject=${shareTitle}&body=${shareUrl}" aria-label="Share via Email">✉</a>
                <button type="button" id="vwArtCopy" aria-label="Copy link">🔗</button>
              </div>
            </div>
            <h1>${escapeHtml(title)}</h1>
            <time class="vw-art-date">${escapeHtml(date)}</time>
          </div>

          <article class="vw-art-body">
            <p class="vw-art-lead">${escapeHtml(excerpt)}</p>
            ${(art.sections || []).map((sec, idx) => `
              ${sec.heading && (sec.heading[lang] || sec.heading.en)
                ? `<h2 class="vw-art-subheading">${escapeHtml(sec.heading[lang] || sec.heading.en)}</h2>`
                : ""}
              ${(sec.paragraphs && (sec.paragraphs[lang] || sec.paragraphs.en) || []).map(p => `<p>${escapeHtml(p)}</p>`).join("")}
              ${idx === 0 && art.galleryImage ? `
                <figure class="vw-art-figure">
                  <img src="${art.galleryImage}" alt="${escapeHtml((art.galleryCaption && (art.galleryCaption[lang] || art.galleryCaption.en)) || title)}">
                  <figcaption class="vw-art-caption">
                    <p>${escapeHtml((art.galleryCaption && (art.galleryCaption[lang] || art.galleryCaption.en)) || "")}</p>
                    <small>${escapeHtml((art.galleryCredit && (art.galleryCredit[lang] || art.galleryCredit.en)) || "")}</small>
                  </figcaption>
                </figure>
              ` : ""}
            `).join("")}

            <div class="vw-art-back-wrap">
              <a class="vw-art-back" href="/news.html">${escapeHtml(backLabel)}</a>
            </div>
          </article>

          ${related.length ? `
            <section class="vw-art-related">
              <div class="container">
                <div class="vw-ed-header">
                  <span class="vw-ed-bar" aria-hidden="true"></span>
                  <h2>${escapeHtml(relatedHeading)}</h2>
                </div>
                <div class="vw-ed-compact-grid">
                  ${related.map(r => `
                    <a class="vw-ed-compact-card" href="/news/${r.slug}">
                      <div class="vw-ed-compact-media">
                        <img src="${r.coverImage}" alt="${escapeHtml(r.title[lang] || r.title.en)}">
                      </div>
                      <div class="vw-ed-compact-body">
                        <span class="vw-ed-card-kicker">${escapeHtml(r.category[lang] || r.category.en)}</span>
                        <h3>${escapeHtml(r.title[lang] || r.title.en)}</h3>
                        <time>${escapeHtml(r.date[lang] || r.date.en)}</time>
                      </div>
                    </a>
                  `).join("")}
                </div>
              </div>
            </section>
          ` : ""}`;

        const copyBtn = root.querySelector("#vwArtCopy");
        if (copyBtn && navigator.clipboard) {
          copyBtn.onclick = () => {
            navigator.clipboard.writeText(window.location.href);
            copyBtn.textContent = "✓";
            setTimeout(() => { copyBtn.textContent = "🔗"; }, 1500);
          };
        }
        observeReveals(root);
      })
      .catch(() => {});
  }

  function buildOrgTree() {
    const container = document.getElementById("vwdo-org-tree");
    const tiers = window.VWDO_ORG_TIERS;
    const i18n = window.VWDO_ORG_I18N;
    if (!container || !tiers || !i18n) return;
    const lang = language();
    const t = i18n[lang] || i18n.en;
    let activeIndex = 0;

    function render() {
      const current = tiers[activeIndex];
      container.innerHTML = `
        <div class="vw-org-wrap" role="region" aria-label="${escapeHtml(t.treeAria)}">
          <p class="vw-org-hint">${escapeHtml(t.selectHint)}</p>
          <div class="vw-org-list">
            ${tiers.map((tier, idx) => `
              <div class="vw-org-tier-row${idx === activeIndex ? " is-active" : ""}${idx < activeIndex ? " is-ancestor" : ""}">
                ${idx > 0 ? `<svg class="vw-org-connector" viewBox="0 0 40 32" width="40" height="32" aria-hidden="true"><path class="vw-org-line" d="M20 0 L20 32"/></svg>` : ""}
                <button type="button" class="vw-org-node${idx === activeIndex ? " active" : ""}" data-tier-idx="${idx}" aria-expanded="${idx === activeIndex}">
                  <span class="vw-org-badge">${escapeHtml(tier.badge[lang] || tier.badge.en)}</span>
                  <strong class="vw-org-title">${escapeHtml(tier.title[lang] || tier.title.en)}</strong>
                  <span class="vw-org-sub">${escapeHtml(tier.subtitle[lang] || tier.subtitle.en)}</span>
                </button>
              </div>
            `).join("")}
          </div>
          <div class="vw-org-detail" aria-live="polite">
            <div class="vw-org-detail-head">
              <div class="vw-org-avatar" aria-hidden="true">${current.level === 3 ? '<img src="assets/img/beletew-mengesha.jpg" alt="Beletew Mengesha" style="width:100%;height:100%;object-fit:cover;object-position:top;border-radius:50%;">' : current.level}</div>
              <div>
                <span class="vw-org-badge">${escapeHtml(current.badge[lang] || current.badge.en)}</span>
                <h3>${escapeHtml(current.title[lang] || current.title.en)}</h3>
                <p class="vw-org-detail-sub">${escapeHtml(current.subtitle[lang] || current.subtitle.en)}</p>
              </div>
            </div>
            <div class="vw-org-detail-body">
              <div class="vw-org-detail-block">
                <strong>${escapeHtml(t.mandateLabel)}</strong>
                <p>${escapeHtml(current.mandate[lang] || current.mandate.en)}</p>
              </div>
              <div class="vw-org-detail-block">
                <strong>${escapeHtml(t.responsibilitiesLabel)}</strong>
                <ul>
                  ${(current.responsibilities[lang] || current.responsibilities.en).map(r => `<li>${escapeHtml(r)}</li>`).join("")}
                </ul>
              </div>
              <div class="vw-org-detail-contact">
                <strong>${escapeHtml(t.contactsLabel)}:</strong>
                <span>${escapeHtml(current.contacts[lang] || current.contacts.en)}</span>
              </div>
            </div>
          </div>
        </div>`;

      container.querySelectorAll(".vw-org-node").forEach(btn => {
        btn.addEventListener("click", () => {
          activeIndex = Number(btn.dataset.tierIdx);
          render();
          container.querySelectorAll(".vw-org-tier-row, .vw-org-detail").forEach(el => el.classList.add("is-visible"));
        });
      });
    }

    render();
  }
  function buildFooter() {
    const partners = window.VWDO_PARTNERS || [];
    const lang = language();
    const partnersStrip = partners.length ? `
      <div class="global-footer-partners">
        <div class="global-footer-partners-inner">
          <span class="global-footer-partners-label">${escapeHtml(partnerI18n("footerLabel"))}:</span>
          <ul class="global-footer-partners-list">
            ${partners.map(p => {
              const label = p.shortName[lang] || p.shortName.en;
              const full = p.name[lang] || p.name.en;
              const content = `<span class="global-footer-partner-mark">${renderPartnerLogo(p)}</span><span class="sr-only">${escapeHtml(full)}</span>`;
              return `<li>${p.url
                ? `<a class="global-footer-partner-pill" href="${p.url}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(full)}" aria-label="${escapeHtml(full)}">${content}</a>`
                : `<span class="global-footer-partner-pill" title="${escapeHtml(full)}" aria-label="${escapeHtml(full)}">${content}</span>`}</li>`;
            }).join("")}
          </ul>
        </div>
      </div>` : "";

    const footer = document.createElement("footer");
    footer.className = "global-footer";
    footer.innerHTML = `
      <div class="global-footer-top">
        <div class="global-footer-main">
          <div class="global-footer-nav-col">
            <a class="global-footer-alert" href="projects.html">
              <span class="global-footer-alert-icon" aria-hidden="true">△</span>
              <span>Projects</span>
            </a>
            <div class="global-footer-links-grid">
              <a href="about.html">${text("who")}</a>
              <a href="get-involved.html#vacancies">Careers</a>
              <a href="where-we-work.html">${text("where")}</a>
              <a href="contact.html">${text("contact")}</a>
              <a href="programs.html">${text("what")}</a>
              <a href="donate.html">Donor Help</a>
              <a href="get-involved.html">How to Help</a>
              <a href="resources.html">Annual Report</a>
              <a href="news.html">${text("news")}</a>
              <a href="hope-center.html">Hope Center</a>
            </div>
          </div>

          <div class="global-footer-efficiency-col">
            <h2>${text("efficiency")}</h2>
            <div class="global-efficiency-row">
              <div class="global-efficiency-chart" aria-hidden="true"></div>
              <div class="global-efficiency-info">
                <ul class="global-efficiency-labels">
                  <li><span class="dot dot-program"></span><strong>86%</strong> Program services</li>
                  <li><span class="dot dot-admin"></span><strong>8%</strong> Management and general</li>
                  <li><span class="dot dot-fund"></span><strong>6%</strong> Fundraising</li>
                </ul>
                <a class="global-footer-donate" href="donate.html">${text("donate")} <span aria-hidden="true">♡</span></a>
              </div>
            </div>
          </div>

          <div class="global-footer-newsletter">
            <h2>${text("newsletter")}</h2>
            <p>${text("newsletterText")} <button type="button" class="global-subscribe-trigger">${text("subscribe")}</button></p>
            <form class="global-newsletter-form" hidden>
              <input type="email" aria-label="Email" placeholder="Email" required>
              <button type="submit">${text("subscribe")}</button>
            </form>
            <h3>${text("follow")}</h3>
            <div class="global-socials">
              <a href="https://facebook.com" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
              </a>
              <a href="https://instagram.com" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="https://youtube.com" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      ${partnersStrip}
      <div class="global-footer-bottom">
        <div class="global-footer-bottom-inner">
          <div class="global-footer-legal">
            <p class="global-footer-sites">
              VWDO Websites:
              <a href="index.html">Home</a> ·
              <a href="projects.html">Projects</a> ·
              <a href="hope-center.html">Hope Center</a> ·
              <a href="gallery.html">Gallery</a> ·
              <a href="resources.html">Resources</a> ·
              <a href="login.html">Staff Login</a>
            </p>
            <p class="global-footer-policies">
              <a href="contact.html">${text("legal")}</a> ·
              <a href="contact.html">${text("terms")}</a> ·
              <a href="resources.html">Publications &amp; Reports</a> ·
              <a href="contact.html">${text("contact")}</a>
            </p>
            <p>${text("legalNotice")}</p>
            <p>${text("copyright")}</p>
          </div>
          <form class="global-footer-search" role="search">
            <input type="search" aria-label="${escapeHtml(text("search"))}" placeholder="${escapeHtml(text("search"))} VWDO...">
            <button type="submit">⌕ ${escapeHtml(text("search"))}</button>
          </form>
        </div>
      </div>`;
    document.querySelectorAll(".site-footer").forEach(el => el.remove());
    const cookieBanner = document.querySelector(".cookie-banner");
    if (cookieBanner) {
      document.body.insertBefore(footer, cookieBanner);
    } else {
      document.body.appendChild(footer);
    }

    const footerSearch = footer.querySelector(".global-footer-search");
    if (footerSearch) {
      footerSearch.addEventListener("submit", e => {
        e.preventDefault();
        const q = footerSearch.querySelector("input").value.trim();
        openSearchModal(q);
      });
    }

    const trigger = footer.querySelector(".global-subscribe-trigger");
    const form = footer.querySelector(".global-newsletter-form");
    if (trigger && form) {
      trigger.addEventListener("click", () => {
        form.hidden = !form.hidden;
        if (!form.hidden) form.querySelector("input").focus();
      });
    }
  }

  function loadAmharicFont() {
    if (document.getElementById("vwdo-amharic-font")) return;
    const link = document.createElement("link");
    link.id = "vwdo-amharic-font";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }

  function applyTextTranslations() {
    if (language() !== "am") return;
    loadAmharicFont();
    const cacheKey = "vwdo-am-cache-v1";
    let cache = {};
    try { cache = JSON.parse(localStorage.getItem(cacheKey) || "{}"); } catch { cache = {}; }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const pendingNodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement || /SCRIPT|STYLE|NOSCRIPT/.test(node.parentElement.tagName)) continue;
      const normalized = node.nodeValue.replace(/\s+/g, " ").trim();
      if (!normalized || !/[A-Za-z]/.test(normalized)) continue;
      if (exactText[normalized]) {
        node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), exactText[normalized].am);
      } else if (cache[normalized]) {
        node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), cache[normalized]);
      } else if (normalized.length >= 2 && normalized !== "VWDO") {
        pendingNodes.push({ node, text: normalized });
      }
    }

    const placeholders = {
      "Search VWDO projects, schools, programs...": "የVWDO ፕሮጀክቶችን፣ ት/ቤቶችን፣ ፕሮግራሞችን ፈልግ...",
      "Email": "ኢሜይል"
    };
    document.querySelectorAll("[placeholder]").forEach(el => {
      if (placeholders[el.placeholder]) el.placeholder = placeholders[el.placeholder];
    });
    document.querySelectorAll("option").forEach(el => {
      const t = el.textContent.trim();
      if (exactText[t]) el.textContent = exactText[t].am;
      else if (cache[t]) el.textContent = cache[t];
    });

    if (pendingNodes.length) {
      const unique = Array.from(new Set(pendingNodes.map(item => item.text)));
      const chunks = [];
      let current = [];
      let len = 0;
      unique.forEach(str => {
        if (len + str.length > 1400 && current.length) {
          chunks.push(current);
          current = [];
          len = 0;
        }
        current.push(str);
        len += str.length + 1;
      });
      if (current.length) chunks.push(current);

      chunks.forEach(async chunk => {
        try {
          const joined = chunk.join("\n");
          const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=am&dt=t&q=${encodeURIComponent(joined)}`;
          const res = await fetch(url);
          if (!res.ok) return;
          const data = await res.json();
          const translatedFull = (data[0] || []).map(part => part[0]).join("");
          const parts = translatedFull.split("\n");
          if (parts.length === chunk.length) {
            chunk.forEach((orig, idx) => {
              const amText = (parts[idx] || "").trim();
              if (amText) cache[orig] = amText;
            });
            try { localStorage.setItem(cacheKey, JSON.stringify(cache)); } catch {}
            pendingNodes.forEach(item => {
              if (cache[item.text]) {
                item.node.nodeValue = item.node.nodeValue.replace(item.node.nodeValue.trim(), cache[item.text]);
              }
            });
          }
        } catch {}
      });
    }
  }

  let sharedObserver = null;

  function observeReveals(scope = document) {
    const selector = [
      "main section:not(.hero-mesa):not(.page-hero) h1",
      "main section:not(.hero-mesa):not(.page-hero) h2",
      "main section:not(.hero-mesa):not(.page-hero) h3",
      "main section:not(.hero-mesa):not(.page-hero) h4",
      "main section:not(.hero-mesa):not(.page-hero) h5",
      "main section:not(.hero-mesa):not(.page-hero) h6",
      "main section:not(.hero-mesa):not(.page-hero) p",
      "main section:not(.hero-mesa):not(.page-hero) li",
      "main section:not(.hero-mesa):not(.page-hero) blockquote",
      "main section:not(.hero-mesa):not(.page-hero) label",
      "main section:not(.hero-mesa):not(.page-hero) summary",
      "main section:not(.hero-mesa):not(.page-hero) td",
      "main section:not(.hero-mesa):not(.page-hero) th",
      "main section:not(.hero-mesa):not(.page-hero) img",
      "main section:not(.hero-mesa):not(.page-hero) .eyebrow",
      "main section:not(.hero-mesa):not(.page-hero) .badge",
      "main section:not(.hero-mesa):not(.page-hero) .btn",
      "main section:not(.hero-mesa):not(.page-hero) .card",
      "main section:not(.hero-mesa):not(.page-hero) .link-card",
      "main section:not(.hero-mesa):not(.page-hero) .location-card",
      "main section:not(.hero-mesa):not(.page-hero) .stat-item",
      "main section:not(.hero-mesa):not(.page-hero) .project-card",
      "main section:not(.hero-mesa):not(.page-hero) .vw-showcase-card",
      "main section:not(.hero-mesa):not(.page-hero) .vw-partner-item",
      "main section:not(.hero-mesa):not(.page-hero) .vw-org-tier-row",
      "main section:not(.hero-mesa):not(.page-hero) .vw-org-detail",
      "main section:not(.hero-mesa):not(.page-hero) .vw-founder-heading",
      "main section:not(.hero-mesa):not(.page-hero) .vw-founder-portrait",
      "main section:not(.hero-mesa):not(.page-hero) .vw-founder-card",
      "main section:not(.hero-mesa):not(.page-hero) .circle-photo",
      "main section:not(.hero-mesa):not(.page-hero) .form-box",
      "main section:not(.hero-mesa):not(.page-hero) .tabs-nav",
      ".vw-ed-header",
      ".vw-ed-hero",
      ".vw-ed-card",
      ".vw-ed-compact-card",
      ".vw-ed-press-grid li",
      ".vw-home-stat",
      ".vw-home-eff-card",
      ".vw-prog-card",
      ".vw-art-header-card",
      ".vw-art-subheading",
      ".vw-art-body p",
      ".vw-art-figure",
      ".global-footer-main > div",
      ".global-footer-partners",
      ".global-footer-bottom-inner > div"
    ].join(", ");

    const targets = Array.from(scope.querySelectorAll(selector)).filter(el => !el.classList.contains("vw-reveal"));
    const vennSvg = scope.querySelector(".vw-venn-svg");
    if (!targets.length && !vennSvg) return;

    targets.forEach((el, index) => {
      el.classList.add("vw-reveal");
      if (el.classList.contains("icon-card")) el.classList.add("vw-reveal-right");
      el.style.transitionDelay = `${(index % 4) * 55}ms`;
    });

    if (!("IntersectionObserver" in window)) {
      targets.forEach(el => el.classList.add("is-visible"));
      if (vennSvg) vennSvg.classList.add("is-visible");
      return;
    }

    if (!sharedObserver) {
      sharedObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    }

    targets.forEach(el => sharedObserver.observe(el));
    if (vennSvg) sharedObserver.observe(vennSvg);
  }

  function initScrollReveal() {
    observeReveals(document);
  }

  function initProjectShowcase() {
    const wrap = document.querySelector(".vw-showcase-wrap");
    if (!wrap) return;
    const cards = Array.from(wrap.querySelectorAll(".vw-showcase-card"));
    const prev = wrap.querySelector(".vw-showcase-prev");
    const next = wrap.querySelector(".vw-showcase-next");
    if (cards.length <= 3) return;
    let start = 0;
    function render() {
      cards.forEach((card, idx) => {
        const visible = idx >= start && idx < start + 3;
        card.hidden = !visible;
        if (visible) card.classList.add("is-visible");
      });
    }
    if (prev) prev.addEventListener("click", () => {
      start = start === 0 ? Math.max(0, cards.length - 3) : start - 1;
      render();
    });
    if (next) next.addEventListener("click", () => {
      start = start + 3 >= cards.length ? 0 : start + 1;
      render();
    });
    render();
  }

  const searchIndex = [
    { title: "Home — Empowering Afar Communities", page: "Home", url: "index.html", desc: "VWDO works alongside pastoralist communities to expand education, improve essential services and strengthen livelihoods across Afar and Amhara." },
    { title: "Who We Are — 20 Years Serving Afar & Amhara", page: "About", url: "about.html", desc: "Voice of Wilderness Developmental Organization (VWDO) is an indigenous Ethiopian Resident Charity Reg. No. 2177 founded in 2006." },
    { title: "Strategic Objectives & Leadership", page: "About", url: "about.html#strategic-objectives", desc: "The 8 strategic pillars, General Assembly, Board of Directors, and Secretariat guiding VWDO." },
    { title: "Projects Portfolio — 16+ Field Projects", page: "Projects", url: "projects.html", desc: "Completed and ongoing projects in Afar and Amhara: Asgefen Primary School, Komame High School, Daletiy clean water, and Hope Center." },
    { title: "Hope Center for Disability", page: "Hope Center", url: "hope-center.html", desc: "Residential care, inclusive education, physiotherapy, and vocational training for children and youth with disabilities." },
    { title: "Where We Work — Interactive Field Map", page: "Where We Work", url: "where-we-work.html", desc: "Field operations in Komame Town, Asgefen Kebele, Daletiy & Fentigera, Sumu Robi Woreda, Afar and Amhara." },
    { title: "What We Do — Programs", page: "Programs", url: "programs.html", desc: "Access to education, girls boarding dormitory, women empowerment, clean water WASH, and food security." },
    { title: "Donate & Ways to Give", page: "Donate", url: "donate.html", desc: "Support VWDO via Credit Card, Telebirr, CBE Birr, Chapa, PayPal, Google Pay, or bank transfer." },
    { title: "Sponsor a Child", page: "Sponsor", url: "sponsor.html", desc: "Provide school uniforms, exercise books, nutritious meals, and mentoring for vulnerable Afar children." },
    { title: "How to Help — Careers, Volunteer & Tenders", page: "Get Involved", url: "get-involved.html", desc: "Join VWDO as a volunteer, apply for open vacancies, or view procurement tenders and bids." },
    { title: "Publications & Annual Reports", page: "Report", url: "resources.html", desc: "Download VWDO 2026 profile, annual reports, audit summaries, and impact publications." },
    { title: "News & Field Updates", page: "News", url: "news.html", desc: "Latest stories, community milestones, and field updates from Afar and Amhara." },
    { title: "Photo Gallery", page: "Gallery", url: "gallery.html", desc: "Authentic documentary photography from schools, clean water systems, and community events." },
    { title: "Contact Us", page: "Contact", url: "contact.html", desc: "Reach VWDO headquarters in Addis Ababa or field project office in Komame Town." },
    { title: "Staff & Admin Portal Login", page: "Login", url: "login.html", desc: "Sign in to the VWDO Staff or Admin Management Console." }
  ];

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  }

  function highlightMatch(textStr, query) {
    const safe = escapeHtml(textStr);
    if (!query) return safe;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
  }

  function openSearchModal(initialQuery = "") {
    let modal = document.querySelector(".search-modal-overlay");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "search-modal-overlay";
      modal.innerHTML = '<div class="search-modal-box"><button class="search-modal-close" aria-label="Close search">&times;</button><input type="text" class="search-modal-input" placeholder="Search a word or phrase (e.g. clean water, Hope Center, projects...)"></div>';
      document.body.appendChild(modal);
    }
    const box = modal.querySelector(".search-modal-box");
    let resultsEl = box.querySelector(".search-results-list");
    if (!resultsEl) {
      resultsEl = document.createElement("div");
      resultsEl.className = "search-results-list";
      resultsEl.hidden = true;
      box.appendChild(resultsEl);
    }
    const input = modal.querySelector(".search-modal-input");
    if (typeof initialQuery === "string" && initialQuery) {
      input.value = initialQuery;
    }
    const close = modal.querySelector(".search-modal-close");

    function runSearch() {
      const q = input.value.trim();
      if (!q) {
        resultsEl.hidden = true;
        resultsEl.innerHTML = "";
        return;
      }
      const lowerQ = q.toLowerCase();
      const words = lowerQ.split(/\s+/).filter(Boolean);
      const localItems = Array.from(document.querySelectorAll("main section")).map((sec, idx) => {
        const heading = sec.querySelector("h1, h2, h3");
        if (!heading) return null;
        if (!sec.id) sec.id = `vw-sec-${idx}`;
        return {
          title: heading.textContent.trim(),
          page: "This Page",
          url: `#${sec.id}`,
          desc: sec.textContent.replace(/\s+/g, " ").trim().slice(0, 220)
        };
      }).filter(Boolean);

      const pool = [...localItems, ...searchIndex];
      const scored = pool.map(item => {
        const hay = `${item.title} ${item.desc} ${item.page}`.toLowerCase();
        let score = 0;
        if (item.title.toLowerCase().includes(lowerQ)) score += 120;
        if (hay.includes(lowerQ)) score += 80;
        const matchedWords = words.filter(w => hay.includes(w));
        if (matchedWords.length === words.length) score += 40;
        score += matchedWords.length * 10;
        return { item, score };
      }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 8);

      resultsEl.hidden = false;
      if (!scored.length) {
        resultsEl.innerHTML = `<div class="search-no-results">No matches found for "<strong>${escapeHtml(q)}</strong>". Try another word or phrase.</div>`;
        return;
      }
      resultsEl.innerHTML = scored.map((entry, i) => `
        <a class="search-result-item${i === 0 ? " active" : ""}" href="${entry.item.url}">
          <div class="search-result-head">
            <span class="search-result-title">${highlightMatch(entry.item.title, q)}</span>
            <span class="search-result-page">${escapeHtml(entry.item.page)}</span>
          </div>
          <p class="search-result-desc">${highlightMatch(entry.item.desc, q)}</p>
        </a>`).join("");
      resultsEl.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => modal.classList.remove("open"));
      });
    }

    input.oninput = runSearch;
    input.onkeydown = e => {
      if (e.key === "Escape") modal.classList.remove("open");
      if (e.key === "Enter") {
        e.preventDefault();
        const first = resultsEl.querySelector("a");
        if (first) first.click();
      }
    };
    modal.onclick = e => { if (e.target === modal) modal.classList.remove("open"); };
    if (close) close.onclick = () => modal.classList.remove("open");

    modal.classList.add("open");
    input.focus();
    runSearch();
  }

  function initDonationModal() {
    const overlay = document.createElement("div");
    overlay.className = "vw-donate-overlay";
    overlay.innerHTML = `
      <button type="button" class="vw-donate-close" aria-label="Close donation dialog">&times;</button>
      <div class="vw-donate-dialog" role="dialog" aria-modal="true" aria-label="Secure VWDO Donation">
        <div class="vw-donate-left">
          <img class="vw-donate-photo" src="assets/img/projects/hero-afar-children.jpg" alt="Afar children supported by VWDO">
          <div class="vw-donate-brand">
            <img src="assets/img/logo.svg" alt="VWDO">
            <span>VWDO — Voice of Wilderness</span>
          </div>
          <h2>Empower Afar communities for lasting change</h2>
          <p>Your gift expands access to primary &amp; high school education, clean water systems, disability care at Hope Center, and resilient livelihoods across Afar and Amhara.</p>
          <p><strong>Ethiopian Resident Charity Reg. No. 2177</strong></p>
        </div>
        <div class="vw-donate-right" id="vwDonateRight"></div>
      </div>`;
    document.body.appendChild(overlay);

    const state = {
      step: 1,
      freq: "once",
      currency: "USD",
      amount: 100,
      dedicated: false,
      honoree: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      street: "",
      apt: "",
      city: "",
      region: "Addis Ababa",
      zip: "",
      country: "Ethiopia",
      method: "Telebirr",
      coverFee: true
    };

    const presets = {
      USD: [1000, 500, 300, 200, 160, 100],
      ETB: [10000, 5000, 2500, 1000, 500, 250]
    };

    const right = overlay.querySelector("#vwDonateRight");

    function sym() { return state.currency === "USD" ? "$" : "ETB "; }
    function totalAmount() {
      const base = Number(state.amount) || 0;
      return state.coverFee ? Math.round(base * 1.03) : base;
    }

    function renderStep() {
      if (state.step === 1) {
        right.innerHTML = `
          <div class="vw-donate-step-head"><span>🛡️ Secure donation</span></div>
          <div class="vw-donate-freq">
            <button type="button" class="vw-donate-pill${state.freq === "once" ? " active" : ""}" data-freq="once">Give once</button>
            <button type="button" class="vw-donate-pill${state.freq === "monthly" ? " active" : ""}" data-freq="monthly">♡ Monthly</button>
          </div>
          <div class="vw-donate-currency">
            <button type="button" class="vw-donate-pill${state.currency === "USD" ? " active" : ""}" data-curr="USD">USD ($)</button>
            <button type="button" class="vw-donate-pill${state.currency === "ETB" ? " active" : ""}" data-curr="ETB">ETB (Local)</button>
          </div>
          <div class="vw-donate-amounts">
            ${presets[state.currency].map(amt => `<button type="button" class="vw-donate-pill${Number(state.amount) === amt ? " active" : ""}" data-amt="${amt}">${sym()}${amt.toLocaleString()}</button>`).join("")}
          </div>
          <div class="vw-donate-custom">
            <strong>${sym()}</strong>
            <input type="number" min="1" id="vwCustomAmt" value="${state.amount}">
            <span>${state.currency}</span>
          </div>
          <div class="vw-donate-callout">
            100% of your gift supports Afar &amp; Amhara community programs · Local &amp; international options supported.
          </div>
          <label style="font-size:.84rem;display:flex;align-items:center;gap:.45rem;cursor:pointer;">
            <input type="checkbox" id="vwDedicate"${state.dedicated ? " checked" : ""}> Dedicate this donation
          </label>
          ${state.dedicated ? `<input class="vw-donate-input" id="vwHonoree" placeholder="In honor or memory of..." value="${escapeHtml(state.honoree)}">` : ""}
          <button type="button" class="vw-donate-submit" id="vwNext1">Donate</button>`;
        right.querySelectorAll("[data-freq]").forEach(b => b.onclick = () => { state.freq = b.dataset.freq; renderStep(); });
        right.querySelectorAll("[data-curr]").forEach(b => b.onclick = () => {
          state.currency = b.dataset.curr;
          state.amount = presets[state.currency][5];
          renderStep();
        });
        right.querySelectorAll("[data-amt]").forEach(b => b.onclick = () => { state.amount = Number(b.dataset.amt); renderStep(); });
        right.querySelector("#vwCustomAmt").oninput = e => { state.amount = Number(e.target.value) || 0; };
        right.querySelector("#vwDedicate").onchange = e => { state.dedicated = e.target.checked; renderStep(); };
        if (state.dedicated) right.querySelector("#vwHonoree").oninput = e => { state.honoree = e.target.value; };
        right.querySelector("#vwNext1").onclick = () => { state.step = 2; renderStep(); };
      } else if (state.step === 2) {
        right.innerHTML = `
          <div class="vw-donate-step-head">
            <button type="button" class="vw-donate-back" id="vwBack2">&larr;</button>
            <span>Enter your details</span>
          </div>
          <div class="vw-donate-fields">
            <input class="vw-donate-input" id="vwFirst" placeholder="First name" value="${escapeHtml(state.firstName)}" required>
            <input class="vw-donate-input" id="vwLast" placeholder="Last name" value="${escapeHtml(state.lastName)}" required>
            <input class="vw-donate-input" id="vwEmail" type="email" placeholder="Email address" value="${escapeHtml(state.email)}" required>
            <input class="vw-donate-input" id="vwPhone" type="tel" placeholder="🇪🇹 Phone (+251 optional)" value="${escapeHtml(state.phone)}">
          </div>
          <button type="button" class="vw-donate-submit" id="vwNext2">Continue</button>`;
        right.querySelector("#vwBack2").onclick = () => { state.step = 1; renderStep(); };
        right.querySelector("#vwNext2").onclick = () => {
          state.firstName = right.querySelector("#vwFirst").value.trim();
          state.lastName = right.querySelector("#vwLast").value.trim();
          state.email = right.querySelector("#vwEmail").value.trim();
          state.phone = right.querySelector("#vwPhone").value.trim();
          state.step = 3;
          renderStep();
        };
      } else if (state.step === 3) {
        right.innerHTML = `
          <div class="vw-donate-step-head">
            <button type="button" class="vw-donate-back" id="vwBack3">&larr;</button>
            <span>Enter your address</span>
          </div>
          <div class="vw-donate-fields">
            <input class="vw-donate-input" id="vwStreet" placeholder="Street address" value="${escapeHtml(state.street)}">
            <input class="vw-donate-input" id="vwApt" placeholder="Apartment / suite / floor" value="${escapeHtml(state.apt)}">
            <input class="vw-donate-input" id="vwCity" placeholder="City" value="${escapeHtml(state.city)}">
            <div class="vw-donate-row2">
              <input class="vw-donate-input" id="vwRegion" placeholder="Region / State" value="${escapeHtml(state.region)}">
              <input class="vw-donate-input" id="vwZip" placeholder="Zip / Postal code" value="${escapeHtml(state.zip)}">
            </div>
            <select class="vw-donate-input" id="vwCountry">
              <option${state.country === "Ethiopia" ? " selected" : ""}>Ethiopia</option>
              <option${state.country === "United States" ? " selected" : ""}>United States</option>
              <option${state.country === "United Kingdom" ? " selected" : ""}>United Kingdom</option>
              <option${state.country === "Germany" ? " selected" : ""}>Germany</option>
              <option${state.country === "Other" ? " selected" : ""}>Other</option>
            </select>
          </div>
          <button type="button" class="vw-donate-submit" id="vwNext3">Continue</button>`;
        right.querySelector("#vwBack3").onclick = () => { state.step = 2; renderStep(); };
        right.querySelector("#vwNext3").onclick = () => {
          state.street = right.querySelector("#vwStreet").value.trim();
          state.apt = right.querySelector("#vwApt").value.trim();
          state.city = right.querySelector("#vwCity").value.trim();
          state.region = right.querySelector("#vwRegion").value.trim();
          state.zip = right.querySelector("#vwZip").value.trim();
          state.country = right.querySelector("#vwCountry").value;
          state.step = 4;
          renderStep();
        };
      } else if (state.step === 4) {
        const methods = [
          { id: "Telebirr", label: "Telebirr (Local Mobile Money)", tag: "Ethiopia" },
          { id: "CBE Birr", label: "CBE Birr / Bank Transfer", tag: "Ethiopia" },
          { id: "Chapa", label: "Chapa (Local Cards & Wallets)", tag: "Ethiopia" },
          { id: "Card", label: "Credit / Debit Card", tag: "Global" },
          { id: "PayPal", label: "PayPal", tag: "Global" },
          { id: "Google Pay", label: "Google Pay", tag: "Global" }
        ];
        const methodDetail = state.method === "Card"
          ? `<div class="vw-donate-fields"><input class="vw-donate-input" placeholder="Card number"><div class="vw-donate-row2"><input class="vw-donate-input" placeholder="MM / YY"><input class="vw-donate-input" placeholder="CVC"></div></div>`
          : state.method === "Telebirr"
          ? `<div class="vw-donate-callout"><strong>Telebirr:</strong> Enter your Ethio Telecom mobile number below. Reference: <strong>VWDO-2177</strong></div><input class="vw-donate-input" placeholder="09XX XXX XXX" value="${escapeHtml(state.phone)}">`
          : state.method === "CBE Birr"
          ? `<div class="vw-donate-callout"><strong>CBE / Awash Bank:</strong> Voice of Wilderness Developmental Organization · Reg. #2177. Enter sender phone or account reference:</div><input class="vw-donate-input" placeholder="Account / Transaction Reference">`
          : state.method === "Chapa"
          ? `<div class="vw-donate-callout"><strong>Chapa Checkout:</strong> Supports Ethiopian bank cards, Telebirr, CBE Birr, and Amole.</div>`
          : `<div class="vw-donate-callout"><strong>${escapeHtml(state.method)}:</strong> You will confirm ${sym()}${totalAmount().toLocaleString()} ${state.currency} securely.</div>`;

        right.innerHTML = `
          <div class="vw-donate-step-head">
            <button type="button" class="vw-donate-back" id="vwBack4">&larr;</button>
            <span>Choose a payment method</span>
          </div>
          <div class="vw-donate-methods">
            ${methods.map(m => `<button type="button" class="vw-donate-method${state.method === m.id ? " active" : ""}" data-method="${m.id}"><span>${m.label}</span><small>${m.tag}</small></button>`).join("")}
          </div>
          ${methodDetail}
          <label style="font-size:.84rem;display:flex;align-items:center;gap:.45rem;cursor:pointer;">
            <input type="checkbox" id="vwCoverFee"${state.coverFee ? " checked" : ""}> Cover transaction costs (+3%)
          </label>
          <div class="vw-donate-total"><span>Total</span><span>${sym()}${totalAmount().toLocaleString()} ${state.currency}</span></div>
          <button type="button" class="vw-donate-submit" id="vwSubmitDonate">Donate ${sym()}${totalAmount().toLocaleString()}</button>`;
        right.querySelector("#vwBack4").onclick = () => { state.step = 3; renderStep(); };
        right.querySelectorAll("[data-method]").forEach(b => b.onclick = () => { state.method = b.dataset.method; renderStep(); });
        right.querySelector("#vwCoverFee").onchange = e => { state.coverFee = e.target.checked; renderStep(); };
        right.querySelector("#vwSubmitDonate").onclick = () => { state.step = 5; renderStep(); };
      } else {
        const ref = `VWDO-${Math.floor(100000 + Math.random() * 900000)}`;
        right.innerHTML = `
          <div class="vw-donate-step-head"><span>✓ Thank You for Your Support</span></div>
          <div class="vw-donate-callout">
            <strong>Reference:</strong> ${ref}<br>
            <strong>Amount:</strong> ${sym()}${totalAmount().toLocaleString()} ${state.currency} (${state.freq})<br>
            <strong>Method:</strong> ${escapeHtml(state.method)}<br>
            ${state.email ? `<strong>Receipt sent to:</strong> ${escapeHtml(state.email)}` : ""}
          </div>
          <p style="font-size:.9rem;color:#374151;line-height:1.5;">Your generosity directly empowers pastoralist children, women, and persons with disabilities in Afar and Amhara.</p>
          <button type="button" class="vw-donate-submit" id="vwDonateDone">Done</button>`;
        right.querySelector("#vwDonateDone").onclick = () => {
          overlay.classList.remove("open");
          state.step = 1;
        };
      }
    }

    function openDonateModal() {
      state.step = 1;
      renderStep();
      overlay.classList.add("open");
    }

    overlay.querySelector(".vw-donate-close").onclick = () => overlay.classList.remove("open");
    overlay.onclick = e => { if (e.target === overlay) overlay.classList.remove("open"); };
    document.addEventListener("keydown", e => { if (e.key === "Escape") overlay.classList.remove("open"); });

    document.querySelectorAll('.global-donate, .global-footer-donate, .hero-mesa-cta, a[href="donate.html"]').forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        openDonateModal();
      });
    });

    if (new URLSearchParams(window.location.search).get("form") === "donate") {
      openDonateModal();
    }
  }

  const style = document.createElement("style");
  style.textContent = `
    .global-profile-bar { background: #29A84A !important; }
    .global-mega-menu { background: #29A84A !important; }
    .global-mega-menu a { color: #fff !important; border-bottom-color: rgba(255,255,255,.25) !important; }
  `;
  document.head.appendChild(style);

  async function buildHomeEventsSection() {
    const p = location.pathname;
    if (p !== "/" && !p.endsWith("/index.html") && p !== "/index.html") return;
    try {
      const res = await fetch("/api/events");
      if (!res.ok) return;
      const events = (await res.json()).filter(e => e.showOnHome);
      if (!events.length) return;
      const sec = document.createElement("section");
      sec.id = "vwdo-home-events";
      sec.style.cssText = "background:#f9fafb;padding:3.5rem 0;border-top:1px solid #e5e7eb;";
      sec.innerHTML = `
        <div class="container">
          <div class="vw-ed-header">
            <span class="vw-ed-bar"></span>
            <h2 class="vw-ed-title">Upcoming Events</h2>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.5rem;margin-top:1.5rem;">
            ${events.map(ev => `
              <article style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,.05);display:flex;flex-direction:column;">
                <img src="${escapeHtml(ev.image || 'assets/img/projects/global-action-week-gaw-1.jpg')}" alt="${escapeHtml(ev.title)}" style="width:100%;height:190px;object-fit:cover;display:block;">
                <div style="padding:1.25rem;display:flex;flex-direction:column;gap:.45rem;flex:1;">
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:.8rem;color:#145924;font-weight:700;">
                    <span>${escapeHtml(ev.category || 'Event')}</span>
                    <span>${escapeHtml(ev.date)} · ${escapeHtml(ev.time || '')}</span>
                  </div>
                  <h3 style="margin:0;font-size:1.12rem;color:#111827;">${escapeHtml(ev.title)}</h3>
                  <span style="font-size:.84rem;color:#4b5563;">${escapeHtml(ev.location)}</span>
                  <p style="margin:.25rem 0 0;font-size:.9rem;color:#4b5563;line-height:1.55;">${escapeHtml(ev.description)}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </div>`;
      const partnersSec = document.getElementById("vwdo-partners-section");
      const main = document.getElementById("main-content") || document.querySelector("main");
      if (partnersSec && partnersSec.parentNode) partnersSec.parentNode.insertBefore(sec, partnersSec);
      else if (main) main.appendChild(sec);
    } catch {}
  }

  replaceExistingShell();
  buildHeader();
  buildPartnersSection();
  buildHomeEventsSection();
  buildOrgTree();
  buildFounderQuote();
  buildNewsEditorial();
  buildArticlePage();
  buildExploreMap();
  buildWhereWeWorkPage();
  buildLocationDetailPage();
  buildProgramsPage();
  buildOutcomePage();
  buildFooter();
  document.documentElement.lang = language() === "am" ? "am" : "en";
  applyTextTranslations();
  initScrollReveal();
  initProjectShowcase();
  initDonationModal();

  document.querySelectorAll(".global-newsletter-form").forEach(form => {
    form.addEventListener("submit", event => event.preventDefault());
  });
})();
