import { normalizeSearchText, onLanguageChange } from "../core/i18n.js";

function filterHelpResults() {
  const input = document.querySelector("#help-search-input");
  if (!input) return;

  const query = normalizeSearchText(input.value.trim());
  let visibleItems = 0;
  document.querySelectorAll("[data-help-group]").forEach((group) => {
    const items = Array.from(group.querySelectorAll("[data-help-item]"));
    let groupVisible = 0;
    items.forEach((item) => {
      const matches =
        !query || normalizeSearchText(item.textContent).includes(query);
      item.hidden = !matches;
      if (matches) groupVisible++;
    });
    group.hidden = groupVisible === 0;
    visibleItems += groupVisible;
  });

  const noResults = document.querySelector("#help-no-results");
  if (noResults) noResults.hidden = visibleItems > 0;
}

export function initHelp() {
  const helpSearchInput = document.querySelector("#help-search-input");
  if (helpSearchInput)
    helpSearchInput.addEventListener("input", filterHelpResults);
  onLanguageChange(filterHelpResults);
  filterHelpResults();
}
