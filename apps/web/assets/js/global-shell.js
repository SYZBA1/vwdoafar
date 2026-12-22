(function () {
  const translations = {
    en: {
      home: "Home", who: "Who We Are", what: "What We Do", where: "Where We Work",
      give: "Give", news: "News", resources: "Resources", contact: "Contact",
      donate: "Donate", search: "Search", serve: "Serve With Us", switch: "አማርኛ",
      organization: "Organization", efficiency: "Our efficiency", newsletter: "Join our mailing list",
      subscribe: "Subscribe", follow: "Follow us", legal: "Privacy", terms: "Terms and Conditions",
      newsletterText: "Get the latest VWDO news and learn how you can make a difference.",
      footerDesc: "VWDO empowers pastoralist communities, women, children and people with disabilities in Ethiopia.",
      copyright: "© 2026 Voice of Wilderness Developmental Organization. All rights reserved."
    },
    am: {
      home: "መነሻ", who: "ስለ እኛ", what: "ምን እንሰራለን", where: "የምንሰራበት",
      give: "ለመርዳት", news: "ዜና", resources: "ምንጮች", contact: "አግኙን",
      donate: "ለግሱ", search: "ፈልግ", serve: "ከእኛ ጋር ያገልግሉ", switch: "English",
      organization: "ድርጅት", efficiency: "የእኛ ቅልጥፍና", newsletter: "ወደ ደብዳቤ ዝርዝር ይቀላቀሉ",
      subscribe: "ይመዝገቡ", follow: "ይከተሉን", legal: "የግላዊነት", terms: "ውሎዎች እና ሁኔታዎች",
      newsletterText: "የቅርብ ጊዜ የVWDO ዜናዎችን ያግኙ እና ልዩነት እንዴት ማምጣት እንደሚችሉ ይወቁ።",
      footerDesc: "VWDO የኢትዮጵያን የእረኛ ማህበረሰቦችን፣ ሴቶችን፣ ህፃናትን እና አካል ጉዳተኞችን ያበረታታል።",
      copyright: "© 2026 የዱር ድምጽ የልማት ድርጅት። ሁሉም መብቶች ተጠብቀዋል።"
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
    "View Details": { en: "View Details", am: "ዝርዝር ይመልከቱ" }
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
          <a class="global-crisis" href="projects.html"><span aria-hidden="true">△</span> Projects</a>
          <a class="global-report" href="resources.html">Report</a>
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
                <a href="about.html#leadership">Leadership &amp; Governance</a>
                <a href="about.html#strategic-objectives">Our Strategy</a>
                <a href="resources.html">Annual Report</a>
                <a href="get-involved.html">Careers</a>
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
              </div>
            </div>
          </nav>
          <button class="global-search" type="button" aria-label="${text("search")}">⌕</button>
          <a class="global-donate" href="donate.html">${text("donate")} ♡</a>
          <button class="global-menu-toggle" type="button" aria-expanded="false" aria-label="Open menu">☰</button>
        </div>
      </div>
      <nav class="global-mobile-panel" aria-label="Mobile navigation">
        <a href="index.html">${text("home")}</a>
        <a href="about.html">${text("who")}</a>
        <a href="programs.html">${text("what")}</a>
        <a href="where-we-work.html">${text("where")}</a>
        <a href="projects.html">Projects</a>
        <a href="resources.html">Report</a>
        <a href="news.html">${text("news")}</a>
        <a href="resources.html">${text("resources")}</a>
        <a href="contact.html">${text("contact")}</a>
        <a href="donate.html">${text("donate")}</a>
      </nav>`;
    document.body.prepend(header);

    header.querySelector(".global-menu-toggle").addEventListener("click", function () {
      const panel = header.querySelector(".global-mobile-panel");
      const open = panel.classList.toggle("open");
      this.setAttribute("aria-expanded", String(open));
    });
    header.querySelectorAll(".global-utility-language").forEach(button => button.addEventListener("click", function () {
      localStorage.setItem("vwdo-language", language() === "en" ? "am" : "en");
      window.location.reload();
    }));
    header.querySelector(".global-search").addEventListener("click", function () {
      let modal = document.querySelector(".search-modal-overlay");
      if (!modal) {
        modal = document.createElement("div");
        modal.className = "search-modal-overlay";
        modal.innerHTML = '<div class="search-modal-box"><button class="search-modal-close" aria-label="Close search">&times;</button><input type="text" class="search-modal-input" placeholder="Search VWDO"></div>';
        document.body.appendChild(modal);
      }
      modal.classList.add("open");
      const input = modal.querySelector(".search-modal-input");
      if (input) input.focus();
      const close = modal.querySelector(".search-modal-close");
      if (close) close.onclick = () => modal.classList.remove("open");
    });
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

  function buildFooter() {
    const footer = document.createElement("footer");
    footer.className = "global-footer";
    footer.innerHTML = `
      <div class="global-footer-main">
        <div class="global-footer-brand">
          <h2>VWDO</h2>
          <p data-footer-desc>${text("footerDesc")}</p>
          <ul class="global-footer-links">
            <li><a href="about.html">${text("who")}</a></li>
            <li><a href="where-we-work.html">${text("where")}</a></li>
            <li><a href="programs.html">${text("what")}</a></li>
            <li><a href="projects.html">Projects</a></li>
            <li><a href="resources.html">Report</a></li>
          </ul>
        </div>
        <div>
          <h2>${text("efficiency")}</h2>
          <div class="global-efficiency-chart"><span>86%</span></div>
          <ul class="global-efficiency-labels">
            <li><strong>86%</strong> Program services</li>
            <li><strong>8%</strong> Management and general</li>
            <li><strong>6%</strong> Fundraising</li>
          </ul>
        </div>
        <div class="global-footer-newsletter">
          <h2>${text("newsletter")}</h2>
          <p>${text("newsletterText")}</p>
          <form class="global-newsletter-form">
            <input type="email" aria-label="Email" placeholder="Email">
            <button type="submit">${text("subscribe")}</button>
          </form>
          <h3>${text("follow")}</h3>
          <ul class="global-footer-links">
            <li><a href="donate.html">${text("donate")}</a></li>
            <li><a href="sponsor.html">Sponsor a child</a></li>
            <li><a href="get-involved.html">Careers</a></li>
            <li><a href="contact.html">${text("contact")}</a></li>
            <li><a href="resources.html">${text("resources")}</a></li>
          </ul>
          <div class="global-socials">
            <a href="https://facebook.com" aria-label="Facebook">f</a>
            <a href="https://instagram.com" aria-label="Instagram">ig</a>
            <a href="https://youtube.com" aria-label="YouTube">yt</a>
            <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>
      <div class="global-footer-bottom">
        <div class="global-footer-bottom-inner">
          <span>VWDO websites · <a href="resources.html">Publications</a> · <a href="contact.html">Privacy</a> · <a href="contact.html">Terms</a></span>
          <div>
            <span>VWDO · Ethiopian Resident Charity · Reg. No. 2177</span>
          </div>
          <span>${text("copyright")}</span>
        </div>
      </div>`;
    document.querySelectorAll(".site-footer").forEach(el => el.remove());
    const cookieBanner = document.querySelector(".cookie-banner");
    if (cookieBanner) {
      document.body.insertBefore(footer, cookieBanner);
    } else {
      document.body.appendChild(footer);
    }
  }

  function applyTextTranslations() {
    if (language() !== "am") return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!node.parentElement || /SCRIPT|STYLE/.test(node.parentElement.tagName)) return;
      const value = node.nodeValue.trim();
      if (exactText[value]) node.nodeValue = node.nodeValue.replace(value, exactText[value].am);
      if (!exactText[value]) {
        let translated = node.nodeValue;
        Object.keys(exactText).sort((a,b) => b.length-a.length).forEach(key => {
          translated = translated.split(key).join(exactText[key].am);
        });
        node.nodeValue = translated;
      }
    });
    const placeholders = {
      "Search VWDO projects, schools, programs...": "የVWDO ፕሮጀክቶችን፣ ት/ቤቶችን፣ ፕሮግራሞችን ፈልግ...",
      "Email": "ኢሜይል"
    };
    document.querySelectorAll("[placeholder]").forEach(el => {
      if (placeholders[el.placeholder]) el.placeholder = placeholders[el.placeholder];
    });
    document.querySelectorAll("option").forEach(el => {
      if (exactText[el.textContent.trim()]) el.textContent = exactText[el.textContent.trim()].am;
    });
  }

  const style = document.createElement("style");
  style.textContent = `
    .global-profile-bar { background: #29A84A !important; }
    .global-mega-menu { background: #29A84A !important; }
    .global-mega-menu a { color: #fff !important; border-bottom-color: rgba(255,255,255,.25) !important; }
  `;
  document.head.appendChild(style);

  replaceExistingShell();
  buildHeader();
  buildFooter();
  document.documentElement.lang = language() === "am" ? "am" : "en";
  applyTextTranslations();

  document.querySelectorAll(".global-newsletter-form").forEach(form => {
    form.addEventListener("submit", event => event.preventDefault());
  });
})();
