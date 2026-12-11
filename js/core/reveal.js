import { getLastScrollDirection } from "./navigation.js";

let initialized = false;

export function initReveal() {
  if (initialized) return;
  initialized = true;
  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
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
        )
      : null;

  const sectionObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              entry.target.classList.toggle("in-view", entry.isIntersecting);
            });
          },
          { threshold: 0.18 },
        )
      : null;

  document.querySelectorAll("main > section").forEach(function (section) {
    if (sectionObserver) sectionObserver.observe(section);
  });

  const canvasElements = [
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
  ];
  canvasElements.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add("reveal");
    });
  });

  document.querySelectorAll(".reveal").forEach(function (el, index) {
    el.classList.add(index % 2 === 0 ? "from-left" : "from-right");
    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter((child) =>
          child.classList.contains("reveal"),
        )
      : [];
    const siblingIndex = siblings.indexOf(el);
    el.style.transitionDelay =
      siblingIndex >= 0 ? `${(siblingIndex % 5) * 70}ms` : "0ms";
    if (observer) observer.observe(el);
    else el.classList.add("visible");
  });

}
