import { getLanguage, onLanguageChange } from "../core/i18n.js";
import { refreshReveal } from "../core/reveal.js";
import {
  createPrototypeSession,
  findPrototypeProfile,
  registerPrototypeProfile,
  safeInternalPath,
} from "../core/prototype-auth.js";
import { escapeHTML, showFeedback } from "../core/experience-utils.js";
import { experienceText } from "../i18n/experience-translations.js";

const RECOVERY_KEY = "joyfundPrototypeRecoveryRequested";
const FLASH_KEY = "joyfundAuthFlash";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function localizeShell() {
  document.querySelectorAll("[data-exp-key]").forEach((element) => {
    element.textContent = experienceText(element.dataset.expKey);
  });
}

function errorMarkup(name, errors) {
  const message = errors[name];
  return `<p class="field-error" id="${name}-error" aria-live="polite">${message ? escapeHTML(experienceText(message)) : ""}</p>`;
}

function field(name, labelKey, value, errors, type = "text", autocomplete = "") {
  const invalid = errors[name] ? ' aria-invalid="true"' : "";
  const describedBy = ` aria-describedby="${name}-error"`;
  const valueAttribute = escapeHTML(value);
  const autocompleteAttribute = autocomplete
    ? ` autocomplete="${autocomplete}"`
    : "";
  const input = `<input id="${name}" name="${name}" type="${type}" value="${valueAttribute}"${autocompleteAttribute} required${invalid}${describedBy} />`;
  const passwordToggle =
    type === "password"
      ? `<button class="password-toggle" type="button" data-password-toggle="${name}" aria-label="${escapeHTML(experienceText("showPassword"))}">${escapeHTML(experienceText("showPassword"))}</button>`
      : "";
  return `<div class="form-field"><label for="${name}">${escapeHTML(experienceText(labelKey))}</label><div class="input-with-action">${input}${passwordToggle}</div>${errorMarkup(name, errors)}</div>`;
}

function authPanel() {
  return `<aside class="auth-story-panel">
    <img src="../../joyfund-prototype-assets/images/community-support/neighbors-solidarity.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
    <div class="auth-story-overlay"></div>
    <div class="auth-story-copy">
      <p class="section-kicker">${escapeHTML(experienceText("prototypeLabel"))}</p>
      <h2>${escapeHTML(experienceText("authPanelTitle"))}</h2>
      <p>${escapeHTML(experienceText("authPanelText"))}</p>
    </div>
  </aside>`;
}

function buildAuthLink(page, target) {
  const url = new URL(`../${page}/index.html`, window.location.href);
  if (target) url.searchParams.set("next", target);
  return `${url.pathname}${url.search}`;
}

