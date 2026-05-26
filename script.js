const WHATSAPP_NUMBER = "5511981621985";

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

function buildWhatsappUrl(context) {
  const service = context || "Atendimento jurídico";
  const text = `Olá, Bethânia. Vim pelo site e preciso de orientação sobre: ${service}. Pode me ajudar?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

document.querySelectorAll("[data-whatsapp]").forEach((element) => {
  element.addEventListener("click", (event) => {
    event.preventDefault();
    const context = element.getAttribute("data-whatsapp");
    window.open(buildWhatsappUrl(context), "_blank", "noopener");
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
