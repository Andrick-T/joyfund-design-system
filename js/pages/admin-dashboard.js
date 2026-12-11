import { getLanguage, getTranslations, onLanguageChange, setLanguage } from "../core/i18n.js";
import { campaignData } from "../core/campaigns.js";
import {
  addPrototypeActivity,
  formatDate,
  formatXaf,
  getPrototypeCampaigns,
} from "../core/prototype-data.js";
import {
  clearPrototypeSession,
  getPrototypeProfiles,
  getPrototypeSession,
  loginLocation,
  updatePrototypeProfile,
} from "../core/prototype-auth.js";
import { escapeHTML, readImageFile } from "../core/experience-utils.js";
import { refreshReveal } from "../core/reveal.js";
import { experienceText } from "../i18n/experience-translations.js";

const ADMIN_VIEWS = new Set(["overview", "campaigns", "platform", "account"]);
const PLATFORM_SECTIONS = new Set(["information", "settings", "records"]);
const ADMIN_NAV_ITEMS = [
  ["overview", "adminNavOverview"],
  ["campaigns", "adminNavCampaigns"],
  ["platform", "adminNavPlatform"],
  ["account", "adminNavAccount"],
];
const ADMIN_PREFERENCES_PREFIX = "joyfundPrototypeAdminPreferences:";
const ADMIN_PHOTO_PREFIX = "joyfundPrototypeAdminPhoto:";

function localizeShell() {
  document.querySelectorAll("[data-exp-key]").forEach((element) => {
    element.textContent = experienceText(element.dataset.expKey);
  });
}

function dateForCampaign(campaign) {
  return campaign.createdAt || campaign.date || "";
}

function formatAdminDate(date, language, timezone) {
  if (!date) return "";
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "";
  return new Intl.DateTimeFormat(language === "fr" ? "fr-CM" : "en-CM", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: timezone,
  }).format(value);
}

function normalizeCampaign(campaign, demo = false) {
  const words = getTranslations();
  const statuses = ["active", "paused", "closed", "upcoming", "completed", "unavailable"];
  return {
    id: `${demo ? "sample" : "local"}-${campaign.id}`,
    title: demo ? words[campaign.title] || campaign.title : campaign.title,
    status: statuses.includes(campaign.status) ? campaign.status : "unavailable",
    goal: campaign.goal,
    currency: campaign.currency || "XAF",
    date: dateForCampaign(campaign),
    slug: campaign.slug || "",
    demo,
  };
}

