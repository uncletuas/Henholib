import { Link } from "react-router";
import { Reveal } from "../Reveal";
import { Band, Faq, Photo, Slab, Wrap } from "../os/Layout";
import type { PlatformPage } from "../../config/services";

/**
 * The shape both platform pages take, in the os.loopital.com vocabulary (December 2026).
 *
 * The page argues before it lists: the hero says what it is, the idea states the problem
 * in the buyer's own words with no picture to soften it, the rail says what changes on
 * Monday, one photograph shows the work, the scope is an index, the status is said
 * plainly, and the questions open in place. Both platforms are pre-launch and the page
 * says so rather than burying it.
 */
export function PlatformLanding({ platform, logo }: { platform: PlatformPage; logo: string }) {
  const p = platform;

  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="os-window">
        <Wrap className="pb-16 pt-14 lg:pb-24 lg:pt-20">
          <nav className="os-meta mb-10 flex items-center gap-2">
            <Link to="/services" className="hover:underline">
              Services
            </Link>
            <span>/</span>
            <span style={{ color: "var(--os-heading)" }}>{p.name}</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <img src={logo} alt="" className="h-10 w-10 object-contain" />
                <div>
                  <p className="text-[18px] font-bold tracking-tight" style={{ color: "var(--os-heading)" }}>
                    {p.name}
                  </p>
                  <p className="os-meta">{p.category}</p>
                </div>
              </div>
              <h1 className="os-h1 max-w-[14ch]">{p.headline}</h1>
              <p className="os-lede mt-6 max-w-[46ch]">{p.subhead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to={`/contact?topic=${p.id}`} className="os-btn">
                  {p.ctaLabel}
                </Link>
                <Link to="/services" className="os-btn-line">
                  All services
                </Link>
              </div>
            </div>
            <Photo src={p.heroImage} alt={p.heroImageAlt} ratio="4/3" />
          </div>
        </Wrap>
      </section>

      {/* ── The idea: text only, large ─────────────────────────────────── */}
      <Band tone="ground">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <Reveal>
            <h2 className="os-h2 max-w-[14ch]">{p.ideaTitle}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="os-lede max-w-[52ch]">{p.ideaBody}</p>
            <p className="os-h3 mt-8 max-w-[24ch]" style={{ fontFamily: "var(--font-display)" }}>{p.ideaPunch}</p>
          </Reveal>
        </div>
      </Band>

      {/* ── What changes: a rail ───────────────────────────────────────── */}
      <Band>
        <Reveal>
          <h2 className="os-h2 max-w-[18ch]">How it works.</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="os-rail mt-14">
            {p.steps.map((s) => (
              <div key={s.title} className="os-rail-step">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Band>

      {/* ── The work, with the one other photograph ────────────────────── */}
      <Band tone="ground">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <Photo src={p.splitImage} alt={p.splitImageAlt} ratio="4/3" />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="os-h2 max-w-[16ch]">{p.splitTitle}</h2>
            <p className="os-lede mt-6 max-w-[48ch]">{p.splitBody}</p>
          </Reveal>
        </div>
      </Band>

      {/* ── Scope: an index ────────────────────────────────────────────── */}
      <Band>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <Reveal>
            <h2 className="os-h2 max-w-[14ch]">{p.scopeTitle}</h2>
            <p className="os-body mt-5 max-w-[44ch]">{p.scopeBody}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <div>
              {p.highlights.map((h) => (
                <div key={h} className="os-index">
                  <span className="os-index-name">{h}</span>
                  <span className="os-index-note">Included</span>
                </div>
              ))}
            </div>
            <div className="mt-12 py-6" style={{ borderTop: "2px solid var(--os-heading)" }}>
              <h3 className="os-h4">{p.noteTitle}</h3>
              <p className="os-body mt-2 max-w-[56ch]">{p.noteBody}</p>
            </div>
          </Reveal>
        </div>
      </Band>

      <Band tone="ground">
        <Faq items={p.faq} />
      </Band>

      <Slab title={p.closing}>
        <Link to={`/contact?topic=${p.id}`} className="os-btn">
          {p.ctaLabel}
        </Link>
        <Link to="/services" className="os-btn-line">
          All services
        </Link>
      </Slab>
    </div>
  );
}
