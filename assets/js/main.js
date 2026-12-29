document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }),
    );
  }
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const lang = document.documentElement.lang || "en";
      const subject = encodeURIComponent(
        data.get("subject") ||
          (lang === "tr" ? "AIOTO iletişim" : "AIOTO enquiry"),
      );
      const body = encodeURIComponent(
        (lang === "tr" ? "Ad: " : "Name: ") +
          data.get("name") +
          "\n" +
          (lang === "tr" ? "E-posta: " : "Email: ") +
          data.get("email") +
          "\n\n" +
          data.get("message"),
      );
      // Replace this address with the company's preferred contact email before launch.
      window.location.href = `mailto:koodalberto@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
