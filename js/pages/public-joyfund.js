import { getLanguage, onLanguageChange } from "../core/i18n.js";
import {
  formatDate,
  formatXaf,
  getPrototypeCampaignById,
} from "../core/prototype-data.js";
import { copyText, escapeHTML } from "../core/experience-utils.js";
import { experienceText } from "../i18n/experience-translations.js";

function localizeShell() {
  document.querySelectorAll("[data-exp-key]").forEach((element) => {
    element.textContent = experienceText(element.dataset.expKey);
  });
}

export function initPublicJoyfund() {
  const root = document.querySelector("#public-joyfund-root");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("id");

  function render() {
    localizeShell();
    let campaign;
    try {
      campaign = id ? getPrototypeCampaignById(id) : null;
    } catch {
      root.innerHTML = `<section class="public-created-empty"><h1>${escapeHTML(experienceText("publicJoyfundTitle"))}</h1><p role="alert">${escapeHTML(experienceText("invalidStoredData"))}</p><a class="button button-secondary" href="../campaigns/index.html">${escapeHTML(experienceText("campaignListing"))}</a></section>`;
      return;
    }

    if (!campaign) {
      root.innerHTML = `<section class="public-created-empty"><h1>${escapeHTML(experienceText("publicJoyfundTitle"))}</h1><p>${escapeHTML(experienceText("publicCampaignMissing"))}</p><a class="button button-secondary" href="../campaigns/index.html">${escapeHTML(experienceText("campaignListing"))}</a></section>`;
      return;
    }

    const statusValue = ["active", "paused", "closed"].includes(campaign.status)
      ? campaign.status
      : "unavailable";
    const statusKey = `campaignStatus${statusValue[0].toUpperCase()}${statusValue.slice(1)}`;
    const status = experienceText(statusKey);
    document.title = `${campaign.title} · JoyFund`;
    root.innerHTML = `<article class="public-created-page">
      <div class="public-created-image"><img src="${escapeHTML(campaign.coverData)}" alt="" /></div>
      <div class="public-created-copy">
        <p class="campaign-status status-${escapeHTML(statusValue)}">${escapeHTML(status)}</p>
        <p class="section-kicker">${escapeHTML(experienceText("publicJoyfundTitle"))}</p>
        <h1>${escapeHTML(campaign.title)}</h1>
        <p class="public-created-organizer">${escapeHTML(experienceText("publicJoyfundOrganizer").replace("{name}", campaign.organizerName))}</p>
        <p class="public-created-message">${escapeHTML(campaign.message)}</p>
        <dl class="public-created-facts">
          <div><dt>${escapeHTML(experienceText("publicGoalLabel"))}</dt><dd>${escapeHTML(formatXaf(campaign.goal, getLanguage()))} XAF</dd></div>
          <div><dt>${escapeHTML(experienceText("campaignCreated"))}</dt><dd>${escapeHTML(formatDate(campaign.createdAt, getLanguage()))}</dd></div>
          ${campaign.endDate ? `<div><dt>${escapeHTML(experienceText("campaignEndDate"))}</dt><dd>${escapeHTML(formatDate(campaign.endDate, getLanguage()))}</dd></div>` : ""}
        </dl>
        <p class="prototype-note">${escapeHTML(experienceText("publicNoContributions"))}</p>
        <div class="public-created-actions">
          <button class="button button-secondary" id="share-public-joyfund" type="button">${escapeHTML(experienceText("publicShare"))}</button>
          <a class="button button-primary" href="../campaigns/index.html">${escapeHTML(experienceText("campaignListing"))}</a>
        </div>
        <p class="prototype-note">${escapeHTML(experienceText("prototypeNote"))}</p>
      </div>
    </article>`;

    root.querySelector("#share-public-joyfund").addEventListener("click", async () => {
      const url = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({
            title: campaign.title,
            text: campaign.message,
            url,
          });
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") return;
          announce(experienceText("copyError"), "error");
        }
        return;
      }
      try {
        await copyText(url);
        announce(experienceText("linkCopied"), "success");
      } catch {
        announce(experienceText("copyError"), "error");
      }
    });
  }

  function announce(message, type) {
    let status = root.querySelector("#public-share-feedback");
    if (!status) {
      status = document.createElement("p");
      status.id = "public-share-feedback";
      status.className = "form-feedback";
      status.setAttribute("role", "status");
      root.querySelector(".public-created-actions").after(status);
    }
    status.dataset.state = type;
    status.textContent = message;
  }

  onLanguageChange(render);
  render();
}
