import {
  getLanguage,
  getTranslations,
  normalizeSearchText,
  onLanguageChange,
} from "../core/i18n.js";
import { campaignData } from "../core/campaigns.js";

export function initCampaigns() {
  const results = document.querySelector("#campaign-results");
  if (!results) return;

  const validStatuses = new Set([
    "all",
    "active",
    "upcoming",
    "completed",
    "paused",
    "closed",
    "unavailable",
  ]);
  const pageSize = 12;
  const form = document.querySelector("#campaign-search-form");
  const searchInput = document.querySelector("#campaign-search-input");
  const sortSelect = document.querySelector("#campaign-sort");
  const clearButton = document.querySelector("#campaign-clear");
  const emptyState = document.querySelector("#campaign-empty");
  const emptyTitle = document.querySelector("#campaign-empty-title");
  const resultCount = document.querySelector("#campaign-result-count");
  const pagination = document.querySelector("#campaign-pagination");

  function readUrlState() {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("status");
    const sort = params.get("sort");
    const requestedPage = Number.parseInt(params.get("page") || "1", 10);
    return {
      query: (params.get("q") || "").trim(),
      status: validStatuses.has(status) ? status : "active",
      sort: sort === "oldest" ? "oldest" : "newest",
      page:
        Number.isInteger(requestedPage) && requestedPage > 0
          ? requestedPage
          : 1,
    };
  }

  let state = readUrlState();

  function syncControls() {
    searchInput.value = state.query;
    sortSelect.value = state.sort;
    document.querySelectorAll("[data-campaign-status]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.campaignStatus === state.status),
      );
    });
    clearButton.hidden =
      !state.query && state.status === "active" && state.sort === "newest";
  }

  function updateUrl(pushHistory) {
    const params = new URLSearchParams();
    if (state.query) params.set("q", state.query);
    if (state.status !== "active" && state.status !== "all")
      params.set("status", state.status);
    if (state.sort !== "newest") params.set("sort", state.sort);
    if (state.page > 1) params.set("page", String(state.page));
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    if (pushHistory)
      window.history.pushState({ campaignListing: true }, "", nextUrl);
    else window.history.replaceState({ campaignListing: true }, "", nextUrl);
  }

  function createCampaignCard(campaign, featured) {
    const c = getTranslations();
    const article = document.createElement("article");
    article.className = featured
      ? "campaign-card campaign-card--featured"
      : "campaign-card";
    article.dataset.campaignId = campaign.id;

    const media = document.createElement("div");
    media.className = "campaign-card-media";
    const image = document.createElement("img");
    image.src = `../joyfund-prototype-assets/images/${campaign.image}`;
    image.alt = c.campaignImageAlt;
    image.loading = "lazy";
    media.appendChild(image);

    const body = document.createElement("div");
    body.className = "campaign-card-body";
    const status = document.createElement("span");
    status.className = "campaign-card-status";
    status.textContent =
      c[
        `campaignStatus${campaign.status[0].toUpperCase()}${campaign.status.slice(1)}`
      ] || c.campaignExample;
    const title = document.createElement("h3");
    title.className = "campaign-card-title";
    const titleLink = document.createElement("a");
    titleLink.href = `./details/index.html?slug=${encodeURIComponent(campaign.slug)}`;
    titleLink.textContent = c[campaign.title];
    title.appendChild(titleLink);
    const description = document.createElement("p");
    description.className = "campaign-card-description";
    description.textContent = c[campaign.description];
    const meta = document.createElement("p");
    meta.className = "campaign-card-meta";
    meta.textContent = c[campaign.meta];

    const progressValue =
      campaign.goal > 0
        ? Math.min(100, Math.round((campaign.raised / campaign.goal) * 100))
        : 0;
    const progress = document.createElement("div");
    progress.className = "campaign-progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", String(progressValue));
    progress.setAttribute(
      "aria-valuetext",
      c.campaignProgressLabel.replace("{progress}", String(progressValue)),
    );
    const progressFill = document.createElement("span");
    progressFill.style.width = `${progressValue}%`;
    progress.appendChild(progressFill);
    const progressLabel = document.createElement("p");
    progressLabel.className = "campaign-progress-label";
    progressLabel.textContent = c.campaignProgressLabel.replace(
      "{progress}",
      String(progressValue),
    );

    const finances = document.createElement("div");
    finances.className = "campaign-card-finances";
    [
      [campaign.raised, c.campaignRaisedLabel],
      [campaign.goal, c.campaignGoalLabel],
    ].forEach(([amount, label]) => {
      const item = document.createElement("p");
      const value = document.createElement("strong");
      value.textContent = `${new Intl.NumberFormat(getLanguage() === "fr" ? "fr-CM" : "en-CM", { maximumFractionDigits: 0 }).format(amount)} XAF`;
      item.append(value, document.createTextNode(label));
      finances.appendChild(item);
    });

    const action = document.createElement("a");
    action.className = "campaign-card-action";
    action.href = `./details/index.html?slug=${encodeURIComponent(campaign.slug)}`;
    action.textContent = c.campaignDetailLink;
    action.setAttribute(
      "aria-label",
      `${c.campaignDetailLink}: ${c[campaign.title]}`,
    );
    [titleLink, action].forEach((link) => {
      link.addEventListener("click", () => {
        sessionStorage.setItem(
          "joyfundCampaignListingState",
          JSON.stringify({
            url: `${window.location.pathname}${window.location.search}${window.location.hash}`,
            scrollY: window.scrollY,
          }),
        );
      });
    });

    body.append(
      status,
      title,
      description,
      meta,
      finances,
      progress,
      progressLabel,
      action,
    );
    article.append(media, body);
    return article;
  }

  function renderPagination(pageCount) {
    pagination.replaceChildren();
    pagination.hidden = pageCount <= 1;
    if (pageCount <= 1) return;

    const c = getTranslations();
    const previous = document.createElement("button");
    previous.type = "button";
    previous.textContent = c.campaignPrevious;
    previous.setAttribute("aria-label", c.campaignPrevious);
    previous.disabled = state.page === 1;
    previous.addEventListener("click", () => changePage(state.page - 1));

    const current = document.createElement("button");
    current.type = "button";
    current.textContent = String(state.page);
    current.setAttribute("aria-current", "page");
    current.setAttribute(
      "aria-label",
      c.campaignPageOf
        .replace("{page}", String(state.page))
        .replace("{total}", String(pageCount)),
    );

    const next = document.createElement("button");
    next.type = "button";
    next.textContent = c.campaignNext;
    next.setAttribute("aria-label", c.campaignNext);
    next.disabled = state.page === pageCount;
    next.addEventListener("click", () => changePage(state.page + 1));
    pagination.append(previous, current, next);
  }

  function render() {
    const c = getTranslations();
    const query = normalizeSearchText(state.query);
    let matches = campaignData.filter((campaign) => {
      const statusMatches =
        state.status === "all" || campaign.status === state.status;
      const text = normalizeSearchText(
        `${c[campaign.title]} ${c[campaign.description]} ${c[campaign.meta]}`,
      );
      return statusMatches && (!query || text.includes(query));
    });
    matches.sort((a, b) =>
      state.sort === "newest"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date),
    );
    const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
    if (state.page > pageCount) state.page = pageCount;
    syncControls();

    const start = (state.page - 1) * pageSize;
    const currentPage = matches.slice(start, start + pageSize);
    results.replaceChildren(
      ...currentPage.map((campaign, index) =>
        createCampaignCard(campaign, state.page === 1 && index === 0),
      ),
    );
    resultCount.textContent = c[
      matches.length === 1
        ? "campaignResultCountOne"
        : "campaignResultCountMany"
    ].replace("{count}", String(matches.length));
    emptyState.hidden = matches.length > 0;
    if (matches.length === 0) {
      const key =
        state.query && state.status !== "active" && state.status !== "all"
          ? "campaignNoResultsCombined"
          : state.query
            ? "campaignNoResultsSearch"
            : state.status !== "all"
              ? "campaignNoResultsStatus"
              : "campaignNoResultsGeneral";
      emptyTitle.textContent = c[key];
    }
    renderPagination(pageCount);
  }

  function applyState(pushHistory) {
    updateUrl(pushHistory);
    render();
  }

  function changePage(page) {
    state.page = page;
    applyState(true);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    state.query = searchInput.value.trim();
    state.page = 1;
    applyState(true);
  });

  let searchTimer = 0;
  searchInput.addEventListener("input", () => {
    if (window.matchMedia("(max-width: 820px)").matches) return;
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      state.query = searchInput.value.trim();
      state.page = 1;
      applyState(true);
    }, 300);
  });

  document.querySelectorAll("[data-campaign-status]").forEach((button) => {
    button.addEventListener("click", () => {
      state.status = button.dataset.campaignStatus;
      state.page = 1;
      applyState(true);
    });
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    state.page = 1;
    applyState(true);
  });

  function clearFilters() {
    state.query = "";
    state.status = "active";
    state.sort = "newest";
    state.page = 1;
    applyState(true);
  }

  clearButton.addEventListener("click", clearFilters);
  document.querySelectorAll("[data-campaign-reset]").forEach((button) => {
    button.addEventListener("click", clearFilters);
  });
  window.addEventListener("popstate", () => {
    state = readUrlState();
    render();
  });

  window.addEventListener("pageshow", () => {
    const saved = sessionStorage.getItem("joyfundCampaignListingState");
    if (!saved) return;
    try {
      const listingState = JSON.parse(saved);
      if (listingState.url && window.location.pathname.endsWith("/campaigns/index.html")) {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: Number(listingState.scrollY) || 0 });
        });
      }
    } catch {
      sessionStorage.removeItem("joyfundCampaignListingState");
    }
  });

  onLanguageChange(render);
  render();
}
