import { Link } from "react-router";
import { Reveal } from "../components/Reveal";
import { Band, PageHero, Photo, Slab } from "../components/os/Layout";

/**
 * About Loopital.
 *
 * Laid out the way os.loopital.com is (December 2026): a short hero over the map, then
 * sections that each take a different form, so the page has structure instead of a
 * photograph beside a paragraph, repeated. One photograph, where people are the point.
 *
 * The copy used to describe "a global technology company that develops software
 * products, artificial intelligence solutions, enterprise platforms..." which is true
 * of a thousand companies and told nobody what Loopital actually makes. It now says it.
 */

/** What we make, and who for. Three, compared side by side, so typographic cards. */
const MAKE = [
  {
    title: "The Loopital app",
    who: "For patients",
    body: "Find care near you, ask Tina, book and pay, and carry one health record from facility to facility.",
    points: ["Tina, the health assistant", "Verified facilities near you", "One Loopital ID and record"],
    href: "/",
    app: true,
    go: "Open the app",
  },
  {
    title: "Loopital OS",
    who: "For health organisations",
    body: "The healthcare ERP that hospitals, clinics, pharmacies, laboratories, HMOs and employers run on.",
    points: ["Every department on one record", "Billing and HMO claims", "Works offline on Windows"],
    href: "https://os.loopital.com",
    app: true,
    go: "Visit Loopital OS",
  },
  {
    title: "Loopital Services",
    who: "For any organisation",
    body: "The team that builds all of this, building software, data and AI systems for others.",
    points: ["Apps, sites and platforms", "Data and business intelligence", "AI and automation"],
    href: "/services",
    app: false,
    go: "See our services",
  },
];

/** What we hold ourselves to. Each one is a decision visible in the products. */
const PRINCIPLES = [
  {
    title: "The record belongs to the patient.",
    body: "A Loopital record follows the person, not the building. Any facility on the network can open it when they arrive, and nobody else can.",
  },
  {
    title: "Joining the network is free, for ever.",
    body: "Records, visits, payments, insurance cover and emergency dispatch cost a facility nothing. Care should never wait on an invoice.",
  },
  {
    title: "Built for the network that exists.",
    body: "Slow lines, outages and shared computers are the normal case here, so the software keeps working through them and catches up when the connection returns.",
  },
  {
    title: "Every view is on the record.",
    body: "Staff see only what their job needs, and each time a record is opened, it is logged with the person and the time.",
  },
];

export function AboutPage() {
  return (
    <div>
      <PageHero
        focus="4.82,7.03"
        title="We are building the network care runs on."
        lede="Loopital Limited is a Nigerian technology company. We connect patients and the organisations that care for them, on one record that works everywhere."
      >
        <a href="/" className="os-btn">
          Open Loopital
        </a>
        <Link to="/contact" className="os-btn-line">
          Talk to us
        </Link>
      </PageHero>

      {/* ── What we make: three, compared ─────────────────────────────── */}
      <Band>
        <Reveal>
          <h2 className="os-h2 max-w-[20ch]">Three things, one network.</h2>
        </Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {MAKE.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              {m.app ? (
                <a href={m.href} className="os-card os-row-link">
                  <Card m={m} />
                </a>
              ) : (
                <Link to={m.href} className="os-card os-row-link">
                  <Card m={m} />
                </Link>
              )}
            </Reveal>
          ))}
        </div>
      </Band>

      {/* ── Why: plain text beside the one photograph ─────────────────── */}
      <Band tone="ground">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <h2 className="os-h2 max-w-[16ch]">A patient's history should not live in a folder.</h2>
            <p className="os-lede mt-6 max-w-[48ch]">
              Today it is spread across every facility a person has ever visited: a card here, a file there, a system
              that talks to nothing. Each new hospital starts from scratch, and the patient pays for the same test twice.
            </p>
            <p className="os-lede mt-4 max-w-[48ch]">
              We are fixing both sides at once. Patients carry one record in the Loopital app. Facilities run on
              Loopital OS, which reads and writes that record. Between them, care can finally pick up where it left off.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo src="/media/clinic-team.jpg" alt="A clinical team on a hospital ward in Nigeria" ratio="4/3" />
          </Reveal>
        </div>
      </Band>

      {/* ── Principles: numbered rows ──────────────────────────────────── */}
      <Band>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <Reveal>
            <h2 className="os-h2 max-w-[12ch]">What we hold ourselves to.</h2>
          </Reveal>
          <div className="os-rows">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="os-row grid gap-2 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="os-meta pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="os-h4">{p.title}</h3>
                    <p className="os-body mt-2 max-w-[56ch]">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      {/* ── Where: a window onto the map, lens on Port Harcourt ────────── */}
      <Band tone="window" focus="4.82,7.03">
        <div className="min-h-[46vh] lg:flex lg:items-center">
          <Reveal>
            <h2 className="os-h2 max-w-[14ch]">Built in Port Harcourt, for Africa.</h2>
            <p className="os-lede mt-6 max-w-[40ch]">
              We are a distributed team headquartered in Nigeria. Facilities join the network in Nigeria today, and
              everything we build is made to cross borders with the patient.
            </p>
          </Reveal>
        </div>
      </Band>

      <Slab
        title="Build it with us."
        lede="Bring your facility onto the network, partner with us, or have the team behind Loopital build what you need."
      >
        <Link to="/contact" className="os-btn">
          Contact us
        </Link>
        <a href="https://os.loopital.com/register" className="os-btn-line">
          Register a facility
        </a>
      </Slab>
    </div>
  );
}

function Card({ m }: { m: (typeof MAKE)[number] }) {
  return (
    <>
      <p className="os-meta">{m.who}</p>
      <h3 className="mt-2">{m.title}</h3>
      <p>{m.body}</p>
      <ul>
        {m.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <span className="os-card-go inline-flex items-center gap-2">
        {m.go} <span className="os-arrow">&rarr;</span>
      </span>
    </>
  );
}
