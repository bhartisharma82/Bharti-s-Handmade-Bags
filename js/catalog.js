/* =========================================================================
   BHARTI'S HANDMADE BAGS — CATALOG HELPERS
   Shared between home.js, collections.js and product.js so every product
   card looks and behaves the same across the site.
   ========================================================================= */

(function () {
  "use strict";

  function categoryLabel(id) {
    const c = window.CATEGORIES.find((c) => c.id === id);
    return c ? c.label : id;
  }
  window.categoryLabel = categoryLabel;

  function starsMarkup(rating) {
    let out = "";
    for (let i = 1; i <= 5; i++) {
      out += `<svg viewBox="0 0 20 20" fill="${i <= rating ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.3"><path d="M10 1.6l2.6 5.3 5.8.85-4.2 4.1 1 5.8L10 14.8l-5.2 2.75 1-5.8-4.2-4.1 5.8-.85Z"/></svg>`;
    }
    return `<span class="stars" aria-label="${rating} out of 5 stars">${out}</span>`;
  }
  window.starsMarkup = starsMarkup;

  function productCardMarkup(p) {
    const badges = [];
    const studio = /^potli-(ivory|turquoise|navy|maroon|peach)/.test(p.images[0]) ? ' class="studio"' : "";
    if (p.newArrival) badges.push('<span class="badge">New</span>');
    const dots = p.colours
      .slice(0, 4)
      .map((c) => `<span class="color-dot" style="background:${c}"></span>`)
      .join("");
    return `
    <article class="product-card">
      <div class="product-media">
        <div class="product-badges">${badges.join("")}</div>
        <button type="button" class="fav-btn" aria-label="Save ${p.name} to favourites" onclick="toggleFavourite(this,'${p.id}')">${window.ICONS.heart}</button>
        <a href="product.html?slug=${p.slug}" class="swatch" data-cat="${p.category}" aria-label="View ${p.name}">
          <img${studio} src="assets/images/products/${p.images[0]}" alt="${p.name} — handmade ${categoryLabel(p.category).toLowerCase()}" loading="lazy" width="600" height="630" style="width:100%;height:100%;object-fit:cover;">
        </a>
      </div>
      <div class="product-info">
        <span class="product-cat">${categoryLabel(p.category)}</span>
        <a href="product.html?slug=${p.slug}"><h3 class="product-name">${p.name}</h3></a>
        <p class="product-desc">${p.description}</p>
        <div class="product-row">
          <span class="product-price">${window.formatINR(p.price)}</span>
          <div class="color-dots">${dots}</div>
        </div>
        <span class="stock">${p.availability}${p.customizable ? " &middot; Customisable" : ""}</span>
        <a class="text-link order-link" target="_blank" rel="noopener" href="${window.waLink(`Hi Bharti! I'm interested in the ${p.name} (${window.formatINR(p.price)}). Could you please share more details?`)}">Order on WhatsApp</a>
      </div>
    </article>`;
  }
  window.productCardMarkup = productCardMarkup;

  function filterProducts({ query = "", category = "all", featured = false, newArrival = false, customizable = false, sort = "featured" } = {}) {
    let list = window.PRODUCTS.slice();
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || categoryLabel(p.category).toLowerCase().includes(q)
      );
    }
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (featured) list = list.filter((p) => p.featured);
    if (newArrival) list = list.filter((p) => p.newArrival);
    if (customizable) list = list.filter((p) => p.customizable);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
        list.sort((a, b) => (b.newArrival === true) - (a.newArrival === true));
        break;
      default:
        list.sort((a, b) => (b.featured === true) - (a.featured === true));
    }
    return list;
  }
  window.filterProducts = filterProducts;
})();
