/**
 * Tells Loopital that somebody left their details, so Tina can follow up with them.
 *
 * The API answers on this same address. Only call this where NOTICE is on the page beside
 * the phone box: that line is the permission to write to them first.
 */
export const NOTICE = "We may message you about this on WhatsApp or by email. You can stop it at any time.";

export function leaveDetails(p: { name: string; email: string; phone: string; about: string; organisation?: string }): void {
  try {
    let id = localStorage.getItem("loopital_visit");
    if (!id) localStorage.setItem("loopital_visit", (id = crypto.randomUUID()));
    const q = new URLSearchParams(window.location.search);
    const from: Record<string, string | boolean> = {};
    for (const k of ["source", "medium", "campaign", "content", "term"]) {
      const v = q.get(`utm_${k}`);
      if (v) from[k] = v.slice(0, 100);
    }
    if (q.has("gclid") || q.has("gbraid") || q.has("wbraid") || q.has("ttclid") || /cpc|paid|ads?\b|ppc/i.test(`${from.medium ?? ""} ${from.source ?? ""}`) || (q.has("fbclid") && from.campaign)) from.ad = true;
    void fetch("/api/public/tina/progress", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitId: id, kind: "CONTACT", ...p, from, notice: true, done: true }),
    }).catch(() => undefined);
  } catch {
    /* the form itself has already gone; this only adds the follow-up */
  }
}