export function initAuth() {
  const root = document.querySelector("#auth-root");
  if (!root) return;

  const page = document.body.dataset.authPage;
  const params = new URLSearchParams(window.location.search);
  const target = safeInternalPath(params.get("next"), "");
  const state = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
    errors: {},
    feedback: null,
    recoveryConfirmed: false,
    resetComplete: false,
    pending: false,
  };
  let renderedOnce = false;

  if (params.get("expired") === "1") {
    state.feedback = { key: "sessionExpired", type: "error" };
  } else if (params.get("denied") === "1") {
    state.feedback = { key: "accessDenied", type: "error" };
  } else if (sessionStorage.getItem(FLASH_KEY) === "signup") {
    state.feedback = { key: "signupSuccess", type: "success" };
    sessionStorage.removeItem(FLASH_KEY);
  }
  if (page === "forgot-password" && sessionStorage.getItem(RECOVERY_KEY) === "1") {
    state.recoveryConfirmed = true;
  }
  if (page === "reset-password" && sessionStorage.getItem(RECOVERY_KEY) !== "1") {
    state.feedback = { key: "recoveryStartFirst", type: "info" };
  }

  function render() {
    localizeShell();
    const t = (key) => experienceText(key);
    document.title = `${t(
      page === "login"
        ? "loginTitle"
        : page === "signup"
          ? "signupTitle"
          : page === "forgot-password"
            ? "forgotTitle"
            : "resetTitle",
    )} · JoyFund`;

    let formContent = "";
    if (page === "login") {
      formContent = `<p class="section-kicker">${escapeHTML(t("prototypeLabel"))}</p>
        <h1>${escapeHTML(t("loginTitle"))}</h1>
        <p class="auth-intro">${escapeHTML(t("loginIntro"))}</p>
        ${state.feedback ? `<p class="form-feedback" data-state="${escapeHTML(state.feedback.type)}" role="status">${escapeHTML(t(state.feedback.key))}</p>` : ""}
        <form id="auth-form" novalidate>
          ${field("email", "email", state.email, state.errors, "email", "email")}
          ${field("password", "password", state.password, state.errors, "password", "current-password")}
          <div class="auth-inline-row">
            <label class="checkbox-label"><input type="checkbox" name="rememberMe" ${state.remember ? "checked" : ""} /><span>${escapeHTML(t("rememberMe"))}</span></label>
            <a href="${escapeHTML(buildAuthLink("forgot-password", target))}">${escapeHTML(t("forgotPassword"))}</a>
          </div>
          <button class="button button-primary auth-submit" type="submit" ${state.pending ? "disabled" : ""}>${escapeHTML(state.pending ? t("working") : t("loginAction"))}</button>
        </form>
        <button class="button button-secondary auth-google" id="google-preview" type="button">${escapeHTML(t("googleLogin"))}</button>
        <div class="auth-switch"><span>${escapeHTML(t("loginNoAccount"))}</span> <a href="${escapeHTML(buildAuthLink("signup", target))}">${escapeHTML(t("loginCreate"))}</a></div>
        <p class="prototype-note">${escapeHTML(t("loginPrototypeNote"))}</p>
        <section class="admin-preview-entry" aria-labelledby="admin-preview-heading">
          <h2 id="admin-preview-heading">${escapeHTML(t("adminPreviewTitle"))}</h2>
          <p>${escapeHTML(t("adminPreviewNote"))}</p>
          <button class="button button-outline" id="admin-preview" type="button">${escapeHTML(t("adminPreview"))}</button>
        </section>`;
    } else if (page === "signup") {
      const language = getLanguage();
      const termsUrl =
        language === "fr"
          ? "https://joy-fund.com/fr/terms"
          : "https://joy-fund.com/en/terms";
      const privacyUrl =
        language === "fr"
          ? "https://joy-fund.com/fr/privacy"
          : "https://joy-fund.com/en/privacy";
      formContent = `<p class="section-kicker">${escapeHTML(t("prototypeLabel"))}</p>
        <h1>${escapeHTML(t("signupTitle"))}</h1>
        <p class="auth-intro">${escapeHTML(t("signupIntro"))}</p>
        ${state.feedback ? `<p class="form-feedback" data-state="${escapeHTML(state.feedback.type)}" role="status">${escapeHTML(t(state.feedback.key))}</p>` : ""}
        <form id="auth-form" novalidate>
          <div class="form-grid-two">
            ${field("firstName", "firstName", state.firstName, state.errors, "text", "given-name")}
            ${field("lastName", "lastName", state.lastName, state.errors, "text", "family-name")}
          </div>
          ${field("email", "email", state.email, state.errors, "email", "email")}
          ${field("password", "password", state.password, state.errors, "password", "new-password")}
          ${field("confirmPassword", "confirmPassword", state.confirmPassword, state.errors, "password", "new-password")}
          <div class="form-field">
            <label class="checkbox-label"><input id="termsAccepted" name="termsAccepted" type="checkbox" ${state.termsAccepted ? "checked" : ""} aria-describedby="termsAccepted-error" ${state.errors.termsAccepted ? 'aria-invalid="true"' : ""} /><span>${escapeHTML(t("signupTerms"))} <a href="${termsUrl}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("terms"))}</a> · <a href="${privacyUrl}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("privacy"))}</a></span></label>
            ${errorMarkup("termsAccepted", state.errors)}
          </div>
          <button class="button button-primary auth-submit" type="submit" ${state.pending ? "disabled" : ""}>${escapeHTML(state.pending ? t("working") : t("signupAction"))}</button>
        </form>
        <button class="button button-secondary auth-google" id="google-preview" type="button">${escapeHTML(t("googleLogin"))}</button>
        <div class="auth-switch"><span>${escapeHTML(t("signupHasAccount"))}</span> <a href="${escapeHTML(buildAuthLink("login", target))}">${escapeHTML(t("login"))}</a></div>
        <p class="prototype-note">${escapeHTML(t("prototypeAuthNote"))}</p>`;
    } else if (page === "forgot-password") {
      formContent = `<p class="section-kicker">${escapeHTML(t("prototypeLabel"))}</p>
        <h1>${escapeHTML(t("forgotTitle"))}</h1>
        <p class="auth-intro">${escapeHTML(t("forgotIntro"))}</p>
        ${state.feedback ? `<p class="form-feedback" data-state="${escapeHTML(state.feedback.type)}" role="status">${escapeHTML(t(state.feedback.key))}</p>` : ""}
        ${
          state.recoveryConfirmed
            ? `<div class="recovery-next"><p class="form-feedback" data-state="success" role="status">${escapeHTML(t("recoveryConfirmation"))}</p><a class="button button-primary" href="${escapeHTML(buildAuthLink("reset-password", target))}">${escapeHTML(t("resetDemoLink"))}</a></div>`
            : `<form id="auth-form" novalidate>${field("email", "email", state.email, state.errors, "email", "email")}<button class="button button-primary auth-submit" type="submit" ${state.pending ? "disabled" : ""}>${escapeHTML(state.pending ? t("working") : t("resetRequest"))}</button></form>`
        }
        <div class="auth-switch"><a href="${escapeHTML(buildAuthLink("login", target))}">${escapeHTML(t("resetBackLogin"))}</a></div>
        <p class="prototype-note">${escapeHTML(t("prototypeAuthNote"))}</p>`;
    } else if (page === "reset-password") {
      formContent = `<p class="section-kicker">${escapeHTML(t("prototypeLabel"))}</p>
        <h1>${escapeHTML(t("resetTitle"))}</h1>
        ${state.feedback ? `<p class="form-feedback" data-state="${escapeHTML(state.feedback.type)}" role="status">${escapeHTML(t(state.feedback.key))}</p>` : ""}
        ${
          sessionStorage.getItem(RECOVERY_KEY) !== "1"
            ? `<a class="button button-secondary" href="${escapeHTML(buildAuthLink("forgot-password", target))}">${escapeHTML(t("forgotTitle"))}</a>`
            : state.resetComplete
              ? `<p class="form-feedback" data-state="success" role="status">${escapeHTML(t("resetSuccess"))}</p><a class="button button-primary" href="${escapeHTML(buildAuthLink("login", target))}">${escapeHTML(t("resetBackLogin"))}</a>`
              : `<form id="auth-form" novalidate>${field("password", "newPassword", state.password, state.errors, "password", "new-password")}${field("confirmPassword", "confirmPassword", state.confirmPassword, state.errors, "password", "new-password")}<button class="button button-primary auth-submit" type="submit" ${state.pending ? "disabled" : ""}>${escapeHTML(state.pending ? t("working") : t("resetAction"))}</button></form>`
        }
        <div class="auth-switch"><a href="${escapeHTML(buildAuthLink("login", target))}">${escapeHTML(t("resetBackLogin"))}</a></div>
        <p class="prototype-note">${escapeHTML(t("prototypeAuthNote"))}</p>`;
    } else {
      throw new Error(`Unknown authentication page: ${page}`);
    }

    root.innerHTML = `<div class="auth-layout">
      <section class="auth-form-panel reveal from-left" aria-label="${escapeHTML(t("login"))}">
        <div class="auth-form-content">${formContent}</div>
      </section>
      ${authPanel()}
    </div>`;
    if (renderedOnce) {
      root.querySelectorAll(".auth-form-panel, .auth-story-panel").forEach((panel) => {
        panel.classList.add("reveal", "visible");
      });
    }
    refreshReveal(root);
    renderedOnce = true;
    bindInteractions();
  }

  function setFieldError(name, key) {
    state.errors[name] = key;
  }

  function validateFields(names) {
    state.errors = {};
    for (const name of names) {
      if (!String(state[name] || "").trim()) setFieldError(name, "requiredField");
    }
    if (state.email && !EMAIL_PATTERN.test(state.email.trim())) {
      setFieldError("email", "invalidEmail");
    }
    if (
      names.includes("confirmPassword") &&
      state.password &&
      state.confirmPassword &&
      state.password !== state.confirmPassword
    ) {
      setFieldError("confirmPassword", "passwordMismatch");
    }
    return Object.keys(state.errors).length === 0;
  }

  function bindInputState(form) {
    form.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", () => {
        if (input.type === "checkbox") {
          state.termsAccepted = input.checked;
          state.remember = input.checked;
        } else {
          state[input.name] = input.value;
        }
        delete state.errors[input.name];
        if (input.name === "password") delete state.errors.confirmPassword;
        input.removeAttribute("aria-invalid");
        const error = form.querySelector(`#${input.name}-error`);
        if (error) error.textContent = "";
      });
    });
    form.querySelectorAll("[data-password-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const input = form.querySelector(`#${button.dataset.passwordToggle}`);
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        button.textContent = show ? experienceText("hidePassword") : experienceText("showPassword");
        button.setAttribute("aria-label", button.textContent);
        input.focus();
      });
    });
  }

  function bindInteractions() {
    const form = root.querySelector("#auth-form");
    if (form) {
      bindInputState(form);
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (state.pending) return;
        if (page === "login") submitLogin(form);
        else if (page === "signup") submitSignup(form);
        else if (page === "forgot-password") submitRecovery(form);
        else submitReset(form);
      });
    }

    const googleButton = root.querySelector("#google-preview");
    if (googleButton) {
      googleButton.addEventListener("click", () => {
        state.feedback = { key: "googlePreviewMessage", type: "info" };
        render();
      });
    }

    const adminButton = root.querySelector("#admin-preview");
    if (adminButton) {
      adminButton.addEventListener("click", () => {
        try {
          const adminEmail = "admin@example.invalid";
          const adminProfile = findPrototypeProfile(adminEmail) || {
            email: adminEmail,
            firstName: "System",
            lastName: "Admin",
          };
          if (!findPrototypeProfile(adminEmail)) {
            registerPrototypeProfile(adminProfile);
          }
          createPrototypeSession(
            "SYSTEM_ADMIN",
            adminProfile,
          );
          const desired = target.includes("/admin/")
            ? target
            : "/admin/index.html?view=overview";
          window.location.assign(safeInternalPath(desired, "/admin/index.html?view=overview"));
        } catch {
          state.feedback = { key: "storageFailure", type: "error" };
          render();
        }
      });
    }
  }

  function submitLogin(form) {
    if (!validateFields(["email", "password"])) {
      render();
      focusFirstError();
      return;
    }
    state.pending = true;
    render();
    window.requestAnimationFrame(() => {
      try {
        const profile = findPrototypeProfile(state.email);
        if (!profile || !state.password) {
          state.pending = false;
          state.feedback = { key: "loginError", type: "error" };
          render();
          return;
        }
        if (target.includes("/admin/")) {
          state.pending = false;
          state.feedback = { key: "accessDenied", type: "error" };
          render();
          return;
        }
        createPrototypeSession("ORGANIZER", profile, Boolean(state.remember));
        const destination = target || "/my-joyfunds/index.html?view=overview";
        window.location.assign(safeInternalPath(destination, "/my-joyfunds/index.html?view=overview"));
      } catch {
        state.pending = false;
        state.feedback = { key: "invalidStoredData", type: "error" };
        render();
      }
    });
  }

  function submitSignup() {
    if (!validateFields(["firstName", "lastName", "email", "password", "confirmPassword"])) {
      render();
      focusFirstError();
      return;
    }
    if (!state.termsAccepted) {
      state.errors.termsAccepted = "termsRequired";
      render();
      focusFirstError();
      return;
    }
    state.pending = true;
    render();
    window.requestAnimationFrame(() => {
      try {
        const created = registerPrototypeProfile({
          firstName: state.firstName,
          lastName: state.lastName,
          email: state.email,
        });
        if (!created) {
          state.pending = false;
          state.feedback = { key: "accountExists", type: "error" };
          render();
          return;
        }
        sessionStorage.setItem(FLASH_KEY, "signup");
        window.location.assign(buildAuthLink("login", target));
      } catch {
        state.pending = false;
        state.feedback = { key: "storageFailure", type: "error" };
        render();
      }
    });
  }

  function submitRecovery() {
    if (!validateFields(["email"])) {
      render();
      focusFirstError();
      return;
    }
    state.pending = true;
    render();
    window.requestAnimationFrame(() => {
      try {
        sessionStorage.setItem(RECOVERY_KEY, "1");
        state.pending = false;
        state.recoveryConfirmed = true;
        state.feedback = null;
        render();
      } catch {
        state.pending = false;
        state.feedback = { key: "storageFailure", type: "error" };
        render();
      }
    });
  }

  function submitReset() {
    if (!validateFields(["password", "confirmPassword"])) {
      render();
      focusFirstError();
      return;
    }
    state.pending = true;
    render();
    window.requestAnimationFrame(() => {
      sessionStorage.removeItem(RECOVERY_KEY);
      state.pending = false;
      state.resetComplete = true;
      state.feedback = { key: "resetSuccess", type: "success" };
      render();
    });
  }

  function focusFirstError() {
    const firstError = Object.keys(state.errors)[0];
    if (firstError === "termsAccepted") {
      root.querySelector("#termsAccepted")?.focus();
    } else if (firstError) {
      root.querySelector(`#${firstError}`)?.focus();
    }
  }

  onLanguageChange(render);
  render();
}
