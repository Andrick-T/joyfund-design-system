import { getLanguage, onLanguageChange, setLanguage } from "../core/i18n.js";
import {
  addPrototypeActivity,
  formatDate,
  getOrganizerCampaigns,
  getPrototypeActivity,
  updatePrototypeCampaign,
} from "../core/prototype-data.js";
import {
  clearPrototypeSession,
  getPrototypeSession,
  loginLocation,
  updatePrototypeProfile,
} from "../core/prototype-auth.js";
import { escapeHTML, readImageFile } from "../core/experience-utils.js";
import { refreshReveal } from "../core/reveal.js";
import { experienceText } from "../i18n/experience-translations.js";

const VIEWS = new Set(["overview", "campaigns", "contributions", "settings"]);
const NAV_ITEMS = [
  ["overview", "organizerNavOverview"],
  ["campaigns", "organizerNavCampaigns"],
  ["contributions", "organizerNavContributions"],
  ["settings", "organizerNavSettings"],
];

function localizeShell() {
  document.querySelectorAll("[data-exp-key]").forEach((element) => {
    element.textContent = experienceText(element.dataset.expKey);
  });
}

function statusLabel(status) {
  const known = ["active", "paused", "closed", "upcoming", "completed"];
  const value = known.includes(status) ? status : "unavailable";
  const key = `campaignStatus${value[0].toUpperCase()}${value.slice(1)}`;
  return experienceText(key);
}

