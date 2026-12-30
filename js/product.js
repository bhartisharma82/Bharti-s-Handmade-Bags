window.initPage = function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const product = window.PRODUCTS.find((p) => p.slug === slug);

  const root = document.getElementById("product-detail-root");
  const notFound = document.getElementById("not-found");
  const breadcrumb = document.getElementById("breadcrumb");

  if (!product) {
    root.hidden = true;
    notFound.hidden = false;
    breadcrumb.innerHTML = `<a href="index.html">Home</a> / <a href="collections.html">Collections</a>`;
    return;
  }

  document.title = `${product.name} — Bharti's Handmade Bags`;
  document.getElementById("page-description").setAttribute("content", product.description);

  breadcrumb.innerHTML = `<a href="index.html">Home</a> / <a href="collections.html">Collections</a> / <a href="collections.html?cat=${product.category}">${window.categoryLabel(product.category)}</a> / ${product.name}`;

  // Build media list: photos + a video "view" if present
  const media = product.images.map((img) => ({ type: "image", src: `assets/images/products/${img}` }));
  if (product.video) media.push({ type: "video", src: `assets/videos/${product.video}`, poster: media[0].src });

  const colourDots = product.colours.map((c) => `<span class="color-dot" style="background:${c}"></span>`).join("");

  root.innerHTML = `
  <div class="product-detail reveal">
    <div class="pd-gallery">
      <div class="gallery-main swatch" data-cat="${product.category}" id="gallery-main"></div>
      <div class="gallery-thumbs" id="gallery-thumbs"></div>
    </div>
    <div class="pd-info">
      <span class="pd-cat">${window.categoryLabel(product.category)}</span>
      <h1 class="pd-name">${product.name}</h1>
      <div class="pd-price">${window.formatINR(product.price)}</div>
      <p class="pd-desc">${product.description}</p>

      <div class="pd-meta">
        <div class="pd-meta-item">
          <h4>Colours</h4>
          <div class="pd-colors">${colourDots}</div>
        </div>
        <div class="pd-meta-item">
          <h4>Availability</h4>
          <div>${product.availability}</div>
        </div>
        ${product.materials ? `<div class="pd-meta-item"><h4>Materials</h4><div>${product.materials}</div></div>` : ""}
        ${product.dimensions ? `<div class="pd-meta-item"><h4>Dimensions</h4><div>${product.dimensions}</div></div>` : ""}
      </div>

      <div class="pd-cta-row">
        <a class="btn btn-whatsapp" id="pd-wa-btn" target="_blank" rel="noopener">${window.ICONS.whatsapp} Enquire on WhatsApp</a>
      </div>
      <div class="pd-secondary-row">
        <a class="btn btn-ghost btn-sm" id="pd-insta-btn" target="_blank" rel="noopener">${window.ICONS.instagram} Instagram</a>
        <a class="btn btn-ghost btn-sm" id="pd-email-btn">${window.ICONS.mail} Email</a>
      </div>

      ${product.customizable ? `
      <div class="pd-custom-note">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3.2M12 17.8V21M3 12h3.2M17.8 12H21M5.6 5.6l2.3 2.3M16.1 16.1l2.3 2.3M18.4 5.6l-2.3 2.3M7.9 16.1l-2.3 2.3"/><circle cx="12" cy="12" r="3.4"/></svg>
        <div><strong>This design is customisable.</strong> ${product.customizationDetails}</div>
      </div>` : ""}

      <div class="tabs">
        <div class="tab-list" role="tablist">
          <button class="tab-btn active" role="tab" data-tab="care">Care Instructions</button>
          <button class="tab-btn" role="tab" data-tab="handmade">Handmade Details</button>
        </div>
        <div class="tab-panel active" data-panel="care">
          <ul>${product.careInstructions.map((c) => `<li>${c}</li>`).join("")}</ul>
        </div>
        <div class="tab-panel" data-panel="handmade">
          <p>This piece is entirely hand-stitched to order or from ready stock in small batches. Because each bag is made by hand, slight natural variation in beadwork, print placement or stitching from the photos shown here is normal and part of what makes it one-of-a-kind.</p>
        </div>
      </div>
    </div>
  </div>`;

  // Gallery
  const galleryMain = document.getElementById("gallery-main");
  const thumbs = document.getElementById("gallery-thumbs");

  function showMedia(index) {
    const m = media[index];
    if (m.type === "image") {
      galleryMain.innerHTML = `<img src="${m.src}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;">`;
      galleryMain.onclick = () => openLightbox(m.src);
    } else {
      galleryMain.innerHTML = `<video src="${m.src}" poster="${m.poster}" controls playsinline style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"></video>`;
      galleryMain.onclick = null;
    }
    thumbs.querySelectorAll(".swatch").forEach((el, i) => el.classList.toggle("active", i === index));
  }

  thumbs.innerHTML = media
    .map(
      (m, i) => `
    <button type="button" class="swatch" data-cat="${product.category}" aria-label="View ${m.type === "video" ? "video" : "photo " + (i + 1)}">
      ${m.type === "image" ? `<img src="${m.src}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;">` : `<img src="${m.poster}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(20,14,20,.35);color:#fff;">▶</span>`}
    </button>`
    )
    .join("");
  thumbs.querySelectorAll("button").forEach((btn, i) => btn.addEventListener("click", () => showMedia(i)));
  showMedia(0);

  function openLightbox(src) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("pd-lightbox").classList.add("open");
  }

  // Tabs
  if (!product.careInstructions.length) {
    root.querySelector('[data-tab="care"]').remove(); root.querySelector('[data-panel="care"]').remove();
    root.querySelector('[data-tab="handmade"]').classList.add("active"); root.querySelector('[data-panel="handmade"]').classList.add("active");
  }
  root.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      root.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      root.querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`).classList.add("active");
    });
  });

  // CTAs
  const waMsg = `Hi Bharti! I'm interested in the ${product.name} (${window.formatINR(product.price)}). Could you please share more details?`;
  document.getElementById("pd-wa-btn").href = window.waLink(waMsg);
  document.getElementById("pd-insta-btn").href = window.BRAND.instagramUrl;
  document.getElementById("pd-email-btn").href = `mailto:${window.BRAND.email}?subject=${encodeURIComponent("Enquiry: " + product.name)}`;

  // Related products — same category, excluding this one
  const related = window.PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  if (related.length) {
    document.getElementById("related-section").hidden = false;
    document.getElementById("related-grid").innerHTML = related.map(window.productCardMarkup).join("");
  }
};
