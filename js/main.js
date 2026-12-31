/* =========================================================================
   BHARTI'S HANDMADE BAGS — SHARED SITE CHROME
   Injects the header, mobile drawer and footer on every page, wires up
   theme toggle / mobile nav / whatsapp links / scroll reveal / back-to-top.
   Every page includes: data.js then main.js, with <div id="site-header">
   and <div id="site-footer"> placeholders plus a <body data-page="...">
   attribute used to highlight the active nav link.
   ========================================================================= */

(function () {
  "use strict";

  /* ---------- WhatsApp helper ---------- */
  function waLink(message) {
    const encoded = encodeURIComponent(message || "Hi Bharti! I'd love to know more about your handmade bags.");
    return `https://wa.me/${window.BRAND.whatsappUsername}?text=${encoded}`;
  }
  window.waLink = waLink;

  /* ---------- Theme (light/dark) ----------
     No localStorage is used here by design — theme defaults to the
     visitor's system preference each visit and can be toggled for the
     session. If you deploy this site on your own hosting and want the
     choice to persist across visits, you can store it with
     localStorage.setItem('bhb-theme', theme) / getItem in the two
     functions below. */
  function getPreferredTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.setAttribute("aria-pressed", theme === "dark");
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }
  let currentTheme = getPreferredTheme();
  applyTheme(currentTheme);

  function toggleTheme() {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(currentTheme);
  }
  window.toggleTheme = toggleTheme;

  /* ---------- Icons (inline SVG strings, reused across chrome) ---------- */
  const ICONS = {
    sun: `<svg class="icon sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M4.4 4.4l1.7 1.7M17.9 17.9l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.4 19.6l1.7-1.7M17.9 6.1l1.7-1.7"/></svg>`,
    moon: `<svg class="icon moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.7A8.5 8.5 0 1 1 9.3 3.5a7 7 0 0 0 11.2 11.2Z"/></svg>`,
    search: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7.2"/><path d="M21 21l-4.3-4.3"/></svg>`,
    menu: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>`,
    whatsapp: `<svg class="icon" viewBox="0 0 32 32" fill="currentColor"><path d="M16.02 3C9.4 3 4.05 8.35 4.05 14.98c0 2.35.63 4.55 1.83 6.5L4 29l7.7-1.83a11.9 11.9 0 0 0 4.32.8h.01c6.62 0 11.97-5.35 11.97-11.98C28 8.35 22.65 3 16.02 3Zm0 21.9c-1.5 0-2.98-.4-4.28-1.16l-.3-.18-4.57 1.08 1.1-4.46-.2-.32a9.9 9.9 0 0 1-1.53-5.28c0-5.5 4.48-9.98 9.98-9.98 5.5 0 9.97 4.47 9.97 9.98 0 5.5-4.47 9.94-9.98 9.94Zm5.5-7.44c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.22-.65.08-.3-.15-1.26-.46-2.4-1.47-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.6.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.24-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.78-.72 2.03-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/></svg>`,
    instagram: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>`,
    phone: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 4.5h4l1.6 4.4-2.2 1.6a11.6 11.6 0 0 0 5.6 5.6l1.6-2.2 4.4 1.6v4a2 2 0 0 1-2.2 2C9.9 21 3 14.1 2.5 6.7a2 2 0 0 1 2-2.2Z"/></svg>`,
    mail: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>`,
    heart: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.7-4.6-10-9.3C.5 7.9 2.4 4.8 5.7 4.3c2-.3 3.9.6 5 2.2 1.1-1.6 3-2.5 5-2.2 3.3.5 5.2 3.6 3.7 6.9-2.3 4.7-10 9.3-10 9.3Z"/></svg>`,
    up: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`,
  };
  window.ICONS = ICONS;

  const NAV_ITEMS = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "collections.html", label: "Collections", key: "collections" },
    { href: "about.html", label: "About", key: "about" },
    { href: "custom-orders.html", label: "Custom Orders", key: "custom-orders" },
    { href: "gallery.html", label: "Gallery", key: "gallery" },
    { href: "reviews.html", label: "Reviews", key: "reviews" },
    { href: "faq.html", label: "FAQ", key: "faq" },
    { href: "contact.html", label: "Contact", key: "contact" },
  ];

  function headerTemplate(activeKey) {
    const links = NAV_ITEMS.map(
      (item) => `<a href="${item.href}"${item.key === activeKey ? ' aria-current="page"' : ""}>${item.label}</a>`
    ).join("");
    return `
    <div class="announce">Handmade in small batches &middot; Order on WhatsApp</div>
    <div class="container nav">
      <a href="index.html" class="brand" aria-label="${window.BRAND.name} — home">
        <img src="assets/images/brand/logo.webp" alt="Bharti की हस्तकला — The Handmade Bag Studio" width="1536" height="1024">
      </a>
      <nav class="nav-links" aria-label="Primary">${links}</nav>
      <div class="nav-actions">
        <form class="search-box" role="search" action="collections.html" method="get">
          ${ICONS.search}
          <label class="visually-hidden" for="nav-search">Search bags</label>
          <input id="nav-search" name="q" type="search" placeholder="Search bags…" autocomplete="off">
        </form>
        <button type="button" class="icon-btn theme-toggle" onclick="toggleTheme()" aria-pressed="false" aria-label="Switch to dark mode">
          ${ICONS.moon}${ICONS.sun}
        </button>
        <a class="icon-btn" href="${waLink('Hi Bharti! I have a question about your handmade bags.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" style="color:#3E8E63;">${ICONS.whatsapp}</a>
        <button type="button" class="icon-btn menu-btn" aria-label="Open menu" onclick="openMobileMenu()">${ICONS.menu}</button>
      </div>
    </div>`;
  }

  /* The drawer is injected as a sibling of <body>'s other top-level chrome
     (see injectChrome), NOT nested inside the sticky header — a `position:
     sticky` ancestor establishes a containing block for fixed-position
     descendants in this browser, which would otherwise trap the drawer
     inside the header's small box instead of covering the viewport. */
  function mobileDrawerTemplate() {
    return `
    <div class="mobile-drawer" id="mobile-drawer">
      <div class="backdrop" onclick="closeMobileMenu()"></div>
      <div class="panel" role="dialog" aria-modal="true" aria-label="Menu">
        <button type="button" class="icon-btn close-btn" aria-label="Close menu" onclick="closeMobileMenu()">${ICONS.close}</button>
        <nav aria-label="Mobile">
          <ul>${NAV_ITEMS.map((item) => `<li><a href="${item.href}" onclick="closeMobileMenu()">${item.label}</a></li>`).join("")}</ul>
        </nav>
        <a class="btn btn-whatsapp btn-block" href="${waLink('Hi Bharti! I have a question about your handmade bags.')}" target="_blank" rel="noopener">${ICONS.whatsapp} Chat on WhatsApp</a>
        <div class="cluster" style="gap:.75rem;">
          <a class="icon-btn" href="${window.BRAND.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
          <a class="icon-btn" href="mailto:${window.BRAND.email}" aria-label="Email">${ICONS.mail}</a>
        </div>
      </div>
    </div>`;
  }

  function footerTemplate() {
    const cols = [
      { title: "Explore", links: [["index.html", "Home"], ["collections.html", "Collections"], ["about.html", "About"], ["gallery.html", "Gallery"]] },
      { title: "Support", links: [["custom-orders.html", "Custom Orders"], ["reviews.html", "Reviews"], ["faq.html", "FAQ"], ["contact.html", "Contact"]] },
    ];
    return `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img class="footer-logo" src="assets/images/brand/logo.webp" alt="Bharti की हस्तकला — The Handmade Bag Studio" width="1536" height="1024">
          <p class="footer-tagline">${window.BRAND.tagline}</p>
          <div class="footer-social">
            <a href="${window.BRAND.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
            <a href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS.whatsapp}</a>
            <a href="mailto:${window.BRAND.email}" aria-label="Email">${ICONS.mail}</a>
          </div>
        </div>
        ${cols
          .map(
            (col) => `
        <div>
          <div class="footer-heading">${col.title}</div>
          <ul class="footer-links">${col.links.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>
        </div>`
          )
          .join("")}
        <div>
          <div class="footer-heading">Get in touch</div>
          <ul class="footer-links">
            <li><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp: @${window.BRAND.whatsappUsername}</a></li>
            <li><a href="${window.BRAND.instagramUrl}" target="_blank" rel="noopener">${window.BRAND.instagramHandle}</a></li>
            <li><a href="mailto:${window.BRAND.email}">${window.BRAND.email}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="footer-year"></span> ${window.BRAND.name}. All rights reserved.</span>
        <span>Made with ${ICONS.heart.replace('class="icon"', 'style="width:14px;height:14px;vertical-align:-2px;fill:#D66C8B;"')}, creativity &amp; lots of handmade magic.</span>
      </div>
    </div>`;
  }

  function injectChrome() {
    const headerEl = document.getElementById("site-header");
    const footerEl = document.getElementById("site-footer");
    const page = document.body.getAttribute("data-page") || "";
    if (headerEl) headerEl.innerHTML = headerTemplate(page);
    if (footerEl) footerEl.innerHTML = footerTemplate();
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile drawer + floating utility buttons — appended directly to
    // <body> (not inside the sticky header) so their `position: fixed`
    // is relative to the viewport, not a positioned ancestor's box.
    const overlays = document.createElement("div");
    overlays.innerHTML =
      mobileDrawerTemplate() +
      `<a class="wa-float" href="${waLink('Hi Bharti! I have a question about your handmade bags.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.whatsapp}</a>
      <button type="button" class="to-top" id="to-top-btn" aria-label="Back to top">${ICONS.up}</button>`;
    while (overlays.firstChild) document.body.appendChild(overlays.firstChild);
  }

  /* ---------- Mobile menu ---------- */
  window.openMobileMenu = function () {
    const d = document.getElementById("mobile-drawer");
    if (d) { d.classList.add("open"); document.body.style.overflow = "hidden"; }
  };
  window.closeMobileMenu = function () {
    const d = document.getElementById("mobile-drawer");
    if (d) { d.classList.remove("open"); document.body.style.overflow = ""; }
  };

  /* ---------- Back to top + floating button visibility ---------- */
  function onScrollChrome() {
    const btn = document.getElementById("to-top-btn");
    if (btn) btn.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScrollChrome, { passive: true });
  document.addEventListener("click", (e) => {
    if (e.target.closest("#to-top-btn")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  /* ---------- Scroll reveal ----------
     Elements are visible by default (see CSS). Here we opt already-observed
     elements into the hidden-then-fade-in treatment, but skip it entirely
     if the browser lacks IntersectionObserver or the visitor prefers
     reduced motion — in both cases content simply stays visible. */
  function initReveal() {
    const items = document.querySelectorAll(".reveal:not([data-reveal-bound])");
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || prefersReduced) {
      items.forEach((el) => el.setAttribute("data-reveal-bound", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-hidden");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => {
      el.setAttribute("data-reveal-bound", "");
      // Only hide elements not already in view, so above-the-fold content
      // never flashes or disappears.
      const rect = el.getBoundingClientRect();
      const alreadyVisible = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
      if (!alreadyVisible) el.classList.add("reveal-hidden");
      io.observe(el);
    });
  }

  /* ---------- Favourites (session only, in-memory) ---------- */
  const favourites = new Set();
  window.toggleFavourite = function (btn, id) {
    if (favourites.has(id)) {
      favourites.delete(id);
      btn.classList.remove("active");
    } else {
      favourites.add(id);
      btn.classList.add("active");
    }
    btn.classList.remove("pulse");
    void btn.offsetWidth;
    btn.classList.add("pulse");
  };

  /* ---------- Currency ---------- */
  window.formatINR = function (n) {
    return "₹" + Number(n).toLocaleString("en-IN");
  };

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    injectChrome();
    initReveal();
    if (window.initPage) window.initPage();
    // Re-run reveal in case a page script injected new .reveal nodes
    setTimeout(initReveal, 60);
  });
})();
