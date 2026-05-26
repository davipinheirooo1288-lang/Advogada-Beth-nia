const WHATSAPP_URL = "https://wa.me/5511981621985?text=Olá,%20Dra.%20Bethânia.%20Vi%20seu%20site%20e%20gostaria%20de%20orientação%20jurídica.";

const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-whatsapp]").forEach((element) => {
  if (element.tagName === "A") {
    element.setAttribute("href", WHATSAPP_URL);
  }

  element.addEventListener("click", (event) => {
    event.preventDefault();
    window.open(WHATSAPP_URL, "_blank", "noopener");
  });
});

document.querySelectorAll(".faq-list details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;

    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== item) other.removeAttribute("open");
    });
  });
});
