/**
 * The Meta Pixel, with the two rules this company needs it to follow.
 *
 *  1. Only after somebody says yes. Our cookie policy promises to ask, and Nigerian data
 *     protection law expects it.
 *  2. Only on public pages, with a plain address. Meta is sent the address of the page and
 *     of the one before it. An address here can say which clinic somebody looked at, or
 *     carry the private code in one of Tina's links, and those are never sent.
 *
 * Meta's own habits of following every page change and reading buttons and forms are
 * switched off, so once loaded it still says nothing about pages we have not chosen.
 *
 * This file is the same in hms-web, users-web and the company site, and all three use one
 * pixel, named in AdPixel.tsx. Keep them in step.
 */

const CHOICE = "loopital_ads";
export const CHOICE_CHANGED = "loopital-ads-choice";

export type AdChoice = "yes" | "no" | null;

export function adChoice(): AdChoice {
  try {
    const v = localStorage.getItem(CHOICE);
    return v === "yes" || v === "no" ? v : null;
  } catch {
    return "no"; // nowhere to remember an answer, so do not keep asking
  }
}

export function setAdChoice(v: "yes" | "no"): void {
  try {
    localStorage.setItem(CHOICE, v);
  } catch {
    /* private window */
  }
  if (v === "no") {
    const host = location.hostname.split(".").slice(-2).join(".");
    for (const name of ["_fbp", "_fbc"]) for (const domain of ["", `; domain=.${host}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
  consent(v === "yes");
  window.dispatchEvent(new Event(CHOICE_CHANGED));
}

const ADVERT_TAG = /^(utm_[a-z]+|fbclid|gclid|gbraid|wbraid|ttclid|src)$/;

/** Is this an address Meta may be told about? */
export function mayTell(address: string, isPublic: (path: string) => boolean): boolean {
  try {
    const u = new URL(address);
    return !u.hash && isPublic(u.pathname) && [...u.searchParams.keys()].every((k) => ADVERT_TAG.test(k));
  } catch {
    return false;
  }
}

/** Both this page and the one it was opened from, since Meta is sent the two together. */
function clear(isPublic: (path: string) => boolean): boolean {
  if (!mayTell(location.href, isPublic)) return false;
  const before = document.referrer;
  return !before || new URL(before).host !== location.host || mayTell(before, isPublic);
}

/**
 * Put the pixel on the page, saying nothing. Meta's own switch holds every cookie and event
 * back until consent is granted, and lets their setup tools see that the pixel is there.
 */
export function showPixel(pixel: string, isPublic: (path: string) => boolean): void {
  if (adChoice() !== "no" && clear(isPublic)) start(pixel);
}

/** Tell Meta this page was seen. Does nothing unless they said yes and the page is one we chose. */
export function pageSeen(pixel: string, isPublic: (path: string) => boolean): void {
  if (adChoice() !== "yes" || !clear(isPublic)) return;
  const fbq = start(pixel);
  fbq("track", "PageView");
  for (const what of waiting.splice(0)) fbq("track", "CompleteRegistration", { content_name: what });
}

/** Finished before they answered the question. Sent if the answer is yes, forgotten if not. */
const waiting: string[] = [];

/**
 * A registration went through. Only the kind of registration is sent: never a name, a
 * contact or a facility. One of Tina's links may have brought them here with a private code
 * in the address; the form is finished, so the code is dropped before anything is said.
 */
export function registered(pixel: string, what: "facility" | "claim" | "doctor", isPublic: (path: string) => boolean): void {
  const choice = adChoice();
  if (choice === "no") return;
  if (location.search && !mayTell(location.href, isPublic)) history.replaceState(history.state, "", location.pathname);
  if (choice === null) return void waiting.push(what);
  if (clear(isPublic)) start(pixel)("track", "CompleteRegistration", { content_name: what });
}

function start(pixel: string): (...args: unknown[]) => void {
  const w = window as any;
  if (!w.fbq) {
    const n: any = (w.fbq = (...args: unknown[]) => (n.callMethod ? n.callMethod(...args) : n.queue.push(args)));
    w._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    n.disablePushState = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    w.fbq("set", "autoConfig", false, pixel);
    w.fbq("init", pixel);
    consent(adChoice() === "yes");
  }
  return w.fbq;
}

/**
 * Meta's library arrives a moment after the page. Until it does, calls wait in a queue, and
 * the library stops reading that queue at the first "revoke", even with a "grant" behind it.
 * So the queue is kept to one answer: a "revoke" at the front, or none at all.
 */
export function consent(yes: boolean): void {
  const fbq = (window as any).fbq;
  if (!fbq) return;
  if (fbq.callMethod) return void fbq("consent", yes ? "grant" : "revoke");
  const kept = fbq.queue.filter((c: unknown[]) => c[0] !== "consent" && (yes || c[0] !== "track"));
  fbq.queue.splice(0, fbq.queue.length, ...(yes ? [] : [["consent", "revoke"]]), ...kept);
}
