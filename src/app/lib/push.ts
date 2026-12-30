/**
 * Notifications on this phone or computer.
 *
 * The browser asks its own question once, and a "no" there is for good, so our own question
 * comes first and the browser's only after a yes. The same file is in users-web, hms-web and
 * council-web, and in the company site: keep them in step.
 */
export type PushSite = "app" | "os" | "zina";
const LATER = "loopital_notify_later";
const OFF = "loopital_notify_off";
const ASK_AGAIN_MS = 7 * 86_400_000;

const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string | null) => {
    try {
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
    } catch {
      /* private window */
    }
  },
};

/** "none" where this browser cannot: an iPhone page not on the home screen, or an in-app browser. */
export function notifyState(): "none" | "ask" | "on" | "off" | "blocked" {
  if (typeof window === "undefined" || !("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) return "none";
  if (Notification.permission === "denied") return "blocked";
  if (Notification.permission === "default") return "ask";
  return store.get(OFF) ? "off" : "on";
}

export const mayAsk = () => notifyState() === "ask" && !navigator.webdriver && Date.now() > Number(store.get(LATER) ?? 0);
export const askLater = () => store.set(LATER, String(Date.now() + ASK_AGAIN_MS));

const bytes = (b64: string) => Uint8Array.from(atob(b64.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(b64.length / 4) * 4, "=")), (c) => c.charCodeAt(0));

const post = (path: string, body: unknown, token?: string | null) =>
  fetch(`/api/push/${path}`, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });

/** Null until the server has notifications set up, and then nobody is asked for nothing. */
export async function pushKey(): Promise<string | null> {
  return fetch("/api/push/key").then((r) => (r.ok ? r.json() : null)).then((r) => r?.key ?? null).catch(() => null);
}

/**
 * Tell the server this browser belongs to whoever is signed in on it, or to nobody. Safe to
 * run on every visit. False when it cannot be done here (the desktop app has no push service).
 */
export async function linkDevice(site: PushSite, token: string | null): Promise<boolean> {
  if (notifyState() !== "on") return false;
  try {
    const key = await pushKey();
    if (!key) return false;
    await navigator.serviceWorker.register("/sw.js");
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    const same = sub?.options.applicationServerKey && btoa(String.fromCharCode(...new Uint8Array(sub.options.applicationServerKey))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") === key;
    if (sub && !same) {
      await sub.unsubscribe();
      sub = null;
    }
    sub ??= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) });
    const j = sub.toJSON();
    const r = await post(token ? "devices" : "visitors", { endpoint: sub.endpoint, p256dh: j.keys?.p256dh, auth: j.keys?.auth, site }, token);
    return r.ok;
  } catch {
    return false;
  }
}

/** The browser's own question. Must be called from a tap. True once this device can be reached. */
export async function turnOn(site: PushSite, token: () => string | null | Promise<string | null>): Promise<boolean> {
  store.set(OFF, null);
  const answer = Notification.permission === "default" ? await Notification.requestPermission().catch(() => "default" as const) : Notification.permission;
  if (answer !== "granted") {
    askLater();
    return false;
  }
  return linkDevice(site, await token());
}

async function leave(forget: boolean) {
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    const sub = await reg?.pushManager?.getSubscription();
    if (!sub) return;
    await post("release", { endpoint: sub.endpoint, forget });
    if (forget) await sub.unsubscribe();
  } catch {
    /* offline: the next sign-in on this phone takes the address over */
  }
}

export async function turnOff() {
  store.set(OFF, "1");
  await leave(true);
}

/** Signing out: this phone stops hearing about the person who was on it. */
export const signOutDevice = () => leave(false);
