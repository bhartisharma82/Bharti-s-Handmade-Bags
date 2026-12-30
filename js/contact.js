window.initPage = function () {
  const B = window.BRAND;

  document.getElementById("contact-wa-icon").innerHTML = window.ICONS.whatsapp;
  document.getElementById("contact-wa-btn").href = window.waLink("Hi Bharti! I have a question about your handmade bags.");

  document.getElementById("contact-phone-icon").innerHTML = window.ICONS.whatsapp;
  document.getElementById("contact-phone-text").innerHTML = `<a href="${window.waLink()}" target="_blank" rel="noopener">@${B.whatsappUsername}</a>`;

  document.getElementById("contact-email-icon").innerHTML = window.ICONS.mail;
  document.getElementById("contact-email-text").innerHTML = `<a href="mailto:${B.email}">${B.email}</a>`;

  document.getElementById("contact-insta-icon").innerHTML = window.ICONS.instagram;
  document.getElementById("contact-insta-text").innerHTML = `<a href="${B.instagramUrl}" target="_blank" rel="noopener">${B.instagramHandle}</a>`;

  const form = document.getElementById("contact-form");
  const success = document.getElementById("contact-success");
  let viaMethod = "whatsapp";

  form.querySelectorAll("button[type=submit]").forEach((btn) => {
    btn.addEventListener("click", () => { viaMethod = btn.dataset.via; });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const subject = data.get("subject") || "Website enquiry";
    const body = [
      `Hi Bharti! ${subject}`,
      "",
      `Name: ${data.get("name")}`,
      `Contact: ${data.get("contact")}`,
      "",
      data.get("message"),
    ].join("\n");

    if (viaMethod === "email") {
      window.location.href = `mailto:${B.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(window.waLink(body), "_blank", "noopener");
    }
    success.classList.add("show");
  });
};
