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
      menuButton.setAttribute("aria-expanded", String(!open));
      mobileMenu.classList.toggle("open", !open);
      document.body.classList.toggle("menu-open", !open);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuButton.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("open");
        document.body.classList.remove("menu-open");
      });
    });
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