export function initAdminDashboard() {
  const root = document.querySelector("#admin-root");
  if (!root) return;

  let session;
  try {
    const result = getPrototypeSession();
    session = result.session;
    if (!session) {
      const target = `${window.location.pathname}${window.location.search}`;
      window.location.replace(loginLocation(target, result.expired ? "expired" : ""));
      return;
    }
    if (session.role !== "SYSTEM_ADMIN") {
      const target = `${window.location.pathname}${window.location.search}`;
      window.location.replace(loginLocation(target, "denied"));
      return;
    }
  } catch {
    root.innerHTML = `<p class="form-feedback" data-state="error" role="alert">${escapeHTML(experienceText("invalidStoredData"))}</p>`;
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const savedView = params.get("view");
  const savedPlatformSection = params.get("section");
  const state = {
    view: ADMIN_VIEWS.has(savedView) ? savedView : "overview",
    platformSection: PLATFORM_SECTIONS.has(savedPlatformSection) ? savedPlatformSection : "information",
    query: "",
    status: "all",
    createdRange: "all",
    sort: "recent",
    campaignList: [],
    activities: [],
    loadError: false,
    feedback: null,
    firstName: session.firstName || "",
    lastName: session.lastName || "",
    profileErrors: {},
    photo: "",
    draftPhoto: null,
    profileDirty: false,
    prefs: defaultPreferences(),
    savedPrefs: defaultPreferences(),
    prefsDirty: false,
    passwordValues: { current: "", next: "", confirm: "" },
    passwordErrors: {},
  };
  let accountStateLoaded = false;

  function defaultPreferences() {
    return {
      language: getLanguage(),
      timezone: "Africa/Douala",
      emailNotifications: true,
      inAppNotifications: true,
      emailCampaignActivity: true,
      emailDonationActivity: true,
      emailPlatformUpdates: true,
      emailSecurityAlerts: true,
      inAppCampaignActivity: true,
      inAppDonationActivity: true,
      inAppPlatformUpdates: true,
      inAppSecurityAlerts: true,
    };
  }

  function loadData() {
    try {
      const localCampaigns = getPrototypeCampaigns().map((campaign) => normalizeCampaign(campaign));
      const sampleCampaigns = campaignData.map((campaign) => normalizeCampaign(campaign, true));
      state.campaignList = [...localCampaigns, ...sampleCampaigns];
      state.activities = [];
      if (!accountStateLoaded) {
        const profiles = getPrototypeProfiles();
        const profile = profiles.find((item) => item.email === session.email.toLocaleLowerCase());
        if (profile) {
          state.firstName = profile.firstName;
          state.lastName = profile.lastName;
        }
        state.photo = localStorage.getItem(`${ADMIN_PHOTO_PREFIX}${session.email.toLocaleLowerCase()}`) || "";
        const rawPrefs = localStorage.getItem(`${ADMIN_PREFERENCES_PREFIX}${session.email.toLocaleLowerCase()}`);
        if (rawPrefs) {
          const saved = JSON.parse(rawPrefs);
          state.prefs = {
            ...defaultPreferences(),
            ...saved,
            emailSecurityAlerts: true,
            inAppSecurityAlerts: true,
          };
        }
        state.savedPrefs = { ...state.prefs };
        accountStateLoaded = true;
      }
      state.loadError = false;
    } catch {
      state.loadError = true;
    }
  }

  function goTo(view, section = state.platformSection) {
    if (!ADMIN_VIEWS.has(view)) return;
    state.view = view;
    state.platformSection = PLATFORM_SECTIONS.has(section) ? section : "information";
    state.feedback = null;
    params.set("view", view);
    if (view === "platform") params.set("section", state.platformSection);
    else params.delete("section");
    history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
    render();
  }

  function navButton(view, key) {
    return `<button type="button" class="workspace-nav-link ${state.view === view ? "is-current" : ""}" data-view="${view}" ${state.view === view ? 'aria-current="page"' : ""}>${escapeHTML(experienceText(key))}</button>`;
  }

  function render() {
    localizeShell();
    loadData();
    document.title = `${experienceText("adminTitle")} · JoyFund`;
    const content = state.loadError
      ? `<p class="form-feedback" data-state="error" role="alert">${escapeHTML(experienceText("invalidStoredData"))}</p>`
      : renderView();
    const fullName = `${session.firstName || ""} ${session.lastName || ""}`.trim();
    root.innerHTML = `<div class="workspace-layout admin-workspace">
      <aside class="workspace-sidebar" aria-label="${escapeHTML(experienceText("adminTitle"))}">
        <p class="workspace-eyebrow">${escapeHTML(experienceText("prototypeLabel"))}</p>
        <h1 class="workspace-sidebar-title">${escapeHTML(experienceText("adminTitle"))}</h1>
        <label class="sr-only" for="admin-mobile-nav">${escapeHTML(experienceText("adminTitle"))}</label>
        <select class="workspace-mobile-destination" id="admin-mobile-nav" aria-label="${escapeHTML(experienceText("adminTitle"))}">
          ${ADMIN_NAV_ITEMS.map(([view, key]) => `<option value="${view}" ${state.view === view ? "selected" : ""}>${escapeHTML(experienceText(key))}</option>`).join("")}
        </select>
        <nav class="workspace-nav" aria-label="${escapeHTML(experienceText("adminTitle"))}">
          ${ADMIN_NAV_ITEMS.map(([view, key]) => navButton(view, key)).join("")}
        </nav>
        <button class="workspace-logout" type="button" id="admin-logout">${escapeHTML(experienceText("logout"))}</button>
      </aside>
      <section class="workspace-content">
        <div class="workspace-topline"><p>${escapeHTML(fullName || experienceText("adminTitle"))}</p><p class="workspace-user-email">${escapeHTML(session.email)}</p></div>
        ${state.feedback ? `<p class="form-feedback" data-state="${escapeHTML(state.feedback.type)}" role="status">${escapeHTML(experienceText(state.feedback.key))}</p>` : ""}
        ${content}
        <p class="prototype-note">${escapeHTML(experienceText("prototypeNote"))}</p>
      </section>
    </div>`;
    bindCommon();
    bindView();
    refreshReveal(root);
  }

  function renderView() {
    if (state.view === "campaigns") return renderCampaigns();
    if (state.view === "platform") return renderPlatform();
    if (state.view === "account") return renderAccount();
    return renderOverview();
  }

  function renderSampleNotice() {
    return `<div class="admin-sample-notice" role="note">${escapeHTML(experienceText("adminSampleNotice"))}</div>`;
  }

  function renderOverview() {
    const metrics = [
      ["metricDonationsValue", "metricNoSource"],
      ["metricDonationsCount", "metricNoSource"],
      ["metricActiveCampaigns", "metricNoSource"],
      ["metricTotalCampaigns", "metricNoSource"],
    ];
    const recent = state.activities.slice(0, 5);
    return `<header class="workspace-page-heading">
        <div><p class="section-kicker">${escapeHTML(experienceText("adminTitle"))}</p><h2>${escapeHTML(experienceText("adminOverviewTitle"))}</h2></div>
        <a class="button button-primary" href="../campaign-creation/index.html">${escapeHTML(experienceText("createCampaign"))}</a>
      </header>
      ${renderSampleNotice()}
      <section class="admin-metrics" aria-label="${escapeHTML(experienceText("adminOverviewTitle"))}">
        ${metrics.map(([label, hint]) => `<div class="admin-metric"><p>${escapeHTML(experienceText(label))}</p><strong>${escapeHTML(experienceText("metricUnavailable"))}</strong><span>${escapeHTML(experienceText(hint))}</span></div>`).join("")}
      </section>
      <section class="workspace-section admin-data-section">
        <div class="workspace-section-heading"><h3>${escapeHTML(experienceText("donationActivity"))}</h3></div>
        <div class="workspace-empty"><p>${escapeHTML(experienceText("donationChartEmpty"))}</p></div>
      </section>
      <section class="workspace-section admin-data-section">
        <div class="workspace-section-heading"><h3>${escapeHTML(experienceText("campaignManagement"))}</h3><button class="text-action" type="button" data-view="campaigns">${escapeHTML(experienceText("viewAllCampaigns"))}</button></div>
        ${renderCampaignTable(state.campaignList.slice(0, 5), false)}
      </section>
      <section class="workspace-section admin-data-section">
        <div class="workspace-section-heading"><h3>${escapeHTML(experienceText("adminActivity"))}</h3></div>
        ${renderActivity(recent)}
      </section>`;
  }

  function renderCampaigns() {
    return `<header class="workspace-page-heading">
        <div><p class="section-kicker">${escapeHTML(experienceText("adminTitle"))}</p><h2>${escapeHTML(experienceText("adminCampaigns"))}</h2></div>
        <a class="button button-primary" href="../campaign-creation/index.html">${escapeHTML(experienceText("createCampaign"))}</a>
      </header>
      ${renderSampleNotice()}
      <section class="workspace-section admin-campaign-tools" aria-label="${escapeHTML(experienceText("campaignSearch"))}">
        <label class="sr-only" for="admin-campaign-search">${escapeHTML(experienceText("campaignSearch"))}</label>
        <input id="admin-campaign-search" type="search" placeholder="${escapeHTML(experienceText("campaignSearch"))}" value="${escapeHTML(state.query)}" />
        <label class="sr-only" for="admin-status-filter">${escapeHTML(experienceText("filterStatus"))}</label>
        <select id="admin-status-filter">
          ${statusOption("all", "filterAll", state.status === "all")}
          ${statusOption("active", "filterActive", state.status === "active")}
          ${statusOption("paused", "filterPaused", state.status === "paused")}
          ${statusOption("closed", "filterClosed", state.status === "closed")}
          ${statusOption("upcoming", "filterUpcoming", state.status === "upcoming")}
          ${statusOption("completed", "filterCompleted", state.status === "completed")}
        </select>
        <label class="sr-only" for="admin-date-filter">${escapeHTML(experienceText("filterDate"))}</label>
        <select id="admin-date-filter">${statusOption("all", "filterAll", state.createdRange === "all")}${statusOption("30", "filterLast30", state.createdRange === "30")}${statusOption("90", "filterLast90", state.createdRange === "90")}</select>
        <label class="sr-only" for="admin-sort">${escapeHTML(experienceText("sortRecent"))}</label>
        <select id="admin-sort">${statusOption("recent", "sortRecent", state.sort === "recent")}${statusOption("oldest", "sortOldest", state.sort === "oldest")}</select>
      </section>
      <div id="admin-campaign-results">${renderFilteredCampaigns()}</div>`;
  }

  function statusOption(value, labelKey, selected) {
    return `<option value="${value}" ${selected ? "selected" : ""}>${escapeHTML(experienceText(labelKey))}</option>`;
  }

  function renderFilteredCampaigns() {
    const query = state.query.trim().toLocaleLowerCase(getLanguage());
    const now = Date.now();
    const days = Number(state.createdRange);
    const results = state.campaignList.filter((campaign) => {
      if (state.status !== "all" && campaign.status !== state.status) return false;
      if (query && !campaign.title.toLocaleLowerCase(getLanguage()).includes(query)) return false;
      if (days) {
        const date = new Date(campaign.date).getTime();
        if (!Number.isFinite(date) || date < now - days * 24 * 60 * 60 * 1000) return false;
      }
      return true;
    }).sort((a, b) => {
      const difference = new Date(b.date).getTime() - new Date(a.date).getTime();
      return state.sort === "recent" ? difference : -difference;
    });
    if (!results.length) return `<div class="workspace-empty"><p>${escapeHTML(experienceText("noCampaignMatches"))}</p></div>`;
    return renderCampaignTable(results, true);
  }

  function renderCampaignTable(campaigns, showKind) {
    return `<div class="admin-table-wrap"><table class="admin-campaign-table">
      <thead><tr><th scope="col">${escapeHTML(experienceText("campaignName"))}</th><th scope="col">${escapeHTML(experienceText("filterStatus"))}</th><th scope="col">${escapeHTML(experienceText("campaignGoal"))}</th><th scope="col">${escapeHTML(experienceText("campaignCreated"))}</th>${showKind ? `<th scope="col">${escapeHTML(experienceText("campaignActions"))}</th>` : ""}</tr></thead>
      <tbody>${campaigns.map((campaign) => `<tr>
        <th scope="row"><span class="admin-campaign-name">${escapeHTML(campaign.title)}</span>${campaign.demo ? `<span class="admin-example-tag">${escapeHTML(experienceText("sampleDataTag"))}</span>` : ""}</th>
        <td data-label="${escapeHTML(experienceText("filterStatus"))}"><span class="campaign-status status-${escapeHTML(campaign.status)}">${escapeHTML(experienceText(`campaignStatus${campaign.status[0].toUpperCase()}${campaign.status.slice(1)}`))}</span></td>
        <td data-label="${escapeHTML(experienceText("campaignGoal"))}">${escapeHTML(formatXaf(campaign.goal, getLanguage()))} ${escapeHTML(campaign.currency)}</td>
        <td data-label="${escapeHTML(experienceText("campaignCreated"))}">${escapeHTML(formatDate(campaign.date, getLanguage()) || experienceText("campaignNotAvailable"))}</td>
        ${showKind ? `<td data-label="${escapeHTML(experienceText("campaignActions"))}"><a class="text-action" href="${campaign.demo && campaign.slug ? `../campaigns/details/index.html?slug=${encodeURIComponent(campaign.slug)}` : `../joyfund/index.html?id=${encodeURIComponent(campaign.id.replace(/^local-/, ""))}`}">${escapeHTML(experienceText("viewCampaign"))}</a></td>` : ""}
      </tr>`).join("")}</tbody>
    </table></div>`;
  }

  function renderActivity(events) {
    if (!events.length) return `<div class="workspace-empty"><p>${escapeHTML(experienceText("adminActivityEmpty"))}</p></div>`;
    return `<ol class="workspace-activity-list">${events.map((event) => `<li><div><p>${escapeHTML(experienceText(event.type === "created" ? "activityCreated" : event.type === "updated" ? "activityUpdated" : event.type === "paused" ? "activityPaused" : event.type === "closed" ? "activityClosed" : "activityResumed"))}</p><strong>${escapeHTML(event.campaignTitle || experienceText("campaignNotAvailable"))}</strong></div><time datetime="${escapeHTML(event.createdAt)}">${escapeHTML(formatDate(event.createdAt, getLanguage()))}</time></li>`).join("")}</ol>`;
  }

  function renderPlatform() {
    const sections = [
      ["information", "platformInformation"],
      ["settings", "platformSettings"],
      ["records", "administrativeRecords"],
    ];
    return `<header class="workspace-page-heading"><div><p class="section-kicker">${escapeHTML(experienceText("adminTitle"))}</p><h2>${escapeHTML(experienceText("platformAdministration"))}</h2></div></header>
      <p class="workspace-explainer">${escapeHTML(experienceText("platformAdministrationIntro"))}</p>
      <nav class="workspace-tabs" aria-label="${escapeHTML(experienceText("platformAdministration"))}">
        ${sections.map(([key, label]) => `<button type="button" class="workspace-tab ${state.platformSection === key ? "is-current" : ""}" data-platform-section="${key}" ${state.platformSection === key ? 'aria-current="page"' : ""}>${escapeHTML(experienceText(label))}</button>`).join("")}
      </nav>
      <section class="workspace-empty workspace-empty-wide"><h3>${escapeHTML(experienceText(sections.find(([key]) => key === state.platformSection)[1]))}</h3><p>${escapeHTML(experienceText("platformEmpty"))}</p></section>`;
  }

  function renderAccount() {
    const profile = getPrototypeProfiles().find((item) => item.email === session.email.toLocaleLowerCase());
    const createdAt = profile
      ? formatAdminDate(profile.createdAt, getLanguage(), state.prefs.timezone)
      : experienceText("campaignNotAvailable");
    const photo = state.draftPhoto !== null ? state.draftPhoto : state.photo;
    return `<header class="workspace-page-heading"><div><p class="section-kicker">${escapeHTML(experienceText("adminTitle"))}</p><h2>${escapeHTML(experienceText("administratorAccount"))}</h2></div></header>
      <section class="workspace-section admin-account-section" aria-labelledby="admin-profile-title">
        <h3 id="admin-profile-title">${escapeHTML(experienceText("adminProfile"))}</h3>
        <p class="field-hint" id="admin-profile-unsaved" role="status" ${state.profileDirty ? "" : "hidden"}>${escapeHTML(experienceText("unsavedChanges"))}</p>
        <div class="admin-profile-photo-row"><div class="admin-avatar" aria-hidden="true">${photo ? `<img src="${escapeHTML(photo)}" alt="" />` : escapeHTML(`${state.firstName[0] || ""}${state.lastName[0] || ""}`)}</div><p>${escapeHTML(experienceText("adminPhoto"))}</p></div>
        <form id="admin-profile-form" class="workspace-settings-form" novalidate>
          <div class="form-grid-two">
            <div class="form-field"><label for="admin-first-name">${escapeHTML(experienceText("firstName"))}</label><input id="admin-first-name" name="firstName" value="${escapeHTML(state.firstName)}" aria-describedby="admin-first-name-error" ${state.profileErrors.firstName ? 'aria-invalid="true"' : ""} required /><p class="field-error" id="admin-first-name-error">${state.profileErrors.firstName ? escapeHTML(experienceText(state.profileErrors.firstName)) : ""}</p></div>
            <div class="form-field"><label for="admin-last-name">${escapeHTML(experienceText("lastName"))}</label><input id="admin-last-name" name="lastName" value="${escapeHTML(state.lastName)}" aria-describedby="admin-last-name-error" ${state.profileErrors.lastName ? 'aria-invalid="true"' : ""} required /><p class="field-error" id="admin-last-name-error">${state.profileErrors.lastName ? escapeHTML(experienceText(state.profileErrors.lastName)) : ""}</p></div>
          </div>
          <div class="form-grid-two">
            <div class="form-field"><label for="admin-account-email">${escapeHTML(experienceText("email"))}</label><input id="admin-account-email" type="email" value="${escapeHTML(session.email)}" readonly /><button type="button" class="text-action" id="admin-email-preview">${escapeHTML(experienceText("adminEmailChange"))}</button></div>
            <div class="form-field"><label>${escapeHTML(experienceText("adminRole"))}</label><input value="${escapeHTML(experienceText("adminRoleValue"))}" readonly /></div>
          </div>
          <div class="form-grid-two">
            <div class="form-field"><label>${escapeHTML(experienceText("adminStatus"))}</label><input value="${escapeHTML(experienceText("adminStatusValue"))}" readonly /></div>
            <div class="form-field"><label>${escapeHTML(experienceText("adminCreated"))}</label><input value="${escapeHTML(createdAt)}" readonly /></div>
          </div>
          <div class="form-field"><label for="admin-photo-input">${escapeHTML(experienceText("adminPhoto"))}</label><input id="admin-photo-input" type="file" accept="image/jpeg,image/png,image/webp" /><button type="button" class="text-action" id="admin-photo-remove">${escapeHTML(experienceText("removePhoto"))}</button></div>
          <div class="workspace-actions"><button type="button" class="button button-secondary" id="admin-profile-cancel">${escapeHTML(experienceText("cancel"))}</button><button type="submit" class="button button-primary">${escapeHTML(experienceText("saveChanges"))}</button></div>
        </form>
      </section>
      <section class="workspace-section admin-account-section" aria-labelledby="admin-security-title">
        <h3 id="admin-security-title">${escapeHTML(experienceText("adminSecurity"))}</h3>
        <form id="admin-password-form" class="workspace-settings-form" novalidate>
          <div class="form-grid-two">
            ${passwordField("admin-current-password", "currentPassword")}
            ${passwordField("admin-new-password", "newPassword")}
            ${passwordField("admin-confirm-password", "confirmPassword")}
          </div>
          <p class="field-hint">${escapeHTML(experienceText("adminPasswordPreview"))}</p>
          <button type="submit" class="button button-secondary">${escapeHTML(experienceText("changePassword"))}</button>
        </form>
        <div class="admin-session-row"><div><h4>${escapeHTML(experienceText("adminSessions"))}</h4><p>${escapeHTML(experienceText("adminCurrentSession"))}</p><p class="field-hint">${escapeHTML(experienceText("sessionDetailsUnavailable"))}</p></div><button type="button" class="text-action" id="admin-revoke-sessions">${escapeHTML(experienceText("adminRevokeOthers"))}</button></div>
        <p class="field-hint">${escapeHTML(experienceText("adminNoOtherSessions"))}</p>
      </section>
      ${renderPreferences()}`;
  }

  function passwordField(id, key) {
    const passwordName = id === "admin-current-password" ? "current" : id === "admin-new-password" ? "next" : "confirm";
    const autocomplete = passwordName === "current" ? "current-password" : "new-password";
    const error = state.passwordErrors[passwordName];
    return `<div class="form-field"><label for="${id}">${escapeHTML(experienceText(key))}</label><div class="admin-password-field"><input id="${id}" name="${passwordName}" type="password" autocomplete="${autocomplete}" value="${escapeHTML(state.passwordValues[passwordName])}" aria-describedby="${id}-error" ${error ? 'aria-invalid="true"' : ""} required /><button class="password-toggle" type="button" data-admin-password-toggle="${id}" aria-label="${escapeHTML(experienceText("showPassword"))}">${escapeHTML(experienceText("showPassword"))}</button></div><p class="field-error" id="${id}-error">${error ? escapeHTML(experienceText(error)) : ""}</p></div>`;
  }

  function renderPreferences() {
    const timezones = ["Africa/Douala", "Africa/Abidjan", "Europe/Paris", "UTC"];
    const categories = [
      ["campaignActivity", "adminCampaignActivity"],
      ["donationActivity", "adminDonationActivity"],
      ["platformUpdates", "adminPlatformUpdates"],
    ];
    const channelFieldset = (prefix, channelKey, channelLabel) => `<fieldset class="admin-notification-group"><legend>${escapeHTML(experienceText(channelLabel))}</legend>
      <label class="checkbox-label"><input type="checkbox" name="${prefix}Notifications" ${state.prefs[channelKey] ? "checked" : ""} /><span>${escapeHTML(experienceText(channelLabel))}</span></label>
      ${categories.map(([category, label]) => `<label class="checkbox-label"><input type="checkbox" name="${prefix}${category[0].toUpperCase()}${category.slice(1)}" ${state.prefs[`${prefix}${category[0].toUpperCase()}${category.slice(1)}`] ? "checked" : ""} /><span>${escapeHTML(experienceText(label))}</span></label>`).join("")}
      <label class="checkbox-label"><input type="checkbox" name="${prefix}SecurityAlerts" checked disabled /><span>${escapeHTML(experienceText("adminSecurityAlerts"))} · ${escapeHTML(experienceText("adminMandatory"))}</span></label>
    </fieldset>`;
    return `<section class="workspace-section admin-account-section" aria-labelledby="admin-preferences-title">
      <h3 id="admin-preferences-title">${escapeHTML(experienceText("adminPreferences"))}</h3>
      <p class="field-hint" id="admin-prefs-unsaved" role="status" ${state.prefsDirty ? "" : "hidden"}>${escapeHTML(experienceText("unsavedChanges"))}</p>
      <form id="admin-preferences-form" class="workspace-settings-form">
        <div class="form-grid-two">
          <div class="form-field"><label for="admin-language">${escapeHTML(experienceText("languagePreference"))}</label><select id="admin-language" name="language"><option value="fr" ${state.prefs.language === "fr" ? "selected" : ""}>Français</option><option value="en" ${state.prefs.language === "en" ? "selected" : ""}>English</option></select></div>
          <div class="form-field"><label for="admin-timezone">${escapeHTML(experienceText("adminTimezone"))}</label><select id="admin-timezone" name="timezone">${timezones.map((zone) => `<option value="${zone}" ${state.prefs.timezone === zone ? "selected" : ""}>${zone}</option>`).join("")}</select></div>
        </div>
        ${channelFieldset("email", "emailNotifications", "adminEmailNotifications")}
        ${channelFieldset("inApp", "inAppNotifications", "adminInAppNotifications")}
        <div class="workspace-actions"><button type="button" class="button button-secondary" id="admin-prefs-cancel">${escapeHTML(experienceText("cancel"))}</button><button type="submit" class="button button-primary">${escapeHTML(experienceText("saveChanges"))}</button></div>
      </form>
    </section>`;
  }

  function bindCommon() {
    root.querySelector("#admin-mobile-nav")?.addEventListener("change", (event) => {
      goTo(event.target.value);
    });
    root.querySelectorAll("[data-view]").forEach((button) => {
      button.addEventListener("click", () => goTo(button.dataset.view));
    });
    root.querySelectorAll("[data-platform-section]").forEach((button) => {
      button.addEventListener("click", () => goTo("platform", button.dataset.platformSection));
    });
    root.querySelector("#admin-logout").addEventListener("click", () => {
      if (!window.confirm(experienceText("logoutConfirm"))) return;
      try {
        clearPrototypeSession();
        window.location.assign("../auth/login/index.html");
      } catch {
        state.feedback = { key: "storageFailure", type: "error" };
        render();
      }
    });
  }

  function bindView() {
    const search = root.querySelector("#admin-campaign-search");
    if (search) {
      search.addEventListener("input", () => {
        state.query = search.value;
        updateCampaignResults();
      });
      root.querySelector("#admin-status-filter").addEventListener("change", (event) => {
        state.status = event.target.value;
        updateCampaignResults();
      });
      root.querySelector("#admin-date-filter").addEventListener("change", (event) => {
        state.createdRange = event.target.value;
        updateCampaignResults();
      });
      root.querySelector("#admin-sort").addEventListener("change", (event) => {
        state.sort = event.target.value;
        updateCampaignResults();
      });
    }
    bindAccount();
  }

  function updateCampaignResults() {
    const results = root.querySelector("#admin-campaign-results");
    if (results) results.innerHTML = renderFilteredCampaigns();
  }

  function bindAccount() {
    const emailButton = root.querySelector("#admin-email-preview");
    if (emailButton) {
      emailButton.addEventListener("click", () => {
        state.feedback = { key: "adminEmailPreview", type: "info" };
        render();
      });
    }
    const photoInput = root.querySelector("#admin-photo-input");
    if (photoInput) {
      photoInput.addEventListener("change", async () => {
        const file = photoInput.files[0];
        if (!file) return;
        try {
          state.draftPhoto = await readImageFile(file);
          state.profileDirty = true;
          render();
        } catch {
          state.feedback = { key: "adminPhotoError", type: "error" };
          render();
        }
      });
    }
    const removePhoto = root.querySelector("#admin-photo-remove");
    if (removePhoto) {
      removePhoto.addEventListener("click", () => {
        state.draftPhoto = "";
        state.profileDirty = true;
        state.feedback = { key: "adminPhotoRemoveStaged", type: "info" };
        render();
      });
    }
    const cancelProfile = root.querySelector("#admin-profile-cancel");
    if (cancelProfile) {
      cancelProfile.addEventListener("click", () => {
        state.firstName = session.firstName || "";
        state.lastName = session.lastName || "";
        state.draftPhoto = null;
        state.profileDirty = false;
        state.profileErrors = {};
        state.feedback = null;
        render();
      });
    }
    const profileForm = root.querySelector("#admin-profile-form");
    if (profileForm) {
      profileForm.elements.firstName.addEventListener("input", () => {
        state.firstName = profileForm.elements.firstName.value;
        state.profileDirty = true;
        delete state.profileErrors.firstName;
        profileForm.elements.firstName.removeAttribute("aria-invalid");
        root.querySelector("#admin-first-name-error").textContent = "";
        root.querySelector("#admin-profile-unsaved").hidden = false;
      });
      profileForm.elements.lastName.addEventListener("input", () => {
        state.lastName = profileForm.elements.lastName.value;
        state.profileDirty = true;
        delete state.profileErrors.lastName;
        profileForm.elements.lastName.removeAttribute("aria-invalid");
        root.querySelector("#admin-last-name-error").textContent = "";
        root.querySelector("#admin-profile-unsaved").hidden = false;
      });
      profileForm.addEventListener("submit", (event) => {
        event.preventDefault();
        saveAdminProfile(profileForm);
      });
    }
    const passwordForm = root.querySelector("#admin-password-form");
    if (passwordForm) {
      passwordForm.querySelectorAll("input").forEach((input) => {
        input.addEventListener("input", () => {
          state.passwordValues[input.name] = input.value;
          delete state.passwordErrors[input.name];
          input.removeAttribute("aria-invalid");
          root.querySelector(`#${input.id}-error`).textContent = "";
        });
      });
      passwordForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const values = Array.from(passwordForm.querySelectorAll("input")).map((input) => input.value);
        state.passwordValues = { current: values[0], next: values[1], confirm: values[2] };
        state.passwordErrors = {};
        if (!values[0]) state.passwordErrors.current = "requiredField";
        if (!values[1]) state.passwordErrors.next = "requiredField";
        if (!values[2]) state.passwordErrors.confirm = "requiredField";
        else if (values[1] && values[1] !== values[2]) state.passwordErrors.confirm = "passwordMismatch";
        if (Object.keys(state.passwordErrors).length) {
          state.feedback = { key: "createRequired", type: "error" };
          render();
          const firstError = Object.keys(state.passwordErrors)[0];
          const passwordInputId = firstError === "current" ? "admin-current-password" : firstError === "next" ? "admin-new-password" : "admin-confirm-password";
          root.querySelector(`#${passwordInputId}`)?.focus();
          return;
        }
        state.passwordValues = { current: "", next: "", confirm: "" };
        state.passwordErrors = {};
        passwordForm.reset();
        state.feedback = { key: "adminPasswordPreview", type: "info" };
        render();
      });
      passwordForm.querySelectorAll("[data-admin-password-toggle]").forEach((button) => {
        button.addEventListener("click", () => {
          const input = passwordForm.querySelector(`#${button.dataset.adminPasswordToggle}`);
          const show = input.type === "password";
          input.type = show ? "text" : "password";
          button.textContent = experienceText(show ? "hidePassword" : "showPassword");
          button.setAttribute("aria-label", button.textContent);
          input.focus();
        });
      });
    }
    const revokeButton = root.querySelector("#admin-revoke-sessions");
    if (revokeButton) {
      revokeButton.addEventListener("click", () => {
        state.feedback = { key: "adminRevokeFeedback", type: "info" };
        render();
      });
    }
    const prefsForm = root.querySelector("#admin-preferences-form");
    if (prefsForm) {
      prefsForm.addEventListener("change", () => {
        state.prefs = readPreferencesForm(prefsForm);
        state.prefsDirty = true;
        root.querySelector("#admin-prefs-unsaved").hidden = false;
      });
      prefsForm.addEventListener("submit", (event) => {
        event.preventDefault();
        state.prefs = readPreferencesForm(prefsForm);
        state.prefsDirty = true;
        savePreferences();
      });
      root.querySelector("#admin-prefs-cancel").addEventListener("click", () => {
        state.prefs = { ...state.savedPrefs };
        state.prefsDirty = false;
        state.feedback = null;
        render();
      });
    }
  }

  function readPreferencesForm(form) {
    return {
      language: form.elements.language.value,
      timezone: form.elements.timezone.value,
      emailNotifications: form.elements.emailNotifications.checked,
      inAppNotifications: form.elements.inAppNotifications.checked,
      emailCampaignActivity: form.elements.emailCampaignActivity.checked,
      emailDonationActivity: form.elements.emailDonationActivity.checked,
      emailPlatformUpdates: form.elements.emailPlatformUpdates.checked,
      emailSecurityAlerts: true,
      inAppCampaignActivity: form.elements.inAppCampaignActivity.checked,
      inAppDonationActivity: form.elements.inAppDonationActivity.checked,
      inAppPlatformUpdates: form.elements.inAppPlatformUpdates.checked,
      inAppSecurityAlerts: true,
    };
  }

  function saveAdminProfile(form) {
    const firstName = form.elements.firstName.value.trim();
    const lastName = form.elements.lastName.value.trim();
    state.profileErrors = {};
    if (!firstName) state.profileErrors.firstName = "requiredField";
    if (!lastName) state.profileErrors.lastName = "requiredField";
    if (!firstName || !lastName) {
      state.feedback = { key: "createRequired", type: "error" };
      render();
      root.querySelector("#admin-profile-form [aria-invalid='true']")?.focus();
      return;
    }
    try {
      const updated = updatePrototypeProfile(session.email, { firstName, lastName });
      const photo = state.draftPhoto === null ? state.photo : state.draftPhoto;
      if (photo) localStorage.setItem(`${ADMIN_PHOTO_PREFIX}${session.email.toLocaleLowerCase()}`, photo);
      else localStorage.removeItem(`${ADMIN_PHOTO_PREFIX}${session.email.toLocaleLowerCase()}`);
      state.photo = photo;
      state.draftPhoto = photo;
      state.firstName = updated.firstName;
      state.lastName = updated.lastName;
      state.profileErrors = {};
      session.firstName = updated.firstName;
      session.lastName = updated.lastName;
      state.profileDirty = false;
      state.feedback = { key: "profileSaved", type: "success" };
    } catch {
      state.feedback = { key: "storageFailure", type: "error" };
    }
    render();
  }

  function savePreferences() {
    try {
      state.prefs.emailSecurityAlerts = true;
      state.prefs.inAppSecurityAlerts = true;
      const timezoneChanged = state.prefs.timezone !== state.savedPrefs.timezone;
      localStorage.setItem(`${ADMIN_PREFERENCES_PREFIX}${session.email.toLocaleLowerCase()}`, JSON.stringify(state.prefs));
      state.savedPrefs = { ...state.prefs };
      state.prefsDirty = false;
      if (state.prefs.language !== getLanguage()) setLanguage(state.prefs.language);
      state.feedback = { key: timezoneChanged ? "timezoneSaved" : "adminSettingsSaved", type: "success" };
    } catch {
      state.feedback = { key: "storageFailure", type: "error" };
    }
    render();
  }

  onLanguageChange(render);
  render();
}
