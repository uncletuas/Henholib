import { useEffect, useState } from "react";
import { askLater, linkDevice, mayAsk, pushKey, turnOn } from "../lib/push";

/** The Loopital app lives at this same address, and asks its own people itself. */
const signedIn = () => {
  try {
    return !!localStorage.getItem("hh_patient_token");
  } catch {
    return false;
  }
};

/** Asks once whether we may send notifications, after the advert question has been answered. */
export function NotifyVisitors() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (navigator.webdriver || signedIn()) return;
    let over = false;
    let t: ReturnType<typeof setTimeout>;
    void linkDevice("app", null);
    const look = async () => {
      if (over || !mayAsk()) return;
      if (document.hidden || document.querySelector('[aria-label="Advert cookies"],[role="dialog"]')) return void (t = setTimeout(look, 4_000));
      if ((await pushKey()) && !over) setShow(true);
    };
    t = setTimeout(look, 15_000);
    return () => {
      over = true;
      clearTimeout(t);
    };
  }, []);

  if (!show) return null;
  return (
    <div
      role="region"
      aria-label="Notifications"
      className="fixed inset-x-3 bottom-3 z-[90] p-4 sm:right-auto sm:w-[360px]"
      style={{ background: "#FFFFFF", border: "1px solid var(--os-hairline, #E5E7EB)", boxShadow: "0 12px 40px rgba(0,0,0,0.16)" }}
    >
      <p className="text-[16px] font-semibold" style={{ color: "var(--os-heading)" }}>Turn on notifications</p>
      <p className="mt-1 text-[14px] leading-snug" style={{ color: "var(--os-heading)" }}>We will tell you about free health outreaches and what is new on Loopital. Not often.</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="flex-1 px-4 py-2.5 text-[14px] font-semibold text-white"
          style={{ background: "#0B0B0C" }}
          onClick={() => {
            setShow(false);
            void turnOn("app", () => null);
          }}
        >
          Turn on
        </button>
        <button
          type="button"
          className="flex-1 px-4 py-2.5 text-[14px] font-semibold"
          style={{ border: "1px solid var(--os-hairline, #E5E7EB)", color: "var(--os-heading)" }}
          onClick={() => {
            askLater();
            setShow(false);
          }}
        >
          Not now
        </button>
      </div>
    </div>
  );
}
