import { getTranslations } from "./i18n.js";

let lastScrollDirection = 1;
let initialized = false;

export function getLastScrollDirection() {
  return lastScrollDirection;
}

export function initNavigation() {
  if (initialized) return;
  initialized = true;
  const header = document.querySelector("#site-header");
  const menuButton = document.querySelector("#menu-button");
  const mobileMenu = document.querySelector("#mobile-menu");
  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!open, false);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileMenuOpen(false, false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        event.preventDefault();
        setMobileMenuOpen(false, true);
      }
    });

    function setMobileMenuOpen(open, restoreFocus) {
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", getTranslations()[open ? "menuClose" : "menuOpen"]);
      mobileMenu.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      if (restoreFocus) menuButton.focus();
    }
  }

  let lastScrollY = window.scrollY;

  window.addEventListener(
    "scroll",
    function () {
      lastScrollDirection = window.scrollY >= lastScrollY ? 1 : -1;
      lastScrollY = window.scrollY;
      if (header) header.classList.toggle("scrolled", window.scrollY > 48);
    },
    { passive: true },
  );

}
