const PROFILE_KEY = "joyfundPrototypeProfiles";
const SESSION_KEY = "joyfundPrototypeSession";
const SESSION_TTL = 8 * 60 * 60 * 1000;

function readProfiles() {
  const raw = localStorage.getItem(PROFILE_KEY);
  if (raw === null) return [];
  const profiles = JSON.parse(raw);
  if (!Array.isArray(profiles)) throw new Error("Stored prototype profiles are invalid.");
  return profiles;
}

export function getPrototypeProfiles() {
  return readProfiles();
}

export function findPrototypeProfile(email) {
  const normalizedEmail = email.trim().toLocaleLowerCase();
  return readProfiles().find((profile) => profile.email === normalizedEmail) || null;
}

export function registerPrototypeProfile(profile) {
  const profiles = readProfiles();
  const normalizedEmail = profile.email.trim().toLocaleLowerCase();
  if (profiles.some((item) => item.email === normalizedEmail)) return false;
  profiles.push({
    id: `organizer-${Date.now().toString(36)}`,
    firstName: profile.firstName.trim(),
    lastName: profile.lastName.trim(),
    email: normalizedEmail,
    createdAt: new Date().toISOString(),
  });
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
  return true;
}

export function updatePrototypeProfile(email, changes) {
  const profiles = readProfiles();
  const normalizedEmail = email.trim().toLocaleLowerCase();
  const index = profiles.findIndex((profile) => profile.email === normalizedEmail);
  if (index < 0) throw new Error("Organizer profile was not found.");
  profiles[index] = {
    ...profiles[index],
    firstName: changes.firstName.trim(),
    lastName: changes.lastName.trim(),
  };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
  for (const storage of [localStorage, sessionStorage]) {
    const rawSession = storage.getItem(SESSION_KEY);
    if (!rawSession) continue;
    const session = JSON.parse(rawSession);
    if (session.email !== normalizedEmail) continue;
    session.firstName = profiles[index].firstName;
    session.lastName = profiles[index].lastName;
    storage.setItem(SESSION_KEY, JSON.stringify(session));
  }
  return profiles[index];
}

export function createPrototypeSession(role, profile, remember = false) {
  const session = {
    id: `session-${Date.now().toString(36)}`,
    role,
    email: profile.email,
    firstName: profile.firstName,
    lastName: profile.lastName,
    createdAt: new Date().toISOString(),
    expiresAt: Date.now() + SESSION_TTL,
  };
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY);
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getPrototypeSession() {
  let raw = localStorage.getItem(SESSION_KEY);
  let storage = localStorage;
  if (raw === null) {
    raw = sessionStorage.getItem(SESSION_KEY);
    storage = sessionStorage;
  }
  if (raw === null) return { session: null, expired: false };

  const session = JSON.parse(raw);
  if (
    !session ||
    !["ORGANIZER", "SYSTEM_ADMIN"].includes(session.role) ||
    typeof session.email !== "string" ||
    typeof session.expiresAt !== "number"
  ) {
    throw new Error("Stored prototype session is invalid.");
  }
  if (Date.now() >= session.expiresAt) {
    storage.removeItem(SESSION_KEY);
    return { session: null, expired: true };
  }
  return { session, expired: false };
}

export function clearPrototypeSession() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

export function safeInternalPath(value, fallback = "../my-joyfunds/index.html") {
  if (!value) return fallback;
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin) return fallback;
    if (!url.pathname.startsWith("/") || url.pathname.startsWith("//")) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export function loginLocation(target, state) {
  const login = new URL("../auth/login/index.html", window.location.href);
  const safeTarget = safeInternalPath(
    target,
    "../my-joyfunds/index.html",
  );
  login.searchParams.set("next", safeTarget);
  if (state === "expired") login.searchParams.set("expired", "1");
  if (state === "denied") login.searchParams.set("denied", "1");
  return login.href;
}

export function requirePrototypeRole(role) {
  const result = getPrototypeSession();
  const target = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (!result.session) {
    window.location.replace(loginLocation(target, result.expired ? "expired" : ""));
    return null;
  }
  if (result.session.role !== role) {
    window.location.replace(loginLocation(target, "denied"));
    return null;
  }
  return result.session;
}
