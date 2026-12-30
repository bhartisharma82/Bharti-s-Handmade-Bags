/* Festive motion and section colours (v2). Runs after each page has rendered. */
document.addEventListener("DOMContentLoaded", () => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sec = (id, cls) => document.getElementById(id)?.closest("section")?.classList.add(cls);
  sec("cat-grid", "sec-blush"); sec("new-arrivals-rail", "sec-emerald"); sec("reviews-rail", "sec-indigo");

  const kickers = { "Shop by category": "Find your favourite", "Featured designs": "Loved pieces", "New arrivals": "Fresh off the table", "Every stitch tells a story.": "Behind the seams" };
  document.querySelectorAll("main h2.display-2, .page-hero h1").forEach((h) => {
    const k = kickers[h.textContent.trim()];
    if (k) h.insertAdjacentHTML("beforebegin", `<span class="kicker">${k}</span>`);
    h.insertAdjacentHTML("afterend", '<svg class="thread" viewBox="0 0 220 18" aria-hidden="true"><path d="M2 10C40-4 70 22 110 9s70-12 108 1"/></svg>');
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("drawn")), { threshold: 0.6 });
  document.querySelectorAll(".thread").forEach((t) => io.observe(t));

  const hero = document.querySelector(".jh");
  if (hero) {
    const imgs = [...hero.querySelectorAll(".swing img")], name = hero.querySelector(".jh-name");
    let i = 0;
    if (!still) setInterval(() => {
      imgs[i].classList.remove("on"); i = (i + 1) % imgs.length; imgs[i].classList.add("on");
      name.textContent = imgs[i].alt; name.href = "product.html?slug=" + imgs[i].dataset.slug;
    }, 4000);
    ["#F2A71B", "#FF6F91", "#F6DC9A", "#FF8F3F"].forEach((c, n) => {
      for (let j = 0; j < 4; j++) {
        const p = document.createElement("i"); p.className = "petal";
        p.style.cssText = `left:${(j * 25 + n * 6 + 3) % 98}%;background:${c};animation-duration:${9 + ((n + j * 3) % 7)}s;animation-delay:-${(n * 3 + j * 5) % 13}s`;
        hero.appendChild(p);
      }
    });
  }

  if (!still && matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest?.(".product-card"); if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 7 + "deg");
      card.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 7 + "deg");
    });
  }
});
