window.initPage = function () {
  const params = new URLSearchParams(window.location.search);
  const state = {
    query: params.get("q") || "",
    category: params.get("cat") || "all",
    featured: false,
    newArrival: false,
    customizable: false,
    sort: "featured",
  };

  const chipRow = document.getElementById("category-chips");
  window.CATEGORIES.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.dataset.cat = c.id;
    btn.textContent = c.label;
    chipRow.appendChild(btn);
  });

  const searchInput = document.getElementById("collections-search");
  const featuredBox = document.getElementById("filter-featured");
  const newBox = document.getElementById("filter-new");
  const customBox = document.getElementById("filter-custom");
  const sortSelect = document.getElementById("sort-select");
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");
  const resultCount = document.getElementById("result-count");

  searchInput.value = state.query;

  function setActiveChip() {
    chipRow.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.cat === state.category);
    });
  }

  function render() {
    const list = window.filterProducts(state);
    resultCount.textContent = `${list.length} bag${list.length === 1 ? "" : "s"} found`;
    if (list.length === 0) {
      grid.hidden = true;
      emptyState.hidden = false;
    } else {
      grid.hidden = false;
      emptyState.hidden = true;
      grid.innerHTML = list.map(window.productCardMarkup).join("");
    }
  }

  chipRow.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.cat;
    setActiveChip();
    render();
  });

  let searchDebounce;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      state.query = e.target.value;
      render();
    }, 150);
  });

  featuredBox.addEventListener("change", (e) => { state.featured = e.target.checked; render(); });
  newBox.addEventListener("change", (e) => { state.newArrival = e.target.checked; render(); });
  customBox.addEventListener("change", (e) => { state.customizable = e.target.checked; render(); });
  sortSelect.addEventListener("change", (e) => { state.sort = e.target.value; render(); });

  document.getElementById("clear-filters").addEventListener("click", () => {
    state.query = ""; state.category = "all"; state.featured = false; state.newArrival = false; state.customizable = false; state.sort = "featured";
    searchInput.value = ""; featuredBox.checked = false; newBox.checked = false; customBox.checked = false; sortSelect.value = "featured";
    setActiveChip();
    render();
  });

  setActiveChip();
  render();
};
