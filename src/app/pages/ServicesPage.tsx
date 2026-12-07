import { Link } from "react-router";
import { Reveal } from "../components/Reveal";
import { Band, Faq, PageHero, Slab } from "../components/os/Layout";
import {
  serviceGroups,
  servicesInGroup,
  howWeWork,
  engagements,
  servicesFaq,
  platforms,
  externalPlatforms,
} from "../config/services";
import { CONTACT_EMAIL } from "../config/site";
import { servicePageById } from "../config/service-pages";

/** The page of its own that each service now has. */
const servicePath = (id: string) => `/services/${servicePageById(id)?.slug ?? ""}`;

/**
 * The services page, laid out the way os.loopital.com is (December 2026).
 *
 * Each section takes a different form, because it does a different job:
 *   - the index: all nine services on one screen, each a link to its row;
 *   - the three families: a heading on the left, ruled rows on the right;
 *   - the products we already run: picture tiles, the whole tile a link;
 *   - how the work runs: a rail, then the three ways to engage as typographic cards;
 *   - proof, as plain text with no picture; questions that open in place; the slab.
 * Photographs only on the product tiles, where they say what each product is for.
 */
export function ServicesPage() {
  return (
    <div>
      <PageHero
        title="The team behind Loopital, available to build yours."
        lede="We run a health network in production for real patients and facilities. The same team builds software, data systems and AI for any industry."
      >
        <Link to="/contact?topic=project" className="os-btn">
          Start a project
        </Link>
        <a href="#what-we-do" className="os-btn-line">
          See what we build
        </a>
      </PageHero>

      {/* ── The index ─────────────────────────────────────────────────── */}
      <Band id="what-we-do" tone="ground">
        <Reveal>
          <h2 className="os-h2 max-w-[18ch]">Nine services, three kinds of work.</h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {serviceGroups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.06}>
              <a href={`#${g.id}`} className="os-meta block pb-3 hover:underline">
                {g.index} &nbsp;{g.title}
              </a>
              <div>
                {servicesInGroup(g.id).map((s) => (
                  <Link key={s.id} to={servicePath(s.id)} className="os-index os-row-link">
                    <span className="os-index-name">{s.name}</span>
                    <span className="os-arrow os-index-note">&rarr;</span>
                  </Link>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ── The three families ─────────────────────────────────────────── */}
      {serviceGroups.map((g) => (
        <Band key={g.id} id={g.id}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="os-meta">{g.index}</p>
                <h2 className="os-h2 mt-2 max-w-[12ch]">{g.title}</h2>
                <p className="os-body mt-5 max-w-[40ch]">{g.body}</p>
              </div>
            </Reveal>
            <div className="os-rows">
              {servicesInGroup(g.id).map((s, i) => (
                <Reveal key={s.id} delay={i * 0.04}>
                  <div id={s.id} className="os-row py-7" style={{ scrollMarginTop: "104px" }}>
                    <h3 className="os-h3">{s.name}</h3>
                    <p className="mt-3 text-[16.5px] font-medium leading-relaxed" style={{ color: "var(--os-heading)" }}>
                      {s.summary}
                    </p>
                    <p className="os-body mt-2 max-w-[60ch]">{s.detail}</p>
                    <Link to={servicePath(s.id)} className="os-row-link mt-4 inline-flex items-center gap-2 text-[15px] font-semibold" style={{ color: "var(--os-heading)" }}>
                      More on {s.name.toLowerCase()} <span aria-hidden className="os-arrow">&rarr;</span>
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Band>
      ))}

      {/* ── What we already run: picture tiles ─────────────────────────── */}
      <Band id="platforms" tone="ground">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <Reveal>
            <h2 className="os-h2 max-w-[16ch]">Three of them are already built.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="os-lede max-w-[42ch]">
              Our own platforms, for healthcare, schools and buildings. If one fits, you start from a running system
              rather than a blank page.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {externalPlatforms.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <a href={p.href} className="os-tile os-row-link">
                <div className="os-tile-media">
                  <img src={p.heroImage} alt={p.heroImageAlt} loading="lazy" className="absolute inset-0 h-full w-full" />
                </div>
                <p className="os-meta mt-5">{p.category}</p>
                <h3 style={{ marginTop: 6 }}>
                  {p.name} <span className="os-arrow">&rarr;</span>
                </h3>
                <p>{p.tagline}</p>
              </a>
            </Reveal>
          ))}
          {platforms.map((p, i) => (
            <Reveal key={p.id} delay={(i + 1) * 0.08}>
              <Link to={p.path} className="os-tile os-row-link">
                <div className="os-tile-media">
                  <img src={p.heroImage} alt={p.heroImageAlt} loading="lazy" className="absolute inset-0 h-full w-full" />
                </div>
                <p className="os-meta mt-5">{p.category}</p>
                <h3 style={{ marginTop: 6 }}>
                  {p.name} <span className="os-arrow">&rarr;</span>
                </h3>
                <p>{p.tagline}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ── How the work runs: a rail, then the ways to engage ─────────── */}
      <Band>
        <Reveal>
          <h2 className="os-h2 max-w-[18ch]">No surprises, in either direction.</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="os-rail mt-14">
            {howWeWork.map((s) => (
              <div key={s.step} className="os-rail-step">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="mt-20 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {engagements.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06}>
              <div className="os-card">
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ── Proof: plain text, no picture ──────────────────────────────── */}
      <Band tone="ground">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <Reveal>
            <h2 className="os-h2 max-w-[12ch]">We are our own hardest client.</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="os-lede max-w-[54ch]">
              Loopital runs a live health network: patient records, payments, video consultations and emergency alerts,
              used by people who do not forgive downtime. Every lesson an agency usually learns on your project, we
              learned on ours first.
            </p>
            <div className="os-rows mt-8">
              {[
                "Production systems, not prototypes handed over at the demo",
                "Built for African networks, devices and payment rails",
                "Security, data protection and a proper handover are part of the build",
              ].map((line) => (
                <p key={line} className="os-row py-4 text-[15.5px]" style={{ color: "var(--os-heading)" }}>
                  {line}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Band>

      <Band>
        <Faq title="The ones we get asked first." items={servicesFaq} />
      </Band>

      <Slab
        title="Tell us what you need built."
        lede="A paragraph is enough to start. We come back with questions, a written scope and a price, and none of that costs you anything."
      >
        <Link to="/contact?topic=project" className="os-btn">
          Start a project
        </Link>
        <a href={`mailto:${CONTACT_EMAIL}`} className="os-btn-line">
          {CONTACT_EMAIL}
        </a>
      </Slab>
    </div>
  );
}
