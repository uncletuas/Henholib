import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { CHOICE_CHANGED, adChoice, pageSeen, setAdChoice, showPixel } from "../lib/adPixel";

// Every company page is public. The Loopital app at the same address asks the same question,
// and an answer given there counts here.
const isPublic = () => true;
const PIXEL = "2021343328774034";

/** Asks once, then counts visits from our adverts if the answer was yes. */
export function AdPixel() {
  const { pathname } = useLocation();
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    const run = () => {
      // Not while the build is photographing the page, or the question ends up in its HTML.
      if (navigator.webdriver) return;
      setAsk(adChoice() === null);
      showPixel(PIXEL, isPublic);
      pageSeen(PIXEL, isPublic);
    };
    run();
    window.addEventListener(CHOICE_CHANGED, run);
    return () => window.removeEventListener(CHOICE_CHANGED, run);
  }, [pathname]);

  if (!ask) return null;
  return (
    <div
      role="region"
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-3 z-[90] p-4 sm:right-auto sm:w-[360px]"
      style={{ background: "#FFFFFF", border: "1px solid var(--os-hairline, #E5E7EB)", boxShadow: "0 12px 40px rgba(0,0,0,0.16)" }}
    >
      <p className="text-[16px] font-semibold" style={{ color: "var(--os-heading)" }}>We use cookies</p>
      <p className="mt-1 text-[14px] leading-snug" style={{ color: "var(--os-heading)" }}>
        Some keep Loopital working. If you accept, others show us which adverts bring people here. Never on pages with health information.{" "}
        <a href="/legal/cookies" className="font-semibold underline">Cookie policy</a>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" className="flex-1 px-4 py-2.5 text-[14px] font-semibold text-white" style={{ background: "#0B0B0C" }} onClick={() => setAdChoice("yes")}>
          Accept
        </button>
        <button type="button" className="flex-1 px-4 py-2.5 text-[14px] font-semibold" style={{ border: "1px solid var(--os-hairline, #E5E7EB)", color: "var(--os-heading)" }} onClick={() => setAdChoice("no")}>
          Reject
        </button>
      </div>
    </div>
  );
}
