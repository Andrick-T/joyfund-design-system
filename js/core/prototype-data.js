const CAMPAIGNS_KEY = "joyfundPrototypeCampaigns";
const ACTIVITY_KEY = "joyfundPrototypeActivity";

function readArray(key) {
  const raw = localStorage.getItem(key);
  if (raw === null) return [];
  const value = JSON.parse(raw);
  if (!Array.isArray(value)) throw new Error(`Stored prototype data is invalid: ${key}`);
  return value;
}

function writeArray(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getPrototypeCampaigns() {
  return readArray(CAMPAIGNS_KEY);
}

export function getOrganizerCampaigns(email) {
  const normalizedEmail = email.trim().toLocaleLowerCase();
  return getPrototypeCampaigns().filter(
    (campaign) => campaign.organizerEmail === normalizedEmail,
  );
}

export function getPrototypeCampaignById(id) {
  return getPrototypeCampaigns().find((campaign) => campaign.id === id) || null;
}

export function addPrototypeCampaign(campaign) {
  const campaigns = getPrototypeCampaigns();
  campaigns.unshift(campaign);
  writeArray(CAMPAIGNS_KEY, campaigns);
}

export function updatePrototypeCampaign(id, changes) {
  const campaigns = getPrototypeCampaigns();
  const index = campaigns.findIndex((campaign) => campaign.id === id);
  if (index < 0) throw new Error("Prototype JoyFund was not found.");
  campaigns[index] = { ...campaigns[index], ...changes };
  writeArray(CAMPAIGNS_KEY, campaigns);
  return campaigns[index];
}

export function addPrototypeActivity(activity) {
  const events = readArray(ACTIVITY_KEY);
  events.unshift({
    id: `event-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...activity,
  });
  writeArray(ACTIVITY_KEY, events.slice(0, 50));
}

export function getPrototypeActivity(email) {
  const events = readArray(ACTIVITY_KEY);
  if (!email) return events;
  const normalizedEmail = email.trim().toLocaleLowerCase();
  return events.filter((event) => event.organizerEmail === normalizedEmail);
}

export function formatXaf(amount, language) {
  return new Intl.NumberFormat(language === "fr" ? "fr-CM" : "en-CM", {
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date, language) {
  if (!date) return "";
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "";
  return new Intl.DateTimeFormat(language === "fr" ? "fr-CM" : "en-CM", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(value);
}
