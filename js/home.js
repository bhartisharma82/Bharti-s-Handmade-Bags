/* Homepage behaviour — called by main.js after chrome injection */
window.initPage = function () {
  const B = window.BRAND;

  // Hero quicklinks
  const heroWa = document.getElementById("hero-wa");
  if (heroWa) { heroWa.href = window.waLink("Hi Bharti! I'd love to know more about your handmade bags."); heroWa.innerHTML = window.ICONS.whatsapp; }
  const heroInsta = document.getElementById("hero-insta");
  if (heroInsta) { heroInsta.href = B.instagramUrl; heroInsta.innerHTML = window.ICONS.instagram; }

  document.getElementById("hero-count").textContent = window.PRODUCTS.length + "+ designs";

  // Category tiles
  document.getElementById("cat-grid").innerHTML = window.CATEGORIES.map((c) => {
    const items = window.PRODUCTS.filter((p) => p.category === c.id);
    if (!items.length) return "";
    const img = (c.id === "potli" ? items.find((p) => p.slug === "midnight-navy-velvet-potli") : items[0]).images[0];
    return `<a class="cat-tile" href="collections.html?cat=${c.id}"><div class="ph"><img${c.id === "potli" ? ' class="studio"' : ""} src="assets/images/products/${img}" alt="" loading="lazy"></div><span>${c.label}</span></a>`;
  }).join("");

  // Featured grid
  const featured = window.filterProducts({ featured: true });
  document.getElementById("featured-rail").innerHTML = featured.slice(0, 8).map(window.productCardMarkup).join("");

  // New arrivals rail
  const fresh = window.filterProducts({ newArrival: true, sort: "name-asc" });
  document.getElementById("new-arrivals-rail").innerHTML = fresh.map(window.productCardMarkup).join("");

  // Reviews rail (section stays hidden until there are real reviews)
  document.getElementById("reviews-rail").closest("section").hidden = !window.REVIEWS.length;
  document.getElementById("reviews-rail").innerHTML = window.REVIEWS.map(
    (r) => `
    <div class="review-card" style="flex:0 0 clamp(260px,32vw,340px);">
      ${window.starsMarkup(r.rating)}
      <p class="review-quote">“${r.text}”</p>
      <div class="review-person">
        <span class="review-avatar">${r.name.trim().charAt(0)}</span>
        <div><strong>${r.name}</strong></div>
      </div>
    </div>`
  ).join("");

  // Custom band feature list
  const features = ["Custom colours & fabrics", "Personalised monograms", "Wedding & gifting orders", "Made-to-size requests"];
  document.getElementById("custom-band-list").innerHTML = features
    .map((f) => `<li>${window.ICONS.heart.replace('class="icon"', 'style="width:15px;height:15px;"')}${f}</li>`)
    .join("");
  document.getElementById("custom-band-wa").href = window.waLink("Hi Bharti! I'd like to discuss a custom handmade bag.");

  // Instagram grid — reuse real product photography as the preview grid
  document.getElementById("insta-heading").textContent = "On Instagram — " + B.instagramHandle;
  document.getElementById("insta-follow-btn").href = B.instagramUrl;
  const instaItems = window.GALLERY.slice(0, 12);
  document.getElementById("insta-grid").innerHTML = instaItems
    .map(
      (g) => `
    <a class="insta-tile" href="${B.instagramUrl}" target="_blank" rel="noopener" aria-label="View on Instagram">
      <div class="swatch" data-cat="${g.category}"><img src="assets/images/products/${g.image}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;"></div>
      <span class="insta-icon">${window.ICONS.instagram}</span>
    </a>`
    )
    .join("");

  // Craft video — swap poster for the real playable video on click
  const playBtn = document.getElementById("play-craft-video");
  const card = document.getElementById("craft-video-card");
  if (playBtn && card) {
    playBtn.addEventListener("click", () => {
      card.innerHTML = `<video src="assets/videos/craft-story-gold-potli.mp4" controls autoplay playsinline style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"></video>`;
    });
  }
};
