import { getLanguage, onLanguageChange } from "../core/i18n.js";
import {
  addPrototypeActivity,
  addPrototypeCampaign,
  formatDate,
  formatXaf,
} from "../core/prototype-data.js";
import { getPrototypeSession, loginLocation } from "../core/prototype-auth.js";
import {
  copyText,
  escapeHTML,
  makeId,
  readImageFile,
} from "../core/experience-utils.js";
import { experienceText } from "../i18n/experience-translations.js";

const OCCASIONS = [
  ["birthday", "occasionBirthday"],
  ["wedding", "occasionWedding"],
  ["anniversary", "occasionAnniversary"],
  ["memory", "occasionMemory"],
  ["community", "occasionCommunity"],
  ["challenge", "occasionChallenge"],
  ["other", "occasionOther"],
];

function localizeShell() {
  document.querySelectorAll("[data-exp-key]").forEach((element) => {
    element.textContent = experienceText(element.dataset.expKey);
  });
}

function fieldError(state, name) {
  const key = state.errors[name];
  return `<p class="field-error" id="${name}-error" aria-live="polite">${key ? escapeHTML(experienceText(key)) : ""}</p>`;
}

export function initCampaignCreation() {
  const root = document.querySelector("#campaign-creation-root");
  if (!root) return;

  let session;
  try {
    const result = getPrototypeSession();
    session = result.session;
    if (!session) {
      const target = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      window.location.replace(loginLocation(target, result.expired ? "expired" : ""));
      return;
    }
    if (!["ORGANIZER", "SYSTEM_ADMIN"].includes(session.role)) {
      const target = `${window.location.pathname}${window.location.search}`;
      window.location.replace(loginLocation(target, "denied"));
      return;
    }
  } catch {
    root.innerHTML = `<p class="form-feedback" data-state="error" role="alert">${escapeHTML(experienceText("invalidStoredData"))}</p>`;
    return;
  }

  const state = {
    title: "",
    occasion: "",
    message: "",
    coverData: "",
    goal: "",
    endDate: "",
    errors: {},
    feedback: null,
    pending: false,
    campaign: null,
    url: "",
  };
  const organizerName = `${session.firstName || ""} ${session.lastName || ""}`.trim();

  function render() {
    localizeShell();
    document.title = `${experienceText("createPageTitle")} · JoyFund`;
    if (state.campaign) {
      renderSuccess();
      return;
    }
    const options = OCCASIONS.map(
      ([value, labelKey]) =>
        `<option value="${value}" ${state.occasion === value ? "selected" : ""}>${escapeHTML(experienceText(labelKey))}</option>`,
    ).join("");
    root.innerHTML = `<div class="creation-layout">
      <section class="creation-form-panel" aria-labelledby="create-heading">
        <p class="section-kicker">${escapeHTML(experienceText("startJoyfund"))}</p>
        <h1 id="create-heading">${escapeHTML(experienceText("createPageTitle"))}</h1>
        <p class="creation-intro">${escapeHTML(experienceText("createPageIntro"))}</p>
        <form id="joyfund-create-form" novalidate>
          ${state.feedback ? `<p class="form-feedback" data-state="${escapeHTML(state.feedback.type)}" role="status">${escapeHTML(experienceText(state.feedback.key))}</p>` : ""}
          <div class="form-field">
            <label for="joyfund-title">${escapeHTML(experienceText("createTitleLabel"))}</label>
            <input id="joyfund-title" name="title" type="text" value="${escapeHTML(state.title)}" aria-describedby="title-error" ${state.errors.title ? 'aria-invalid="true"' : ""} required />
            <p class="field-hint">${escapeHTML(experienceText("createTitleHelp"))}</p>
            ${fieldError(state, "title")}
          </div>
          <div class="form-field">
            <label for="joyfund-occasion">${escapeHTML(experienceText("createOccasion"))}</label>
            <select id="joyfund-occasion" name="occasion" aria-describedby="occasion-error" ${state.errors.occasion ? 'aria-invalid="true"' : ""} required>
              <option value="">${escapeHTML(experienceText("filterAll"))}</option>${options}
            </select>
            ${fieldError(state, "occasion")}
          </div>
          <div class="form-field">
            <label for="joyfund-message">${escapeHTML(experienceText("createMessage"))}</label>
            <textarea id="joyfund-message" name="message" rows="5" aria-describedby="message-hint message-error" ${state.errors.message ? 'aria-invalid="true"' : ""} required>${escapeHTML(state.message)}</textarea>
            <p class="field-hint" id="message-hint">${escapeHTML(experienceText("createMessageHelp"))}</p>
            ${fieldError(state, "message")}
          </div>
          <div class="form-field">
            <label for="joyfund-cover">${escapeHTML(experienceText("createCover"))}</label>
            <input id="joyfund-cover" name="cover" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="cover-hint cover-error" aria-required="true" ${state.errors.cover ? 'aria-invalid="true"' : ""} />
            <p class="field-hint" id="cover-hint">${escapeHTML(experienceText("createCoverHelp"))}</p>
            ${fieldError(state, "cover")}
          </div>
          <div class="form-grid-two">
            <div class="form-field">
              <label for="joyfund-goal">${escapeHTML(experienceText("createGoal"))}</label>
              <input id="joyfund-goal" name="goal" type="number" inputmode="numeric" min="1" step="1" value="${escapeHTML(state.goal)}" aria-describedby="goal-error" ${state.errors.goal ? 'aria-invalid="true"' : ""} required />
              ${fieldError(state, "goal")}
            </div>
            <div class="form-field">
              <label for="joyfund-end-date">${escapeHTML(experienceText("createEndDate"))}</label>
              <input id="joyfund-end-date" name="endDate" type="date" value="${escapeHTML(state.endDate)}" />
            </div>
          </div>
          <div class="form-grid-two organizer-prefill">
            <div class="form-field">
              <label for="organizer-name">${escapeHTML(experienceText("organizerName"))}</label>
              <input id="organizer-name" name="organizerName" type="text" value="${escapeHTML(organizerName)}" readonly />
            </div>
            <div class="form-field">
              <label for="organizer-email">${escapeHTML(experienceText("organizerEmail"))}</label>
              <input id="organizer-email" name="organizerEmail" type="email" value="${escapeHTML(session.email)}" readonly />
            </div>
          </div>
          <button class="button button-primary creation-submit" type="submit" ${state.pending ? "disabled" : ""}>${escapeHTML(state.pending ? experienceText("createSaving") : experienceText("createSubmit"))}</button>
          <p class="prototype-note">${escapeHTML(experienceText("prototypeNote"))}</p>
        </form>
      </section>
      <aside class="creation-preview-panel" aria-labelledby="preview-heading">
        <div class="creation-preview-heading">
          <p class="section-kicker">${escapeHTML(experienceText("prototypeLabel"))}</p>
          <h2 id="preview-heading">${escapeHTML(experienceText("previewTitle"))}</h2>
          <p>${escapeHTML(experienceText("previewHint"))}</p>
        </div>
        <article class="created-joyfund-card" id="joyfund-live-preview">
          ${state.coverData ? `<img class="created-joyfund-cover" src="${escapeHTML(state.coverData)}" alt="" />` : `<div class="created-joyfund-cover cover-placeholder">${escapeHTML(experienceText("coverPlaceholder"))}</div>`}
          <div class="created-joyfund-copy">
            <p class="campaign-status status-active">${escapeHTML(experienceText("campaignStatusActive"))}</p>
            <h3>${escapeHTML(state.title || experienceText("createTitleLabel"))}</h3>
            <p>${escapeHTML(state.message || experienceText("createMessageHelp"))}</p>
            <dl>
              <div><dt>${escapeHTML(experienceText("createGoal"))}</dt><dd>${state.goal ? `${escapeHTML(formatXaf(Number(state.goal), getLanguage()))} XAF` : "—"}</dd></div>
              <div><dt>${escapeHTML(experienceText("organizerName"))}</dt><dd>${escapeHTML(organizerName)}</dd></div>
            </dl>
          </div>
        </article>
      </aside>
    </div>`;
    bindForm();
  }

  function bindForm() {
    const form = root.querySelector("#joyfund-create-form");
    form.querySelectorAll("input:not([type='file']), select, textarea").forEach((input) => {
      input.addEventListener("input", () => {
        state[input.name] = input.value;
        if (state.errors[input.name]) {
          delete state.errors[input.name];
          input.removeAttribute("aria-invalid");
          const error = root.querySelector(`#${input.name}-error`);
          if (error) error.textContent = "";
        }
        updatePreview();
      });
      input.addEventListener("change", () => {
        state[input.name] = input.value;
        updatePreview();
      });
    });
    form.querySelector("#joyfund-cover").addEventListener("change", async (event) => {
      const input = event.currentTarget;
      const file = input.files[0];
      if (!file) return;
      try {
        state.coverData = await readImageFile(file);
        delete state.errors.cover;
        updatePreview();
        const error = root.querySelector("#cover-error");
        if (error) error.textContent = "";
        input.removeAttribute("aria-invalid");
      } catch {
        state.coverData = "";
        state.errors.cover = "createImageInvalid";
        const error = root.querySelector("#cover-error");
        if (error) error.textContent = experienceText("createImageInvalid");
        input.setAttribute("aria-invalid", "true");
        updatePreview();
      }
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (state.pending) return;
      submit();
    });
  }

  function updatePreview() {
    const preview = root.querySelector("#joyfund-live-preview");
    if (!preview) return;
    const cover = preview.querySelector(".created-joyfund-cover");
    if (state.coverData) {
      if (cover.tagName === "IMG") cover.src = state.coverData;
      else {
        const image = document.createElement("img");
        image.className = "created-joyfund-cover";
        image.alt = "";
        image.src = state.coverData;
        cover.replaceWith(image);
      }
    } else if (cover.tagName === "IMG") {
      const placeholder = document.createElement("div");
      placeholder.className = "created-joyfund-cover cover-placeholder";
      placeholder.textContent = experienceText("coverPlaceholder");
      cover.replaceWith(placeholder);
    }
    preview.querySelector("h3").textContent =
      state.title || experienceText("createTitleLabel");
    preview.querySelector(".created-joyfund-copy > p:not(.campaign-status)").textContent =
      state.message || experienceText("createMessageHelp");
    preview.querySelector("dl div:first-child dd").textContent = state.goal
      ? `${formatXaf(Number(state.goal), getLanguage())} XAF`
      : "—";
  }

  function submit() {
    state.errors = {};
    for (const name of ["title", "occasion", "message"]) {
      if (!state[name].trim()) state.errors[name] = "requiredField";
    }
    if (!state.coverData) state.errors.cover = "createCoverRequired";
    if (!Number.isFinite(Number(state.goal)) || Number(state.goal) <= 0) {
      state.errors.goal = "createGoalInvalid";
    }
    if (Object.keys(state.errors).length) {
      state.feedback = { key: "createRequired", type: "error" };
      render();
      root.querySelector(`[name="${Object.keys(state.errors)[0]}"]`)?.focus();
      return;
    }

    state.pending = true;
    state.feedback = null;
    render();
    window.requestAnimationFrame(() => {
      const id = makeId("joyfund");
      const campaign = {
        id,
        title: state.title.trim(),
        occasion: state.occasion,
        message: state.message.trim(),
        coverData: state.coverData,
        goal: Number(state.goal),
        currency: "XAF",
        endDate: state.endDate || "",
        organizerName,
        organizerEmail: session.email.toLocaleLowerCase(),
        status: "active",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        addPrototypeCampaign(campaign);
      } catch {
        state.pending = false;
        state.feedback = { key: "createStorageError", type: "error" };
        render();
        return;
      }
      try {
        addPrototypeActivity({
          campaignId: id,
          campaignTitle: campaign.title,
          organizerEmail: campaign.organizerEmail,
          actorRole: session.role,
          type: "created",
        });
      } catch {
        state.feedback = { key: "activityLogUnavailable", type: "warning" };
      }
      state.campaign = campaign;
      const publicUrl = new URL("../joyfund/index.html", window.location.href);
      publicUrl.searchParams.set("id", id);
      state.url = publicUrl.href;
      state.pending = false;
      render();
    });
  }

  function renderSuccess() {
    const campaign = state.campaign;
    root.innerHTML = `<section class="creation-success" aria-labelledby="creation-success-heading">
      <p class="section-kicker">${escapeHTML(experienceText("publicationStatus"))}</p>
      <h1 id="creation-success-heading">${escapeHTML(experienceText("createSuccessTitle"))}</h1>
      <p class="creation-intro">${escapeHTML(experienceText("createSuccessText"))}</p>
      ${state.feedback ? `<p class="form-feedback" data-state="warning" role="status">${escapeHTML(experienceText(state.feedback.key))}</p>` : ""}
      <article class="created-joyfund-card success-card">
        <img class="created-joyfund-cover" src="${escapeHTML(campaign.coverData)}" alt="" />
        <div class="created-joyfund-copy">
          <p class="campaign-status status-active">${escapeHTML(experienceText("campaignStatusActive"))}</p>
          <h2>${escapeHTML(campaign.title)}</h2>
          <p>${escapeHTML(campaign.message)}</p>
          <dl><div><dt>${escapeHTML(experienceText("createGoal"))}</dt><dd>${escapeHTML(formatXaf(campaign.goal, getLanguage()))} XAF</dd></div><div><dt>${escapeHTML(experienceText("createEndDate"))}</dt><dd>${escapeHTML(formatDate(campaign.endDate, getLanguage()) || experienceText("campaignNotAvailable"))}</dd></div></dl>
        </div>
      </article>
      <div class="public-url-group"><label for="public-joyfund-url">${escapeHTML(experienceText("publicUrl"))}</label><input id="public-joyfund-url" type="url" readonly value="${escapeHTML(state.url)}" /></div>
      <div class="creation-success-actions">
        <button class="button button-secondary" id="copy-public-link" type="button">${escapeHTML(experienceText("copyLink"))}</button>
        <button class="button button-secondary" id="share-public-link" type="button">${escapeHTML(experienceText("shareJoyfund"))}</button>
        <a class="button button-primary" href="${escapeHTML(state.url)}">${escapeHTML(experienceText("viewPublicPage"))}</a>
        <button class="button button-tertiary" id="create-another" type="button">${escapeHTML(experienceText("createAnother"))}</button>
      </div>
      <p class="prototype-note">${escapeHTML(experienceText("prototypeNote"))}</p>
    </section>`;
    root.querySelector("#copy-public-link").addEventListener("click", async () => {
      try {
        await copyText(state.url);
        announce(experienceText("linkCopied"), "success");
      } catch {
        announce(experienceText("linkCopyError"), "error");
      }
    });
    root.querySelector("#share-public-link").addEventListener("click", async () => {
      if (!navigator.share) {
        try {
          await copyText(state.url);
          announce(experienceText("linkCopied"), "success");
        } catch {
          announce(experienceText("linkCopyError"), "error");
        }
        return;
      }
      try {
        await navigator.share({ title: state.campaign.title, text: state.campaign.message, url: state.url });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        announce(experienceText("linkCopyError"), "error");
      }
    });
    root.querySelector("#create-another").addEventListener("click", () => {
      Object.assign(state, {
        title: "",
        occasion: "",
        message: "",
        coverData: "",
        goal: "",
        endDate: "",
        errors: {},
        feedback: null,
        pending: false,
        campaign: null,
        url: "",
      });
      render();
    });
  }

  function announce(message, type) {
    let status = root.querySelector("#creation-action-feedback");
    if (!status) {
      status = document.createElement("p");
      status.id = "creation-action-feedback";
      status.className = "form-feedback";
      status.setAttribute("role", "status");
      root.querySelector(".creation-success-actions").after(status);
    }
    status.dataset.state = type;
    status.textContent = message;
  }

  onLanguageChange(render);
  render();
}
