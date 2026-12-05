import type { ReactNode } from "react";

/**
 * The building blocks every company page is laid out with, matching os.loopital.com:
 * one content width, generous vertical rhythm, and bands that separate by space and a
 * hairline rather than by tinted panels.
 */
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** The page's opening: a heading, one line under it, and the actions. */
export function PageHero({
  title,
  lede,
  children,
  focus,
}: {
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  /** `lat,lng` to send the map's lens to while the hero is on screen. */
  focus?: string;
}) {
  return (
    <section data-map-focus={focus} className="os-window">
      <Wrap className="pb-16 pt-20 lg:pb-24 lg:pt-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h1 className="os-h1">{title}</h1>
          <div className="lg:pb-3">
            {lede && <p className="os-lede max-w-[42ch]">{lede}</p>}
            {children && <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div>}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

/** A band. `tone="ground"` is the translucent step down the map reads through faintly. */
export function Band({
  children,
  tone = "plain",
  id,
  focus,
  className = "",
}: {
  children: ReactNode;
  tone?: "plain" | "ground" | "window";
  id?: string;
  focus?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-map-focus={focus}
      className={tone === "window" ? `os-window ${className}` : className}
      style={{
        background: tone === "ground" ? "var(--os-ground-2)" : "transparent",
        scrollMarginTop: "88px",
      }}
    >
      <Wrap className="py-20 lg:py-28">{children}</Wrap>
    </section>
  );
}

/** The dark slab that closes a page. */
export function Slab({ title, lede, children }: { title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <section className="on-slab text-white" style={{ background: "var(--os-slab)" }}>
      <Wrap className="py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <h2 className="os-h2 max-w-[18ch]">{title}</h2>
            {lede && <p className="os-lede mt-6 max-w-[46ch]">{lede}</p>}
          </div>
          {children && <div className="flex flex-wrap items-center gap-3 lg:justify-end">{children}</div>}
        </div>
      </Wrap>
    </section>
  );
}

/** Questions that open in place. */
export function Faq({ title = "Questions people ask.", items }: { title?: string; items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
      <h2 className="os-h2 max-w-[12ch]">{title}</h2>
      <div style={{ borderTop: "1px solid var(--os-rule)" }}>
        {items.map((f) => (
          <details key={f.q} className="os-faq" style={{ borderBottom: "1px solid var(--os-rule)" }}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5">
              <h3 className="os-h4">{f.q}</h3>
              <span aria-hidden className="os-faq-mark shrink-0 text-[22px] leading-none" style={{ color: "var(--os-heading)" }}>
                +
              </span>
            </summary>
            <p className="os-body max-w-[62ch] pb-6">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** A photograph in the square frame with the soft lift. */
export function Photo({ src, alt, ratio = "4/3", className = "" }: { src: string; alt: string; ratio?: string; className?: string }) {
  return (
    <div className={`os-frame ${className}`} style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full" />
    </div>
  );
}
