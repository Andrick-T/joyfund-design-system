import { getTranslations, onLanguageChange } from "../core/i18n.js";

export function initCampaignCreation() {
  const form = document.querySelector("#creation-entry-form");
  const feedback = document.querySelector("#creation-entry-feedback");
  if (!form || !feedback) return;
  let selectedPath = "";

  function refresh() {
    const c = getTranslations();
    feedback.textContent = selectedPath
      ? c[
          selectedPath === "sign-in"
            ? "startEntrySignInNote"
            : "startEntryRegisterNote"
        ]
      : c.startEntryNoSelection;
  }

  form.addEventListener("change", (event) => {
    if (event.target.name === "entry-path") {
      selectedPath = event.target.value;
      refresh();
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selectedPath) {
      const radio = form.querySelector('input[name="entry-path"]');
      radio.focus();
      refresh();
      return;
    }
    refresh();
    feedback.focus();
  });
  feedback.tabIndex = -1;
  onLanguageChange(refresh);
  refresh();
}

export function initShareDrink() {
  const donateLink = document.querySelector("#share-drink-donate");
  if (!donateLink) return;
  const url = new URL("../../donate/index.html", window.location.href);
  url.searchParams.set("campaign", "share-a-drink");
  url.searchParams.set("source", "share-a-drink");
  url.searchParams.set("amount", "500");
  url.searchParams.set(
    "return",
    `${window.location.pathname}${window.location.search}`,
  );
  donateLink.href = url.href;
  document.querySelectorAll(".drink-how a.button-primary").forEach((link) => {
    link.href = url.href;
  });
}
