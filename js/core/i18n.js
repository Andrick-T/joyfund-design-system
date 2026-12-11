import { translations } from "../i18n/translations.js";

let language = localStorage.getItem("joyfund-language") || "fr";
const languageChangeCallbacks = new Set();
let initialized = false;

export function getLanguage() {
  return language;
}

export function getTranslations() {
  return translations[language];
}

export function onLanguageChange(callback) {
  languageChangeCallbacks.add(callback);
  return () => languageChangeCallbacks.delete(callback);
}

export function normalizeSearchText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase(language);
}

export function applyLanguage() {
  const c = getTranslations();
  const languageButton = document.querySelector("#language-button");
  const footerLanguage = document.querySelector("#footer-language");
  document.documentElement.lang = language;
  if (languageButton) {
    languageButton.textContent = language === "fr" ? "FR" : "EN";
    languageButton.setAttribute(
      "aria-label",
      language === "fr"
        ? "Passer \u00e0 l'anglais"
        : "Passer au fran\u00e7ais",
    );
  }
  if (footerLanguage)
    footerLanguage.textContent = language === "fr" ? "FR / EN" : "EN / FR";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!c[key]) return;
    if (key === "campaignTitle") el.innerHTML = c[key];
    else el.textContent = c[key];
  });

  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    const key = el.dataset.i18nContent;
    if (c[key]) el.setAttribute("content", c[key]);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (c[key]) el.setAttribute("placeholder", c[key]);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.dataset.i18nAriaLabel;
    if (c[key]) el.setAttribute("aria-label", c[key]);
  });
  const menuButton = document.querySelector("#menu-button");
  if (menuButton?.getAttribute("aria-expanded") === "true") {
    menuButton.setAttribute("aria-label", c.menuClose);
  }
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (c[key]) el.setAttribute("alt", c[key]);
  });

  const heroPhoto = document.querySelector(
    '.hero-photo:not([aria-hidden="true"])',
  );
  if (heroPhoto) {
    heroPhoto.alt =
      language === "fr"
        ? "Photographie illustrative d\u2019une m\u00e8re avec son nouveau-n\u00e9"
        : "Illustrative photograph of a mother with her newborn";
  }
  languageChangeCallbacks.forEach((callback) => callback());
}

function toggleLanguage() {
  setLanguage(language === "fr" ? "en" : "fr");
}

export function setLanguage(nextLanguage) {
  if (nextLanguage !== "fr" && nextLanguage !== "en") {
    throw new TypeError("Unsupported JoyFund language.");
  }
  if (language === nextLanguage) return;
  language = nextLanguage;
  localStorage.setItem("joyfund-language", language);
  applyLanguage();
}

export function initI18n() {
  if (initialized) return;
  initialized = true;
  const languageButton = document.querySelector("#language-button");
  const footerLanguage = document.querySelector("#footer-language");
  if (languageButton) languageButton.addEventListener("click", toggleLanguage);
  if (footerLanguage) footerLanguage.addEventListener("click", toggleLanguage);
  applyLanguage();
}
