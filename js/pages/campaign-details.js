import { getLanguage, getTranslations, onLanguageChange } from "../core/i18n.js";
import { getCampaignBySlug } from "../core/campaigns.js";

export function initCampaignDetails() {
  const loading = document.querySelector("#campaign-detail-loading");
  const unavailable = document.querySelector("#campaign-unavailable");
  const detail = document.querySelector("#campaign-detail");
  if (!loading || !unavailable || !detail) return;

  const params = new URLSearchParams(window.location.search);
  const campaign = getCampaignBySlug(params.get("slug"));

  function formatAmount(amount, currency) {
    if (!Number.isFinite(amount)) return "";
    return `${new Intl.NumberFormat(
      getLanguage() === "fr" ? "fr-CM" : "en-CM",
      { maximumFractionDigits: 0 },
    ).format(amount)} ${currency || "XAF"}`;
  }

  function formatDate(value) {
    if (!value) return "";
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(getLanguage() === "fr" ? "fr-CM" : "en-CM", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  }

  function getListingState() {
    try {
      const saved = JSON.parse(
        sessionStorage.getItem("joyfundCampaignListingState") || "null",
      );
      if (saved?.url) return saved;
    } catch {
      sessionStorage.removeItem("joyfundCampaignListingState");
    }
    return null;
  }

  function render() {
    const c = getTranslations();
    loading.hidden = true;
    if (!campaign) {
      unavailable.hidden = false;
      detail.hidden = true;
      return;
    }

    unavailable.hidden = true;
    detail.hidden = false;
    document.title = `${c[campaign.title]} · JoyFund`;

    const statusLabel =
      c[`campaignStatus${campaign.status[0].toUpperCase()}${campaign.status.slice(1)}`] ||
      c.campaignStatusUnavailable;
    document.querySelector("#campaign-title").textContent = c[campaign.title];
    document.querySelector("#campaign-breadcrumb-current").textContent =
      c[campaign.title];
    document.querySelector("#campaign-category").textContent = c[campaign.category];
    document.querySelector("#campaign-status").textContent = statusLabel;
    document.querySelector("#campaign-intro").textContent = c[campaign.description];
    document.querySelector("#campaign-summary").textContent = c[campaign.summary];
    document.querySelector("#campaign-story").textContent = c[campaign.story];
    document.querySelector("#campaign-beneficiary").textContent =
      c[campaign.beneficiary];
    document.querySelector("#campaign-use").textContent = c[campaign.useOfFunds];

    const image = document.querySelector("#campaign-primary-image");
    image.src = `../../joyfund-prototype-assets/images/${campaign.image}`;
    image.alt = c[campaign.title];
    image.onerror = () => {
      image.hidden = true;
    };

    const validRaised =
      Number.isFinite(campaign.raised) && campaign.raised >= 0
        ? campaign.raised
        : null;
    const validGoal =
      Number.isFinite(campaign.goal) && campaign.goal > 0
        ? campaign.goal
        : null;
    const fundingValues = document.querySelector("#campaign-funding-values");
    fundingValues.replaceChildren();
    if (validRaised !== null) {
      const raised = document.createElement("p");
      const raisedValue = document.createElement("strong");
      raisedValue.textContent = formatAmount(validRaised, campaign.currency);
      raised.append(
        raisedValue,
        document.createTextNode(c.campaignRaisedLabel),
      );
      fundingValues.appendChild(raised);
    }
    if (validGoal !== null) {
      const goal = document.createElement("p");
      const goalValue = document.createElement("strong");
      goalValue.textContent = formatAmount(validGoal, campaign.currency);
      goal.append(goalValue, document.createTextNode(c.campaignGoalLabel));
      fundingValues.appendChild(goal);
    }

    const progress = document.querySelector("#campaign-progress");
    const progressFill = document.querySelector("#campaign-progress-fill");
    const progressText = document.querySelector("#campaign-progress-text");
    const remain = document.querySelector("#campaign-remain");
    progress.hidden = validRaised === null || validGoal === null;
    remain.textContent = "";
    if (validRaised !== null && validGoal !== null) {
      const percentage = Math.round((validRaised / validGoal) * 100);
      const visualPercentage = Math.min(100, percentage);
      progress.setAttribute("aria-valuenow", String(visualPercentage));
      progress.setAttribute(
        "aria-valuetext",
        c.campaignProgressAccessible
          .replace("{amount}", formatAmount(validRaised, campaign.currency))
          .replace("{target}", formatAmount(validGoal, campaign.currency))
          .replace("{progress}", String(percentage)),
      );
      progressFill.style.width = `${visualPercentage}%`;
      progressText.textContent = c.campaignProgressPercent.replace(
        "{progress}",
        String(percentage),
      );
      if (validGoal > validRaised) {
        remain.textContent = c.campaignRemaining.replace(
          "{amount}",
          formatAmount(validGoal - validRaised, campaign.currency),
        );
      } else if (validRaised > validGoal) {
        remain.textContent = c.campaignTargetExceeded;
      } else {
        remain.textContent = c.campaignTargetReached;
      }
    } else {
      progressText.textContent = c.campaignFinancialUnavailable;
    }

    const donate = document.querySelector("#campaign-donate");
    const donationNote = document.querySelector("#campaign-donation-note");
    if (campaign.status === "active") {
      donate.hidden = false;
      donationNote.hidden = true;
      donate.href = `../../donate/index.html?campaign=${encodeURIComponent(campaign.id)}&source=campaign-details&return=${encodeURIComponent(window.location.pathname + window.location.search)}`;
    } else {
      donate.hidden = true;
      donationNote.hidden = false;
      donationNote.textContent =
        c[`campaignDonationUnavailable${campaign.status[0].toUpperCase()}${campaign.status.slice(1)}`] ||
        c.campaignDonationUnavailable;
    }

    const information = document.querySelector("#campaign-information-list");
    information.replaceChildren();
    const fields = [
      ["campaignOrganizer", c[campaign.organizer]],
      ["campaignLocation", c[campaign.location]],
      ["campaignCategory", c[campaign.category]],
      ["campaignPublicationDate", formatDate(campaign.date)],
      ["campaignDeadline", formatDate(campaign.deadline)],
    ];
    fields.forEach(([labelKey, value]) => {
      if (!value) return;
      const term = document.createElement("dt");
      term.textContent = c[labelKey];
      const description = document.createElement("dd");
      description.textContent = value;
      const item = document.createElement("div");
      item.className = "campaign-information-item";
      item.append(term, description);
      information.appendChild(item);
    });

    const listingState = getListingState();
    const listingLink = listingState?.url
      ? listingState.url
      : "../index.html";
    document.querySelector("#campaign-breadcrumb-listing").href = listingLink;
    document.querySelector("#campaign-mobile-back").href = listingLink;
  }

  const shareButton = document.querySelector("#campaign-share");
  const shareFeedback = document.querySelector("#campaign-share-feedback");
  shareButton.addEventListener("click", async () => {
    if (!campaign) return;
    const c = getTranslations();
    const url = new URL(
      `../../campaigns/details/index.html?slug=${encodeURIComponent(campaign.slug)}`,
      window.location.href,
    ).toString();
    const shareData = {
      title: c[campaign.title],
      text: c[campaign.description],
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(url);
      shareFeedback.textContent = c.campaignLinkCopied;
    } catch (error) {
      if (error?.name === "AbortError") return;
      try {
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
        shareFeedback.textContent = c.campaignLinkCopied;
      } catch {
        shareFeedback.textContent = c.campaignShareFailed;
      }
    }
  });

  onLanguageChange(render);
  render();
}
