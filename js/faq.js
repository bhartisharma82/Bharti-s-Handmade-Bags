window.initPage = function () {
  const list = document.getElementById("faq-list");
  list.innerHTML = window.FAQS.map(
    (item, i) => `
    <div class="faq-item" id="faq-${i}">
      <h3 style="margin:0;">
        <button type="button" class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}">
          <span>${item.q}</span>
          <span class="plus" aria-hidden="true"></span>
        </button>
      </h3>
      <div class="faq-a" id="faq-a-${i}" role="region">
        <div class="faq-a-inner">${item.a}</div>
      </div>
    </div>`
  ).join("");

  list.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const answer = item.querySelector(".faq-a");
      const isOpen = item.classList.contains("open");
      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      answer.style.maxHeight = isOpen ? null : answer.scrollHeight + "px";
    });
  });

  document.getElementById("faq-wa-btn").href = window.waLink("Hi Bharti! I have a question that wasn't covered in the FAQ.");
};
