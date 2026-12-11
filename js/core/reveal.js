import { getLastScrollDirection } from "./navigation.js";

let initialized = false;
let revealObserver = null;
let sectionObserver = null;

const revealSelectors = [
  ".journey-stage",
  ".campaign-feature",
  ".campaign-tile",
  ".create-steps li",
  ".community-note",
  ".trust-list article",
  ".impact-model article",
  ".story-featured",
  ".story-row",
  ".featured-article",
  ".aside-item",
  ".faq-list details",
  ".start-editorial-copy",
  ".start-editorial-image",
  ".start-section-heading",
  ".start-stat-grid",
  ".start-video-figure",
  ".start-collective-image",
  ".start-collective-copy",
  ".start-audience-list",
  ".start-process-list",
  ".start-process-cta",
  ".start-trust-section > figure",
  ".start-trust-section > div",
  ".start-final-section",
  ".auth-form-panel",
  ".auth-form-content .form-feedback",
  ".auth-story-panel",
  ".workspace-sidebar",
  ".workspace-page-heading",
  ".workspace-metrics",
  ".workspace-section",
  ".admin-metrics",
  ".admin-table-wrap",
];

function observeContent(root) {
  revealSelectors.forEach((selector) => {
    root.querySelectorAll(selector).forEach((element) => {
      element.classList.add("reveal");
    });
  });

  root.querySelectorAll(".reveal").forEach((element, index) => {
    if (element.classList.contains("visible")) return;
    element.classList.add(index % 2 === 0 ? "from-left" : "from-right");
    const siblings = element.parentElement
      ? Array.from(element.parentElement.children).filter((child) =>
          child.classList.contains("reveal"),
        )
      : [];
    const siblingIndex = siblings.indexOf(element);
    element.style.transitionDelay =
      siblingIndex >= 0 ? `${(siblingIndex % 5) * 70}ms` : "0ms";
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("visible");
  });
}

export function initReveal() {
  if (!initialized) {
    initialized = true;
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!reducedMotion && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              entry.target.classList.remove("exit-up", "exit-down");
            } else {
              entry.target.classList.remove("visible");
              entry.target.classList.add(
                getLastScrollDirection() >= 0 ? "exit-down" : "exit-up",
              );
            }
          });
        },
        { threshold: 0.08 },
      );
      sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle("in-view", entry.isIntersecting);
          });
        },
        { threshold: 0.18 },
      );
    }

    document.querySelectorAll("main > section").forEach((section) => {
      if (sectionObserver) sectionObserver.observe(section);
      else section.classList.add("in-view");
    });
  }

  observeContent(document);
}

export function refreshReveal(root) {
  if (!initialized) initReveal();
  if (root) observeContent(root);
}
