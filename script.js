/* ===== Virtual Fashion Kinshasa ===== */

/* ---------------------------------------------------------------
   CONFIGURATION — numéro WhatsApp de la boutique
   Format international sans "+" ni espaces, ex. "243812345678".
   Tant qu'il est vide, les boutons WhatsApp mènent au formulaire.
---------------------------------------------------------------- */
const WHATSAPP_NUMBER = "";
const DEFAULT_MESSAGE = "Bonjour Virtual Fashion Kinshasa, je souhaite avoir des informations.";

(function () {
  // Liens WhatsApp
  if (WHATSAPP_NUMBER) {
    document.querySelectorAll(".js-whatsapp").forEach(function (el) {
      const msg = el.dataset.msg || DEFAULT_MESSAGE;
      el.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
      el.target = "_blank";
      el.rel = "noopener";
    });
    const label = document.querySelector(".js-phone-label");
    if (label) label.textContent = "+" + WHATSAPP_NUMBER.replace(/^(\d{3})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4");
  } else {
    // Pas encore de numéro : on pré-remplit le formulaire avec l'intérêt choisi
    document.querySelectorAll(".js-whatsapp[data-msg]").forEach(function (el) {
      el.addEventListener("click", function () {
        const ta = document.querySelector('textarea[name="message"]');
        if (ta && !ta.value) ta.value = el.dataset.msg;
      });
    });
  }

  // En-tête au défilement
  const header = document.querySelector(".header");
  const onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 30); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menu mobile
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const closeMenu = function () {
    nav.classList.remove("is-open");
    header.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", function () {
    const open = nav.classList.toggle("is-open");
    header.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });

  // Apparitions
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Année
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
