window.initPage = function () {
  const select = document.getElementById("co-bagtype");
  window.CATEGORIES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.label;
    opt.textContent = c.label;
    select.appendChild(opt);
  });
  const otherOpt = document.createElement("option");
  otherOpt.value = "Not sure yet";
  otherOpt.textContent = "Not sure yet";
  select.appendChild(otherOpt);

  const form = document.getElementById("custom-order-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const colours = data.getAll("colours").join(", ") || "Not specified";
    const lines = [
      "Hi Bharti! I'd like to discuss a custom handmade bag.",
      "",
      `Name: ${data.get("name")}`,
      `Contact: ${data.get("contact")}`,
      data.get("email") ? `Email: ${data.get("email")}` : null,
      `Bag type: ${data.get("bagType") || "Not specified"}`,
      `Preferred colours: ${colours}`,
      `Customisation request: ${data.get("request")}`,
      data.get("message") ? `Additional notes: ${data.get("message")}` : null,
    ].filter(Boolean);
    window.open(window.waLink(lines.join("\n")), "_blank", "noopener");
  });
};
