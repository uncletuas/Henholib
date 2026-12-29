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
 * This file is the same in hms-web, users-web and the company site. Keep them in step.
 */

const PIXEL = "1496490595343469";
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

/** Tell Meta this page was seen. Does nothing unless they said yes and the page is one we chose. */
export function pageSeen(isPublic: (path: string) => boolean): void {
  if (adChoice() !== "yes" || !mayTell(location.href, isPublic)) return;
  const before = document.referrer;
  if (before && new URL(before).host === location.host && !mayTell(before, isPublic)) return;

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
    w.fbq("set", "autoConfig", false, PIXEL);
    w.fbq("init", PIXEL);
  }
  w.fbq("track", "PageView");
}
