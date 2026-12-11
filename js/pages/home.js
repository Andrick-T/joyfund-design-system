import {
  getLanguage,
  getTranslations,
  onLanguageChange,
} from "../core/i18n.js";

function initFundraisingInteractions() {
  const celebrationForm = document.querySelector("#celebration-form");
  const celebrationPreview = document.querySelector("#celebration-preview");
  const invitation = document.querySelector("#celebration-invitation");
  const copyButton = document.querySelector("#celebration-copy");
  const copyStatus = document.querySelector("#celebration-copy-status");
  const occasionInput = document.querySelector("#celebration-occasion");
  const occasionType = document.querySelector("#celebration-type");
  const previewLink = document.querySelector("#celebration-preview-link");
  const drinkResult = document.querySelector("#share-drink-result");
  let activeDrinkCount = 1000;

  function renderInvitation() {
    if (!occasionInput || !occasionInput.value.trim()) return;
    const c = getTranslations();
    const typeKey =
      {
        birthday: "celebrationTypeBirthday",
        wedding: "celebrationTypeWedding",
        gathering: "celebrationTypeGathering",
        milestone: "celebrationTypeMilestone",
      }[occasionType.value] || "celebrationTypeMilestone";
    const shareUrl = new URL("./campaign-creation/index.html", window.location.href);
    shareUrl.searchParams.set("occasion", occasionInput.value.trim());
    shareUrl.searchParams.set("occasionType", occasionType.value);
    previewLink.href = shareUrl.href;
    invitation.value = c.celebrationInviteTemplate
      .replace("{occasion}", occasionInput.value.trim())
      .replace("{type}", c[typeKey])
      .replace("{link}", shareUrl.href);
  }

  if (celebrationForm) {
    celebrationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!celebrationForm.reportValidity()) return;
      renderInvitation();
      celebrationPreview.hidden = false;
      copyStatus.textContent = "";
      invitation.focus();
    });
  }

  if (copyButton) {
    copyButton.addEventListener("click", () => {
      if (!invitation.value) return;
      const selectForManualCopy = () => {
        invitation.focus();
        invitation.select();
        copyStatus.textContent = getTranslations().celebrationCopyUnavailable;
      };
      if (!navigator.clipboard || !window.isSecureContext) {
        selectForManualCopy();
        return;
      }
      navigator.clipboard
        .writeText(invitation.value)
        .then(() => {
          copyStatus.textContent = getTranslations().celebrationCopySuccess;
        })
        .catch(() => {
          selectForManualCopy();
        });
    });
  }

  document.querySelectorAll("[data-drink-count]").forEach((button) => {
    button.addEventListener("click", () => {
      activeDrinkCount = Number(button.dataset.drinkCount);
      document.querySelectorAll("[data-drink-count]").forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
      });
      renderDrinkScenario();
    });
  });

  function renderDrinkScenario() {
    if (!drinkResult) return;
    const c = getTranslations();
    const count = new Intl.NumberFormat(
      getLanguage() === "fr" ? "fr-CM" : "en-CM",
      { maximumFractionDigits: 0 },
    ).format(activeDrinkCount);
    const total = new Intl.NumberFormat(
      getLanguage() === "fr" ? "fr-CM" : "en-CM",
      { maximumFractionDigits: 0 },
    ).format(activeDrinkCount * 500);
    document.querySelectorAll("[data-drink-count]").forEach((button) => {
      const label = new Intl.NumberFormat(
        getLanguage() === "fr" ? "fr-CM" : "en-CM",
        { maximumFractionDigits: 0 },
      ).format(Number(button.dataset.drinkCount));
      button.setAttribute(
        "aria-label",
        c.shareDrinkPeople.replace("{count}", label),
      );
    });
    drinkResult.textContent = c.shareDrinkScenarioResult
      .replace("{count}", count)
      .replace("{total}", total);
  }

  const refreshFundraisingInteractions = function () {
    if (celebrationPreview && !celebrationPreview.hidden) renderInvitation();
    renderDrinkScenario();
  };
onLanguageChange(refreshFundraisingInteractions);
refreshFundraisingInteractions();
}

function updateScrollExpression() {
  document.querySelectorAll(".animated-title").forEach(function (heading) {
    const rect = heading.getBoundingClientRect();
    const viewport = window.innerHeight;
    const progress =
      rect.top < 0
        ? Math.min(100, (Math.abs(rect.top) / Math.max(viewport, 1)) * 100)
        : Math.max(0, 100 - (rect.top / viewport) * 100);
    heading.style.setProperty("--title-progress", progress.toFixed(0));
  });
}

function initHeroSlider() {
  const slider = document.querySelector(".joyfund-slider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll("[data-slide]"));
  const indicators = Array.from(slider.querySelectorAll("[data-slider-to]"));
  const pauseButton = slider.querySelector("[data-slider-pause]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let interval = 0;
  let userPaused = reducedMotion.matches;
  let interacting = false;

  function loadSlideImage(slide) {
    const image = slide.querySelector(".hero-photo");
    if (!image || !image.dataset.src) return;
    image.src = image.dataset.src;
    delete image.dataset.src;
  }

  function render() {
    slides.forEach((slide, index) => {
      const active = index === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
    });
    loadSlideImage(slides[activeIndex]);
    indicators.forEach((indicator, index) => {
      if (index === activeIndex) indicator.setAttribute("aria-current", "true");
      else indicator.removeAttribute("aria-current");
    });
    const c = getTranslations();
    pauseButton.textContent = userPaused ? c.sliderPlay : c.sliderPause;
    pauseButton.setAttribute("aria-pressed", String(userPaused));
  }

  function stopTimer() {
    window.clearInterval(interval);
    interval = 0;
  }

  function startTimer() {
    stopTimer();
    if (userPaused || interacting || document.hidden || reducedMotion.matches)
      return;
    interval = window.setInterval(() => {
      activeIndex = (activeIndex + 1) % slides.length;
      render();
    }, 5000);
  }

  function goTo(index) {
    activeIndex = (index + slides.length) % slides.length;
    render();
    startTimer();
  }

  function preloadRemainingSlides() {
    slides.slice(1).forEach(loadSlideImage);
  }

  function scheduleSlidePreload() {
    window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(preloadRemainingSlides, { timeout: 1200 });
      } else {
        preloadRemainingSlides();
      }
    }, 500);
  }

  if (document.readyState === "complete") {
    scheduleSlidePreload();
  } else {
    window.addEventListener("load", scheduleSlidePreload, { once: true });
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => goTo(index));
  });
  pauseButton.addEventListener("click", () => {
    userPaused = !userPaused;
    render();
    startTimer();
  });
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(slides.length - 1);
    }
  });
  slider.addEventListener("mouseenter", () => {
    interacting = true;
    stopTimer();
  });
  slider.addEventListener("mouseleave", () => {
    interacting = false;
    startTimer();
  });
  slider.addEventListener("focusin", () => {
    interacting = true;
    stopTimer();
  });
  slider.addEventListener("focusout", (event) => {
    if (!slider.contains(event.relatedTarget)) {
      interacting = false;
      startTimer();
    }
  });
  document.addEventListener("visibilitychange", startTimer);
  reducedMotion.addEventListener("change", (event) => {
    userPaused = event.matches;
    render();
    startTimer();
  });
  onLanguageChange(render);
  render();
  startTimer();
}

export function initHome() {
  initFundraisingInteractions();
  initHeroSlider();
  window.addEventListener("scroll", updateScrollExpression, { passive: true });
  updateScrollExpression();
}
