export function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function showFeedback(element, message, type = "info") {
  if (!element) return;
  element.textContent = message;
  element.dataset.state = type;
  element.hidden = false;
}

export function hideFeedback(element) {
  if (!element) return;
  element.hidden = true;
  element.textContent = "";
  delete element.dataset.state;
}

export function makeId(prefix) {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return `${prefix}-${globalThis.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function readImageFile(file, maxBytes = 2 * 1024 * 1024) {
  const acceptedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
  if (!file || !acceptedTypes.has(file.type) || file.size > maxBytes) {
    return Promise.reject(new TypeError("Image file is not supported."));
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Image file could not be read."));
        return;
      }
      resolve(reader.result);
    });
    reader.addEventListener("error", () => {
      reject(reader.error || new Error("Image file could not be read."));
    });
    reader.readAsDataURL(file);
  });
}

export async function copyText(value) {
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
    throw new Error("Clipboard access is unavailable.");
  }
  await navigator.clipboard.writeText(value);
}
