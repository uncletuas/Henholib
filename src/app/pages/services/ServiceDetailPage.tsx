import { Link, useParams } from "react-router";
import { Reveal } from "../../components/Reveal";
import { Band, Faq, PageHero, Photo, Slab } from "../../components/os/Layout";
import { servicePageBySlug, servicePages } from "../../config/service-pages";
import { NotFoundPage } from "../NotFoundPage";

/**
 * /services/<slug>: one service, on a page of its own.
 *
 * Laid out like the services page it hangs off: the hero, one photograph, what you get
 * as ruled rows rather than cards, who it is for, the tools named, the questions, and the
 * dark slab that asks. Everything comes from `service-pages.ts`.
 */
export function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const page = servicePageBySlug(slug);
  if (!page) return <NotFoundPage />;

  const related = page.related
    .map((s) => servicePages.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageHero title={page.title} lede={page.lede}>
        <Link to={`/contact?topic=project`} className="os-btn">
          Tell us about your project
        </Link>
        <Link to="/services" className="os-btn-line">
          All services
        </Link>
      </PageHero>

      <Band>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <Reveal>
            <div className="space-y-5">
              {page.intro.map((p) => (
                <p key={p.slice(0, 24)} className="os-body max-w-[60ch] text-[17px]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Photo src={page.image} alt={page.imageAlt} ratio="4/3" />
          </Reveal>
        </div>
      </Band>

      <Band tone="ground">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <Reveal>
            <h2 className="os-h2 max-w-[12ch]">What you get.</h2>
          </Reveal>
          <div className="os-rows">
            {page.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.04}>
                <div className="os-row py-6">
                  <h3 className="os-h3">{d.title}</h3>
                  <p className="os-body mt-2 max-w-[60ch]">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      <Band>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="os-h3">Who usually asks for this.</h2>
            <p className="os-lede mt-5 max-w-[48ch] text-[16.5px]">{page.forWho}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="os-h3">What we build it with.</h2>
            <p className="os-lede mt-5 max-w-[48ch] text-[16.5px]">{page.stack.join(", ")}.</p>
            <p className="os-meta mt-6 max-w-[48ch]">
              Loopital is a software company based in Port Harcourt, Rivers State, working with clients in Lagos,
              Abuja, across Nigeria and abroad.
            </p>
          </Reveal>
        </div>
      </Band>

      <Band tone="ground">
        <Faq items={page.faq} />
      </Band>

      <Band>
        <Reveal>
          <h2 className="os-h2 max-w-[20ch]">Often asked for alongside it.</h2>
        </Reveal>
        <div className="mt-10" style={{ borderTop: "1px solid var(--os-rule)" }}>
          {related.map((r) => (
            <Link
              key={r.slug}
              to={`/services/${r.slug}`}
              className="os-row-link group flex items-center justify-between gap-4 py-5"
              style={{ borderBottom: "1px solid var(--os-rule)", color: "var(--os-heading)" }}
            >
              <span className="text-[17px] font-medium">{r.searchTitle}</span>
              <span aria-hidden className="os-arrow shrink-0">
                &rarr;
              </span>
            </Link>
          ))}
        </div>
      </Band>

      <Slab title="Tell us what you need built." lede="A paragraph is enough. We reply within one business day with questions, then a written scope and a price, at no charge.">
        <Link to="/contact?topic=project" className="os-btn">
          Start a project
        </Link>
      </Slab>
    </>
  );
}
