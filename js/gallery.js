window.initPage = function () {
  const chipRow = document.getElementById("gallery-chips");
  window.CATEGORIES.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.dataset.cat = c.id;
    btn.textContent = c.label;
    chipRow.appendChild(btn);
  });

  const grid = document.getElementById("masonry-grid");
  let activeCat = "all";

  function render() {
    const items = activeCat === "all" ? window.GALLERY : window.GALLERY.filter((g) => g.category === activeCat);
    grid.innerHTML = items
      .map(
        (g, i) => `
      <button type="button" class="masonry-item" data-index="${i}" aria-label="View ${g.caption}">
        <div class="swatch" data-cat="${g.category}"><img src="assets/images/products/${g.image}" alt="${g.caption}" loading="lazy" style="width:100%;height:100%;object-fit:cover;"></div>
        <span class="masonry-caption">${g.caption}</span>
      </button>`
      )
      .join("");
    grid.dataset.items = JSON.stringify(items);
    grid.querySelectorAll(".masonry-item").forEach((el) =>
      el.addEventListener("click", () => openLightbox(items[Number(el.dataset.index)]))
    );
  }

  chipRow.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    chipRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCat = chip.dataset.cat;
    render();
  });

  function openLightbox(item) {
    document.getElementById("gallery-lightbox-img").src = `assets/images/products/${item.image}`;
    document.getElementById("gallery-lightbox-img").alt = item.caption;
    document.getElementById("gallery-lightbox-caption").textContent = item.caption;
    document.getElementById("gallery-lightbox-swatch").setAttribute("data-cat", item.category);
    document.getElementById("gallery-lightbox").classList.add("open");
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.getElementById("gallery-lightbox").classList.remove("open");
  });

  render();
};
