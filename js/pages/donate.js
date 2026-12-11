import {
  getLanguage,
  getTranslations,
  onLanguageChange,
} from "../core/i18n.js";
import { campaignData } from "../core/campaigns.js";
import {
  loadPaymentOutcomes,
  selectWeightedOutcome,
} from "../core/payment-outcomes.js";

const paymentInputIds = [
  "payment-phone",
  "payment-cardholder",
  "payment-card-number",
  "payment-expiry",
  "payment-cvv",
];

export function initDonate() {
  const workflow = document.querySelector("#donation-workflow");
  if (!workflow) return;

  const params = new URLSearchParams(window.location.search);
  const campaignId = params.get("campaign");
  const source = params.get("source");
  const shareDrink = campaignId === "share-a-drink" && source === "share-a-drink";
  const campaign = campaignData.find((item) => item.id === campaignId) || null;
  const validCampaign = shareDrink || (campaign && campaign.status === "active");
  const unavailable = document.querySelector("#donation-unavailable");
  if (!validCampaign && campaignId) {
    workflow.hidden = true;
    unavailable.hidden = false;
    return;
  }

  const returnTarget = getSafeReturnTarget(params.get("return"), shareDrink);
  const contextImage = document.querySelector("#donation-context-image");
  const amountInput = document.querySelector("#donation-amount");
  const stepPanels = Array.from(document.querySelectorAll("[data-donation-step]"));
  const progressItems = Array.from(document.querySelectorAll("[data-progress-step]"));
  const progressTrack = document.querySelector(".donation-progress-track");
  const progressFill = document.querySelector("#donation-progress-fill");
  const primaryAction = document.querySelector("#donation-submit");
  const processing = document.querySelector("#donation-processing");
  const resubmitNote = document.querySelector("#donation-resubmit-note");
  const workflowError = document.querySelector("#donation-workflow-error");
  const toast = document.querySelector("#donation-toast");
  const paymentFieldsPhone = document.querySelector("#payment-fields-phone");
  const paymentFieldsCard = document.querySelector("#payment-fields-card");
  const phoneInput = document.querySelector("#payment-phone");
  const cardholderInput = document.querySelector("#payment-cardholder");
  const cardNumberInput = document.querySelector("#payment-card-number");
  const expiryInput = document.querySelector("#payment-expiry");
  const cvvInput = document.querySelector("#payment-cvv");
  const displayNameInput = document.querySelector("#donation-display-name");
  const displayNameField = document.querySelector("#donation-display-name-field");
  const outcomePanel = document.querySelector("#donation-outcome");
  const reviewLink = document.querySelector("#donation-review-payment");
  let currentStep = 1;
  let outcomes = [];
  let submitting = false;
  let configurationLoading = true;
  let outcome = null;
  let configurationFailed = false;

  if (shareDrink) {
    contextImage.src =
      "../joyfund-prototype-assets/images/community-support/neighbors-solidarity.jpg";
    amountInput.min = "500";
    document.querySelector('input[name="frequency"][value="weekly"]').disabled = true;
    document.querySelector("#donation-weekly-option").hidden = true;
    amountInput.value = params.get("amount") || "500";
  } else if (campaign) {
    contextImage.src = `../joyfund-prototype-assets/images/${campaign.image}`;
  } else {
    contextImage.src =
      "../joyfund-prototype-assets/images/healthcare/hospital-team.jpg";
    amountInput.value = params.get("amount") || "";
  }
  contextImage.alt = "";
  document.querySelector("#donation-back-link").href = returnTarget;

  function getSafeReturnTarget(value, isDrink) {
    const fallback = isDrink ? "../campaigns/share-a-drink/index.html" : "../campaigns/index.html";
    if (!value) return fallback;
    try {
      const target = new URL(value, window.location.href);
      if (target.origin === window.location.origin) {
        return `${target.pathname}${target.search}${target.hash}`;
      }
    } catch {
      return fallback;
    }
    return fallback;
  }

  function formatAmount(value) {
    return `${new Intl.NumberFormat(getLanguage() === "fr" ? "fr-CM" : "en-CM", {
      maximumFractionDigits: 0,
    }).format(value)} XAF`;
  }

  function getCampaignName() {
    const c = getTranslations();
    if (shareDrink) return c.donationContextDrink;
    if (campaign) return c[campaign.title];
    return c.donationContextGeneral;
  }

  function showError(element, input, message) {
    element.textContent = message;
    element.hidden = false;
    if (input) input.setAttribute("aria-invalid", "true");
  }

  function clearError(element, input) {
    element.textContent = "";
    element.hidden = true;
    if (input) input.removeAttribute("aria-invalid");
  }

  function clearPaymentErrors() {
    [
      ["payment-phone-error", phoneInput],
      ["payment-cardholder-error", cardholderInput],
      ["payment-card-number-error", cardNumberInput],
      ["payment-expiry-error", expiryInput],
      ["payment-cvv-error", cvvInput],
    ].forEach(([errorId, input]) => {
      clearError(document.getElementById(errorId), input);
    });
    document.querySelector("#payment-method-error").hidden = true;
    document.querySelector('input[name="payment-method"]').removeAttribute("aria-invalid");
  }

  function clearSensitiveInputs() {
    paymentInputIds.forEach((id) => {
      const input = document.getElementById(id);
      if (input) input.value = "";
    });
  }

  function renderContext() {
    const c = getTranslations();
    document.querySelector("#donation-context-title").textContent =
      getCampaignName();
    document.querySelector("#donation-context-detail").textContent =
      shareDrink
        ? c.donationDrinkFrequencyNote
        : campaign
          ? c.donationCampaignExample
          : "";
  }

  function renderProgress() {
    const c = getTranslations();
    progressItems.forEach((item) => {
      const step = Number(item.dataset.progressStep);
      const button = item.querySelector("button");
      item.classList.toggle("is-complete", step < currentStep);
      item.classList.toggle("is-current", step === currentStep);
      item.classList.toggle("is-upcoming", step > currentStep);
      item.removeAttribute("aria-current");
      button.disabled = step > currentStep;
      button.removeAttribute("aria-current");
      button.querySelector("span").textContent =
        step < currentStep ? "✓" : String(step);
      if (step === currentStep) {
        item.setAttribute("aria-current", "step");
        button.setAttribute("aria-current", "step");
        button.setAttribute(
          "aria-label",
          `${c.donationStepCurrent}: ${c[`donationStep${step}`]}`,
        );
      } else {
        const label = c.donationStepGo
            .replace("{step}", String(step))
            .replace("{label}", c[`donationStep${step}`]);
        button.setAttribute(
          "aria-label",
          step < currentStep
            ? `${label} · ${c.donationStepCompleted}`
            : label,
        );
      }
    });
    progressFill.style.width = `${((currentStep - 1) / 3) * 100}%`;
    progressTrack.setAttribute("aria-valuenow", String(currentStep));
    document.querySelector("#donation-step-counter").textContent =
      c.donationStepProgress.replace("{current}", String(currentStep)).replace(
        "{total}",
        "4",
      );
  }

  function renderSummary() {
    const c = getTranslations();
    const amount = Number(amountInput.value);
    const frequency = document.querySelector(
      'input[name="frequency"]:checked',
    ).value;
    const visibility = document.querySelector(
      'input[name="visibility"]:checked',
    ).value;
    document.querySelector("#summary-campaign").textContent = getCampaignName();
    document.querySelector("#summary-amount").textContent = formatAmount(
      Number.isFinite(amount) ? amount : 0,
    );
    document.querySelector("#summary-frequency").textContent =
      frequency === "weekly" ? c.donationWeekly : c.donationOneTime;
    document.querySelector("#summary-visibility").textContent =
      visibility === "anonymous" ? c.donationSummaryAnonymous : c.donationNamed;
    document.querySelector("#confirmation-campaign").textContent =
      getCampaignName();
    document.querySelector("#confirmation-amount").textContent = formatAmount(
      Number.isFinite(amount) ? amount : 0,
    );
    document.querySelector("#confirmation-visibility").textContent =
      visibility === "anonymous" ? c.donationSummaryAnonymous : c.donationNamed;
  }

  function renderOutcome() {
    if (!outcome) return;
    const c = getTranslations();
    document.querySelector("#donation-result-title").textContent =
      c[outcome.titleKey];
    document.querySelector("#donation-result-message").textContent =
      c[outcome.messageKey];
    document.querySelector("#donation-outcome-icon").textContent =
      outcome.status === "success"
        ? "✓"
        : outcome.status === "pending"
          ? "…"
          : outcome.status === "unknown"
            ? "?"
            : "!";
    outcomePanel.dataset.status = outcome.status;
    reviewLink.hidden = outcome.nextAction !== "review-payment";
    document.querySelector("#donation-reference").textContent =
      outcome.reference;
    const toastKey =
      outcome.status === "success"
        ? "donationToastSuccess"
        : outcome.status === "pending"
          ? "donationToastPending"
          : outcome.status === "unknown"
            ? "donationToastUnknown"
            : "donationToastFailure";
    toast.textContent = c[toastKey];
    toast.hidden = false;
    renderSummary();
  }

  function showStep(step, moveFocus = true) {
    currentStep = step;
    stepPanels.forEach((panel) => {
      panel.hidden = Number(panel.dataset.donationStep) !== step;
    });
    primaryAction.disabled =
      step === 4 ||
      submitting ||
      configurationFailed ||
      (step === 3 &&
        (configurationLoading ||
          Boolean(outcome && outcome.nextAction !== "review-payment")));
    resubmitNote.hidden =
      step !== 3 ||
      !outcome ||
      outcome.nextAction === "review-payment";
    renderProgress();
    if (step === 3) renderSummary();
    if (step === 4) renderOutcome();
    if (moveFocus) {
      const heading = document.querySelector(
        `[data-donation-step="${step}"] h2`,
      );
      if (heading) heading.focus();
    }
  }

  function validateContribution() {
    const c = getTranslations();
    const amount = Number(amountInput.value);
    const minimum = shareDrink ? 500 : 1;
    const valid =
      amountInput.value.trim() !== "" &&
      Number.isSafeInteger(amount) &&
      amount >= minimum;
    const error = document.querySelector("#donation-amount-error");
    if (!valid) {
      showError(
        error,
        amountInput,
        shareDrink && (!Number.isSafeInteger(amount) || amount < minimum)
          ? c.donationDrinkMinimumError
          : c.donationAmountError,
      );
      amountInput.focus();
      return false;
    }
    clearError(error, amountInput);
    return true;
  }

  function validateDonorInformation() {
    const named =
      document.querySelector('input[name="visibility"]:checked').value === "named";
    if (!named) return true;
    const c = getTranslations();
    const error = document.querySelector("#donation-display-name-error");
    if (!displayNameInput.value.trim()) {
      showError(error, displayNameInput, c.donationDisplayNameError);
      displayNameInput.focus();
      return false;
    }
    clearError(error, displayNameInput);
    return true;
  }

  function validatePhone() {
    const c = getTranslations();
    const valid = /^\+?[0-9\s()-]{8,18}$/.test(phoneInput.value.trim());
    const error = document.querySelector("#payment-phone-error");
    if (!valid) {
      showError(error, phoneInput, c.donationPhoneError);
      phoneInput.focus();
      return false;
    }
    clearError(error, phoneInput);
    return true;
  }

  function passesLuhn(value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0;
    let doubleDigit = false;
    for (let index = digits.length - 1; index >= 0; index -= 1) {
      let digit = Number(digits[index]);
      if (doubleDigit) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      doubleDigit = !doubleDigit;
    }
    return sum % 10 === 0;
  }

  function validateCard() {
    const c = getTranslations();
    let firstInvalid = null;
    const cardholderError = document.querySelector("#payment-cardholder-error");
    if (cardholderInput.value.trim().length < 2) {
      showError(cardholderError, cardholderInput, c.donationCardError);
      firstInvalid = cardholderInput;
    } else {
      clearError(cardholderError, cardholderInput);
    }

    const cardNumberError = document.querySelector("#payment-card-number-error");
    if (!passesLuhn(cardNumberInput.value)) {
      showError(cardNumberError, cardNumberInput, c.donationCardError);
      firstInvalid = firstInvalid || cardNumberInput;
    } else {
      clearError(cardNumberError, cardNumberInput);
    }

    const expiryError = document.querySelector("#payment-expiry-error");
    const match = /^(\d{2})\/(\d{2})$/.exec(expiryInput.value.trim());
    const month = match ? Number(match[1]) : 0;
    const year = match ? 2000 + Number(match[2]) : 0;
    const now = new Date();
    const expired =
      !match ||
      month < 1 ||
      month > 12 ||
      year < now.getFullYear() ||
      (year === now.getFullYear() && month < now.getMonth() + 1);
    if (expired) {
      showError(expiryError, expiryInput, c.donationExpiryError);
      firstInvalid = firstInvalid || expiryInput;
    } else {
      clearError(expiryError, expiryInput);
    }

    const cvvError = document.querySelector("#payment-cvv-error");
    if (!/^\d{3,4}$/.test(cvvInput.value)) {
      showError(cvvError, cvvInput, c.donationCvvError);
      firstInvalid = firstInvalid || cvvInput;
    } else {
      clearError(cvvError, cvvInput);
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function validatePayment() {
    const selected = document.querySelector(
      'input[name="payment-method"]:checked',
    );
    if (!selected) {
      const firstMethod = document.querySelector('input[name="payment-method"]');
      showError(
        document.querySelector("#payment-method-error"),
        firstMethod,
        getTranslations().donationPaymentSelectError,
      );
      firstMethod.focus();
      return false;
    }
    document.querySelector("#payment-method-error").hidden = true;
    return selected.value === "card" ? validateCard() : validatePhone();
  }

  async function submitPayment() {
    if (submitting || !outcomes.length || configurationFailed) return;
    if (!validatePayment()) return;

    submitting = true;
    primaryAction.disabled = true;
    processing.hidden = false;
    workflowError.hidden = true;
    toast.hidden = true;
    clearSensitiveInputs();

    await new Promise((resolve) => window.setTimeout(resolve, 900));
    const requestedOutcome = new URLSearchParams(window.location.search).get(
      "devOutcome",
    );
    const deterministicOutcome = requestedOutcome
      ? outcomes.find((item) => item.id === requestedOutcome)
      : null;
    const selectedOutcome =
      deterministicOutcome || selectWeightedOutcome(outcomes);
    outcome = {
      ...selectedOutcome,
      reference: `JF-DEMO-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 7)
        .toUpperCase()}`,
    };
    submitting = false;
    processing.hidden = true;
    showStep(4);
  }

  primaryAction.addEventListener("click", async () => {
    if (currentStep === 1) {
      if (validateContribution()) showStep(2);
      return;
    }
    if (currentStep === 2) {
      if (validateDonorInformation()) showStep(3);
      return;
    }
    if (currentStep === 3) await submitPayment();
  });

  [
    "#donation-contribution-form",
    "#donation-details-form",
    "#donation-payment-form",
  ].forEach((selector) => {
    document.querySelector(selector).addEventListener("submit", (event) => {
      event.preventDefault();
      primaryAction.click();
    });
  });

  progressItems.forEach((item) => {
    item.querySelector("button").addEventListener("click", () => {
      const step = Number(item.dataset.progressStep);
      if (step < currentStep && !submitting) showStep(step);
    });
  });

  document.querySelectorAll("[data-amount]").forEach((button) => {
    button.addEventListener("click", () => {
      amountInput.value = button.dataset.amount;
      clearError(document.querySelector("#donation-amount-error"), amountInput);
      amountInput.focus();
    });
  });

  document.querySelectorAll('input[name="frequency"]').forEach((input) => {
    input.addEventListener("change", () => {
      const c = getTranslations();
      document.querySelector("#donation-frequency-note").textContent =
        shareDrink
          ? c.donationDrinkFrequencyNote
          : input.value === "weekly"
            ? c.donationWeeklyNote
            : "";
      renderSummary();
    });
  });

  document.querySelectorAll('input[name="visibility"]').forEach((input) => {
    input.addEventListener("change", () => {
      const named = input.value === "named" && input.checked;
      displayNameField.hidden = !named;
      displayNameInput.required = named;
      if (!named) {
        displayNameInput.value = "";
        clearError(
          document.querySelector("#donation-display-name-error"),
          displayNameInput,
        );
      }
    });
  });

  document.querySelectorAll('input[name="payment-method"]').forEach((input) => {
    input.addEventListener("change", () => {
      const isCard = input.value === "card" && input.checked;
      paymentFieldsPhone.hidden = isCard || !input.checked;
      paymentFieldsCard.hidden = !isCard;
      phoneInput.required = !isCard && input.checked;
      [cardholderInput, cardNumberInput, expiryInput, cvvInput].forEach(
        (field) => {
          field.required = isCard;
        },
      );
      clearPaymentErrors();
      document.querySelector('input[name="payment-method"]').removeAttribute("aria-invalid");
      if (!isCard) {
        [cardholderInput, cardNumberInput, expiryInput, cvvInput].forEach(
          (field) => {
            field.value = "";
          },
        );
      } else {
        phoneInput.value = "";
      }
    });
  });

  phoneInput.addEventListener("input", () =>
    clearError(document.querySelector("#payment-phone-error"), phoneInput),
  );
  cardholderInput.addEventListener("input", () =>
    clearError(
      document.querySelector("#payment-cardholder-error"),
      cardholderInput,
    ),
  );
  cardNumberInput.addEventListener("input", () => {
    const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 19);
    cardNumberInput.value = digits.replace(/(.{4})/g, "$1 ").trim();
    clearError(
      document.querySelector("#payment-card-number-error"),
      cardNumberInput,
    );
  });
  expiryInput.addEventListener("input", () => {
    const digits = expiryInput.value.replace(/\D/g, "").slice(0, 4);
    expiryInput.value =
      digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    clearError(document.querySelector("#payment-expiry-error"), expiryInput);
  });
  cvvInput.addEventListener("input", () =>
    clearError(document.querySelector("#payment-cvv-error"), cvvInput),
  );
  displayNameInput.addEventListener("input", () =>
    clearError(
      document.querySelector("#donation-display-name-error"),
      displayNameInput,
    ),
  );
  amountInput.addEventListener("input", () => {
    clearError(document.querySelector("#donation-amount-error"), amountInput);
    renderSummary();
  });

  reviewLink.addEventListener("click", (event) => {
    event.preventDefault();
    showStep(3);
  });
  window.addEventListener("pagehide", clearSensitiveInputs);

  function refresh() {
    const c = getTranslations();
    renderContext();
    document.querySelector("#donation-frequency-note").textContent = shareDrink
      ? c.donationDrinkFrequencyNote
      : document.querySelector('input[name="frequency"]:checked').value ===
          "weekly"
        ? c.donationWeeklyNote
        : "";
    renderProgress();
    renderSummary();
    if (amountInput.getAttribute("aria-invalid") === "true") {
      document.querySelector("#donation-amount-error").textContent =
        shareDrink ? c.donationDrinkMinimumError : c.donationAmountError;
    }
    if (displayNameInput.getAttribute("aria-invalid") === "true") {
      document.querySelector("#donation-display-name-error").textContent =
        c.donationDisplayNameError;
    }
    [
      ["payment-phone", "donationPhoneError"],
      ["payment-cardholder", "donationCardError"],
      ["payment-card-number", "donationCardError"],
      ["payment-expiry", "donationExpiryError"],
      ["payment-cvv", "donationCvvError"],
    ].forEach(([inputId, key]) => {
      const input = document.getElementById(inputId);
      if (input.getAttribute("aria-invalid") === "true") {
        document.querySelector(`#${inputId}-error`).textContent = c[key];
      }
    });
    if (
      document.querySelector("#payment-method-error").hidden === false
    ) {
      document.querySelector("#payment-method-error").textContent =
        c.donationPaymentSelectError;
    }
    if (outcome) renderOutcome();
  }

  onLanguageChange(refresh);
  refresh();

  loadPaymentOutcomes()
    .then((loadedOutcomes) => {
      outcomes = loadedOutcomes;
      configurationLoading = false;
      if (currentStep === 3) primaryAction.disabled = false;
    })
    .catch(() => {
      configurationLoading = false;
      configurationFailed = true;
      primaryAction.disabled = true;
      workflowError.textContent = getTranslations().donationConfigurationError;
      workflowError.hidden = false;
    });
}