export function initOrganizerDashboard() {
  const root = document.querySelector("#organizer-root");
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
    if (session.role !== "ORGANIZER") {
      const target = `${window.location.pathname}${window.location.search}`;
      window.location.replace(loginLocation(target, "denied"));
      return;
    }
  } catch {
    root.innerHTML = `<p class="form-feedback" data-state="error" role="alert">${escapeHTML(experienceText("invalidStoredData"))}</p>`;
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const currentView = params.get("view");
  const state = {
    view: VIEWS.has(currentView) ? currentView : "overview",
    campaigns: [],
    activities: [],
    loadError: false,
    editId: "",
    editTitle: "",
    editMessage: "",
    editCover: "",
    feedback: null,
    firstName: session.firstName || "",
    lastName: session.lastName || "",
    language: getLanguage(),
  };

  function loadData() {
    try {
      state.campaigns = getOrganizerCampaigns(session.email);
      state.activities = getPrototypeActivity(session.email);
      state.loadError = false;
    } catch {
      state.loadError = true;
    }
  }

  function navigate(view) {
    if (!VIEWS.has(view)) return;
    state.view = view;
    state.feedback = null;
    params.set("view", view);
    history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
    render();
  }

  function navLink(view, key) {
    return `<button type="button" class="workspace-nav-link ${state.view === view ? "is-current" : ""}" data-view="${view}" ${state.view === view ? 'aria-current="page"' : ""}>${escapeHTML(experienceText(key))}</button>`;
  }

  function render() {
    localizeShell();
    loadData();
    document.title = `${experienceText("organizerTitle")} · JoyFund`;
    const fullName = `${session.firstName || ""} ${session.lastName || ""}`.trim();
    const content = state.loadError
      ? `<p class="form-feedback" data-state="error" role="alert">${escapeHTML(experienceText("invalidStoredData"))}</p>`
      : renderView();
    root.innerHTML = `<div class="workspace-layout">
      <aside class="workspace-sidebar" aria-label="${escapeHTML(experienceText("organizerTitle"))}">
        <p class="workspace-eyebrow">${escapeHTML(experienceText("prototypeLabel"))}</p>
        <h1 class="workspace-sidebar-title">${escapeHTML(experienceText("organizerTitle"))}</h1>
        <label class="sr-only" for="organizer-mobile-nav">${escapeHTML(experienceText("organizerTitle"))}</label>
        <select class="workspace-mobile-destination" id="organizer-mobile-nav" aria-label="${escapeHTML(experienceText("organizerTitle"))}">
          ${NAV_ITEMS.map(([view, key]) => `<option value="${view}" ${state.view === view ? "selected" : ""}>${escapeHTML(experienceText(key))}</option>`).join("")}
        </select>
        <nav class="workspace-nav" aria-label="${escapeHTML(experienceText("organizerTitle"))}">
          ${NAV_ITEMS.map(([view, key]) => navLink(view, key)).join("")}
        </nav>
        <button class="workspace-logout" type="button" id="organizer-logout">${escapeHTML(experienceText("logout"))}</button>
      </aside>
      <section class="workspace-content">
        <div class="workspace-topline">
          <p>${escapeHTML(experienceText("organizerWelcome").replace("{name}", fullName))}</p>
          <p class="workspace-user-email">${escapeHTML(session.email)}</p>
        </div>
        ${state.feedback ? `<p class="form-feedback" data-state="${escapeHTML(state.feedback.type)}" role="status">${escapeHTML(experienceText(state.feedback.key))}</p>` : ""}
        ${content}
        <p class="prototype-note">${escapeHTML(experienceText("prototypeNote"))}</p>
      </section>
    </div>`;
    bindCommon();
    bindCurrentView();
    refreshReveal(root);
  }

  function renderView() {
    switch (state.view) {
      case "campaigns":
        return renderCampaigns();
      case "contributions":
        return renderContributions();
      case "settings":
        return renderSettings();
      default:
        return renderOverview();
    }
  }

  function renderOverview() {
    const recent = state.activities.slice(0, 5);
    return `<header class="workspace-page-heading">
        <div><p class="section-kicker">${escapeHTML(experienceText("organizerTitle"))}</p><h2>${escapeHTML(experienceText("organizerNavOverview"))}</h2></div>
        <a class="button button-primary" href="../campaign-creation/index.html">${escapeHTML(experienceText("organizerStart"))}</a>
      </header>
      <section class="workspace-metrics" aria-label="${escapeHTML(experienceText("organizerTitle"))}">
        <div class="workspace-metric"><p>${escapeHTML(experienceText("organizerCount"))}</p><strong>${state.campaigns.length}</strong><span>${escapeHTML(experienceText("localCampaignCount"))}</span></div>
        <div class="workspace-metric"><p>${escapeHTML(experienceText("organizerCollected"))}</p><strong>—</strong><span>${escapeHTML(experienceText("currentAmountUnavailable"))}</span></div>
      </section>
      <section class="workspace-section">
        <div class="workspace-section-heading"><h3>${escapeHTML(experienceText("organizerCampaignList"))}</h3><button class="text-action" type="button" data-view="campaigns">${escapeHTML(experienceText("organizerNavCampaigns"))}</button></div>
        ${state.campaigns.length ? renderCampaignList(state.campaigns.slice(0, 3)) : `<div class="workspace-empty"><p>${escapeHTML(experienceText("organizerNoCampaigns"))}</p><a class="text-action" href="../campaign-creation/index.html">${escapeHTML(experienceText("organizerStart"))}</a></div>`}
      </section>
      <section class="workspace-section">
        <div class="workspace-section-heading"><h3>${escapeHTML(experienceText("organizerRecent"))}</h3></div>
        ${renderActivityList(recent)}
      </section>`;
  }

  function renderCampaigns() {
    return `<header class="workspace-page-heading">
        <div><p class="section-kicker">${escapeHTML(experienceText("organizerTitle"))}</p><h2>${escapeHTML(experienceText("organizerNavCampaigns"))}</h2></div>
        <a class="button button-primary" href="../campaign-creation/index.html">${escapeHTML(experienceText("organizerStart"))}</a>
      </header>
      <p class="workspace-explainer">${escapeHTML(experienceText("campaignManageLocal"))}</p>
      ${state.campaigns.length ? renderCampaignList(state.campaigns) : `<div class="workspace-empty"><h3>${escapeHTML(experienceText("organizerNoCampaigns"))}</h3><a class="button button-secondary" href="../campaign-creation/index.html">${escapeHTML(experienceText("organizerStart"))}</a></div>`}`;
  }

  function renderCampaignList(campaigns) {
    return `<div class="workspace-campaign-list">${campaigns.map((campaign) => renderCampaign(campaign)).join("")}</div>`;
  }

  function renderCampaign(campaign) {
    const editing = state.editId === campaign.id;
    const publicUrl = `../joyfund/index.html?id=${encodeURIComponent(campaign.id)}`;
    if (editing) {
      return `<article class="workspace-campaign workspace-campaign-edit">
        <div class="workspace-campaign-image">${state.editCover ? `<img src="${escapeHTML(state.editCover)}" alt="" />` : ""}</div>
        <form class="workspace-campaign-edit-form" data-campaign-id="${escapeHTML(campaign.id)}">
          <h3>${escapeHTML(experienceText("editCampaign"))}</h3>
          <p class="field-hint">${escapeHTML(experienceText("editAllowedOnly"))}</p>
          <label for="edit-title-${escapeHTML(campaign.id)}">${escapeHTML(experienceText("createTitleLabel"))}</label>
          <input id="edit-title-${escapeHTML(campaign.id)}" name="title" value="${escapeHTML(state.editTitle)}" required />
          <label for="edit-message-${escapeHTML(campaign.id)}">${escapeHTML(experienceText("createMessage"))}</label>
          <textarea id="edit-message-${escapeHTML(campaign.id)}" name="message" rows="4" required>${escapeHTML(state.editMessage)}</textarea>
          <label for="edit-cover-${escapeHTML(campaign.id)}">${escapeHTML(experienceText("createCover"))}</label>
          <input id="edit-cover-${escapeHTML(campaign.id)}" name="cover" type="file" accept="image/jpeg,image/png,image/webp" />
          <div class="workspace-actions"><button class="button button-secondary" type="button" data-action="cancel-edit">${escapeHTML(experienceText("cancel"))}</button><button class="button button-primary" type="submit">${escapeHTML(experienceText("saveChanges"))}</button></div>
        </form>
      </article>`;
    }

    return `<article class="workspace-campaign">
      <a class="workspace-campaign-image" href="${publicUrl}" aria-label="${escapeHTML(experienceText("viewCampaign"))}: ${escapeHTML(campaign.title)}"><img src="${escapeHTML(campaign.coverData)}" alt="" /></a>
      <div class="workspace-campaign-body">
        <div class="workspace-campaign-title-line"><h3>${escapeHTML(campaign.title)}</h3><span class="campaign-status status-${escapeHTML(["active", "paused", "closed", "upcoming", "completed"].includes(campaign.status) ? campaign.status : "unavailable")}">${escapeHTML(statusLabel(campaign.status))}</span></div>
        <p class="workspace-campaign-summary">${escapeHTML(campaign.message)}</p>
        <dl class="workspace-campaign-facts">
          <div><dt>${escapeHTML(experienceText("campaignGoal"))}</dt><dd>${escapeHTML(new Intl.NumberFormat(getLanguage() === "fr" ? "fr-CM" : "en-CM", { maximumFractionDigits: 0 }).format(campaign.goal))} XAF</dd></div>
          <div><dt>${escapeHTML(experienceText("campaignCreated"))}</dt><dd>${escapeHTML(formatDate(campaign.createdAt, getLanguage()))}</dd></div>
          ${campaign.endDate ? `<div><dt>${escapeHTML(experienceText("campaignEndDate"))}</dt><dd>${escapeHTML(formatDate(campaign.endDate, getLanguage()))}</dd></div>` : ""}
        </dl>
        <div class="workspace-actions">
          <a class="text-action" href="${publicUrl}">${escapeHTML(experienceText("viewCampaign"))}</a>
          ${campaign.status !== "closed" ? `<button class="text-action" type="button" data-action="edit" data-id="${escapeHTML(campaign.id)}">${escapeHTML(experienceText("editCampaign"))}</button>` : ""}
          ${campaign.status === "active" ? `<button class="text-action" type="button" data-action="pause" data-id="${escapeHTML(campaign.id)}">${escapeHTML(experienceText("pauseCampaign"))}</button>` : ""}
          ${campaign.status === "paused" ? `<button class="text-action" type="button" data-action="resume" data-id="${escapeHTML(campaign.id)}">${escapeHTML(experienceText("resumeCampaign"))}</button>` : ""}
          ${campaign.status !== "closed" ? `<button class="text-action action-destructive" type="button" data-action="close" data-id="${escapeHTML(campaign.id)}">${escapeHTML(experienceText("closeCampaign"))}</button>` : ""}
        </div>
      </div>
    </article>`;
  }

  function renderActivityList(events) {
    if (!events.length) {
      return `<div class="workspace-empty"><p>${escapeHTML(experienceText("organizerNoActivity"))}</p></div>`;
    }
    return `<ol class="workspace-activity-list">${events.map((event) => {
      const key = {
        created: "activityCreated",
        updated: "activityUpdated",
        paused: "activityPaused",
        resumed: "activityResumed",
        closed: "activityClosed",
      }[event.type] || "activityUpdated";
      return `<li><div><p>${escapeHTML(experienceText(key))}</p><strong>${escapeHTML(event.campaignTitle || experienceText("campaignNotAvailable"))}</strong></div><time datetime="${escapeHTML(event.createdAt)}">${escapeHTML(formatDate(event.createdAt, getLanguage()))}</time></li>`;
    }).join("")}</ol>`;
  }

  function renderContributions() {
    return `<header class="workspace-page-heading"><div><p class="section-kicker">${escapeHTML(experienceText("organizerTitle"))}</p><h2>${escapeHTML(experienceText("organizerNavContributions"))}</h2></div></header>
      <div class="workspace-empty workspace-empty-wide"><h3>${escapeHTML(experienceText("organizerNoContributions"))}</h3><p>${escapeHTML(experienceText("contributionPrivacy"))}</p></div>`;
  }

  function renderSettings() {
    return `<header class="workspace-page-heading"><div><p class="section-kicker">${escapeHTML(experienceText("organizerTitle"))}</p><h2>${escapeHTML(experienceText("accountSettingsTitle"))}</h2></div></header>
      <section class="workspace-section settings-section" aria-labelledby="organizer-profile-heading">
        <h3 id="organizer-profile-heading">${escapeHTML(experienceText("profileDetails"))}</h3>
        <form id="organizer-profile-form" class="workspace-settings-form">
          <div class="form-grid-two">
            <div class="form-field"><label for="organizer-first-name">${escapeHTML(experienceText("firstName"))}</label><input id="organizer-first-name" name="firstName" value="${escapeHTML(state.firstName)}" required /></div>
            <div class="form-field"><label for="organizer-last-name">${escapeHTML(experienceText("lastName"))}</label><input id="organizer-last-name" name="lastName" value="${escapeHTML(state.lastName)}" required /></div>
          </div>
          <div class="form-field"><label for="organizer-account-email">${escapeHTML(experienceText("email"))}</label><input id="organizer-account-email" type="email" value="${escapeHTML(session.email)}" readonly /></div>
          <div class="form-field"><label for="organizer-language">${escapeHTML(experienceText("languagePreference"))}</label><select id="organizer-language" name="language"><option value="fr" ${state.language === "fr" ? "selected" : ""}>Français</option><option value="en" ${state.language === "en" ? "selected" : ""}>English</option></select></div>
          <button class="button button-primary" type="submit">${escapeHTML(experienceText("profileSave"))}</button>
        </form>
      </section>`;
  }

  function bindCommon() {
    root.querySelector("#organizer-mobile-nav")?.addEventListener("change", (event) => {
      navigate(event.target.value);
    });
    root.querySelectorAll("[data-view]").forEach((button) => {
      button.addEventListener("click", () => navigate(button.dataset.view));
    });
    root.querySelector("#organizer-logout").addEventListener("click", () => {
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

  function bindCurrentView() {
    root.querySelectorAll("[data-action]").forEach((button) => {
      button.addEventListener("click", () => handleAction(button.dataset.action, button.dataset.id));
    });
    root.querySelectorAll(".workspace-campaign-edit-form").forEach((form) => {
      form.elements.title.addEventListener("input", () => {
        state.editTitle = form.elements.title.value;
      });
      form.elements.message.addEventListener("input", () => {
        state.editMessage = form.elements.message.value;
      });
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        saveCampaign(form);
      });
    });
    const profileForm = root.querySelector("#organizer-profile-form");
    if (profileForm) {
      profileForm.elements.firstName.addEventListener("input", () => {
        state.firstName = profileForm.elements.firstName.value;
      });
      profileForm.elements.lastName.addEventListener("input", () => {
        state.lastName = profileForm.elements.lastName.value;
      });
      profileForm.elements.language.addEventListener("change", (event) => {
        state.language = event.target.value;
      });
      profileForm.addEventListener("submit", (event) => {
        event.preventDefault();
        saveProfile(profileForm);
      });
    }
  }

  function handleAction(action, id) {
    if (action === "cancel-edit") {
      state.editId = "";
      render();
      return;
    }
    const campaign = state.campaigns.find((item) => item.id === id);
    if (!campaign) return;
    if (action === "edit") {
      state.editId = campaign.id;
      state.editTitle = campaign.title;
      state.editMessage = campaign.message;
      state.editCover = campaign.coverData;
      render();
      root.querySelector(`[name="title"]`)?.focus();
      return;
    }
    const nextStatus = action === "pause" ? "paused" : action === "resume" ? "active" : action === "close" ? "closed" : "";
    if (!nextStatus) return;
    const confirmationKey = `confirm${action[0].toUpperCase()}${action.slice(1)}`;
    if (!window.confirm(experienceText(confirmationKey))) return;
    try {
      updatePrototypeCampaign(campaign.id, { status: nextStatus, updatedAt: new Date().toISOString() });
      try {
        addPrototypeActivity({
          campaignId: campaign.id,
          campaignTitle: campaign.title,
          organizerEmail: session.email.toLocaleLowerCase(),
          actorRole: session.role,
          type: action === "pause" ? "paused" : action === "resume" ? "resumed" : "closed",
        });
        state.feedback = {
          key: action === "pause" ? "campaignPaused" : action === "resume" ? "campaignResumed" : "campaignClosed",
          type: "success",
        };
      } catch {
        state.feedback = { key: "activityLogUnavailable", type: "warning" };
      }
      render();
    } catch {
      state.feedback = { key: "storageFailure", type: "error" };
      render();
    }
  }

  async function saveCampaign(form) {
    const id = form.dataset.campaignId;
    const campaign = state.campaigns.find((item) => item.id === id);
    if (!campaign) return;
    const title = form.elements.title.value.trim();
    const message = form.elements.message.value.trim();
    if (!title || !message) {
      state.feedback = { key: "createRequired", type: "error" };
      render();
      return;
    }
    let coverData = state.editCover;
    const image = form.elements.cover.files[0];
    if (image) {
      try {
        coverData = await readImageFile(image);
      } catch {
        state.feedback = { key: "adminPhotoError", type: "error" };
        render();
        return;
      }
    }
    try {
      updatePrototypeCampaign(id, { title, message, coverData, updatedAt: new Date().toISOString() });
      try {
        addPrototypeActivity({
          campaignId: id,
          campaignTitle: title,
          organizerEmail: session.email.toLocaleLowerCase(),
          actorRole: session.role,
          type: "updated",
        });
        state.feedback = { key: "campaignSaved", type: "success" };
      } catch {
        state.feedback = { key: "activityLogUnavailable", type: "warning" };
      }
      state.editId = "";
    } catch {
      state.feedback = { key: "storageFailure", type: "error" };
    }
    render();
  }

  function saveProfile(form) {
    const firstName = form.elements.firstName.value.trim();
    const lastName = form.elements.lastName.value.trim();
    const language = form.elements.language.value;
    if (!firstName || !lastName) {
      state.firstName = firstName;
      state.lastName = lastName;
      state.feedback = { key: "createRequired", type: "error" };
      render();
      return;
    }
    try {
      const updated = updatePrototypeProfile(session.email, { firstName, lastName });
      session.firstName = updated.firstName;
      session.lastName = updated.lastName;
      state.firstName = updated.firstName;
      state.lastName = updated.lastName;
      state.language = language;
      if (language !== getLanguage()) setLanguage(language);
      state.feedback = { key: "profileSaved", type: "success" };
    } catch {
      state.feedback = { key: "storageFailure", type: "error" };
    }
    render();
  }

  onLanguageChange(render);
  render();
}
