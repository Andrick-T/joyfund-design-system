import { getLanguage, onLanguageChange } from "../core/i18n.js";
import { refreshReveal } from "../core/reveal.js";
import { escapeHTML } from "../core/experience-utils.js";
import { experienceText } from "../i18n/experience-translations.js";

function localizeShell() {
  document.querySelectorAll("[data-exp-key]").forEach((element) => {
    element.textContent = experienceText(element.dataset.expKey);
  });
}

export function initStartJoyfund() {
  const content = document.querySelector("#start-joyfund-content");
  if (!content) return;

  function render() {
    const t = (key) => escapeHTML(experienceText(key));
    const language = getLanguage();
    const videoLocale = language === "fr" ? "fr" : "en";
    const videoParams = `hl=${videoLocale}&cc_lang_pref=${videoLocale}&cc_load_policy=1&rel=0`;
    document.title = `${experienceText("startHeading")} · JoyFund`;
    localizeShell();
    content.innerHTML = `
      <section class="start-editorial-hero" aria-labelledby="start-heading">
        <div class="start-editorial-copy">
          <p class="section-kicker">${t("startEyebrow")}</p>
          <h1 id="start-heading">${t("startHeading")}</h1>
          <p class="experience-lede">${t("startLead")}</p>
          <a class="button button-primary" href="../campaign-creation/index.html">${t("startCta")}</a>
        </div>
        <figure class="start-editorial-image">
          <img src="../../joyfund-prototype-assets/images/community-support/team-community-planning.jpg" alt="" aria-hidden="true" fetchpriority="high" decoding="async" />
          <figcaption>${t("startSection3Title")}</figcaption>
        </figure>
      </section>

      <section class="start-need-section" aria-labelledby="start-need-heading">
        <div class="start-section-heading">
          <p class="section-kicker">01 / ${t("startVideoLabel")}</p>
          <h2 id="start-need-heading">${t("startSection2Title")}</h2>
          <p>${t("startSection2Text")}</p>
        </div>
        <div class="start-stat-grid" aria-label="${t("startSection2Title")}">
          <figure><strong>232</strong><figcaption>${t("statMaternal")}</figcaption></figure>
          <figure><strong>31.8%</strong><figcaption>${t("statAntenatal")}</figcaption></figure>
          <figure><strong>55%</strong><figcaption>${t("statSkilled")}</figcaption></figure>
          <figure><strong>72%</strong><figcaption>${t("statOutPocket")}</figcaption></figure>
        </div>
        <div class="start-source-line">
          <p>${t("statsSource")}</p>
          <a href="https://joy-fund.com/fr/about#why-joyfund-matters" target="_blank" rel="noopener noreferrer">${t("startSources")}</a>
        </div>
        <figure class="start-video-figure">
          <div class="start-video-frame">
            <iframe src="https://www.youtube-nocookie.com/embed/ZCQUPRyZbO0?${videoParams}" title="${t("startVideoNewborn")}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
          </div>
          <figcaption>${t("startVideoNewborn")} <span>· UNICEF</span></figcaption>
        </figure>
      </section>

      <section class="start-collective-section" aria-labelledby="start-collective-heading">
        <div class="start-collective-image">
          <img src="../../joyfund-prototype-assets/images/community-support/community-volunteers.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </div>
        <div class="start-collective-copy">
          <p class="section-kicker">02</p>
          <h2 id="start-collective-heading">${t("startSection3Title")}</h2>
          <p>${t("startSection3Text")}</p>
        </div>
      </section>

      <section class="start-definition-section" aria-labelledby="start-definition-heading">
        <div class="start-definition-copy">
          <p class="section-kicker">03</p>
          <h2 id="start-definition-heading">${t("startSection4Title")}</h2>
          <p>${t("startSection4Text")}</p>
        </div>
        <figure class="start-video-figure start-video-joyfund">
          <div class="start-video-frame">
            <iframe src="https://www.youtube-nocookie.com/embed/uvRMWz1H30k?${videoParams}" title="${t("startVideoJoyfund")}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
          </div>
          <figcaption>${t("startVideoJoyfund")} <span>· JoyFund</span></figcaption>
        </figure>
      </section>

      <section class="start-audience-section" aria-labelledby="start-audience-heading">
        <div>
          <p class="section-kicker">04</p>
          <h2 id="start-audience-heading">${t("startSection5Title")}</h2>
          <p>${t("startSection5Text")}</p>
        </div>
        <ol class="start-audience-list">
          <li>${t("startWho1")}</li>
          <li>${t("startWho2")}</li>
          <li>${t("startWho3")}</li>
          <li>${t("startWho4")}</li>
        </ol>
      </section>

      <section class="start-process-section" aria-labelledby="start-process-heading">
        <div>
          <p class="section-kicker">05</p>
          <h2 id="start-process-heading">${t("startSection6Title")}</h2>
        </div>
        <ol class="start-process-list">
          <li><span>01</span><div><h3>${t("startHow1Title")}</h3><p>${t("startHow1Text")}</p></div></li>
          <li><span>02</span><div><h3>${t("startHow2Title")}</h3><p>${t("startHow2Text")}</p></div></li>
          <li><span>03</span><div><h3>${t("startHow3Title")}</h3><p>${t("startHow3Text")}</p></div></li>
          <li><span>04</span><div><h3>${t("startHow4Title")}</h3><p>${t("startHow4Text")}</p></div></li>
        </ol>
        <a class="button button-primary start-process-cta" href="../campaign-creation/index.html">${t("startCta")}</a>
      </section>

      <section class="start-trust-section" aria-labelledby="start-trust-heading">
        <figure>
          <img src="../../joyfund-prototype-assets/images/healthcare/medical-professional.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <figcaption>${t("startSection7Note")}</figcaption>
        </figure>
        <div>
          <p class="section-kicker">06</p>
          <h2 id="start-trust-heading">${t("startSection7Title")}</h2>
          <p>${t("startSection7Text")}</p>
          <a class="start-source-link" href="https://joy-fund.com/en/" target="_blank" rel="noopener noreferrer">${t("startSources")}</a>
        </div>
      </section>

      <section class="start-final-section" aria-labelledby="start-final-heading">
        <p class="section-kicker">07</p>
        <h2 id="start-final-heading">${t("startFinalTitle")}</h2>
        <p>${t("startFinalText")}</p>
        <a class="button button-primary" href="../campaign-creation/index.html">${t("startCta")}</a>
      </section>`;
    refreshReveal(content);
  }

  onLanguageChange(render);
  render();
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
