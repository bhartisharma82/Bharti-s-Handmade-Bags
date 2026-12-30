window.initPage = function () {
  document.getElementById("reviews-grid").closest("section").hidden = !window.REVIEWS.length;
  document.getElementById("reviews-grid").innerHTML = window.REVIEWS.map(
    (r) => `
    <div class="review-card">
      ${window.starsMarkup(r.rating)}
      <p class="review-quote">“${r.text}”</p>
      <div class="review-person">
        <span class="review-avatar">${r.name.trim().charAt(0)}</span>
        <div><strong>${r.name}</strong></div>
      </div>
    </div>`
  ).join("");

  document.getElementById("review-wa-btn").href = window.waLink("Hi Bharti! I wanted to share some feedback about my bag.");
};
