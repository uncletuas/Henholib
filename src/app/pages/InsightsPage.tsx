import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { Band, PageHero } from "../components/os/Layout";

/**
 * News and notes, newest first.
 *
 * This page used to be four photographs with "Read more" buttons that went nowhere,
 * and filter buttons that did nothing. There are no long articles yet, so each entry is
 * the whole of what there is to say, set as a dated row, and the filter works.
 */
const POSTS = [
  {
    title: "HMS7 is now Loopital OS",
    category: "Product",
    date: "Dec 4, 2026",
    body: "Our system for hospitals, clinics, pharmacies, laboratories and HMOs has a new name and a new home at os.loopital.com, and a Windows desktop app that keeps a facility working through a network outage.",
    href: "https://os.loopital.com",
  },
  {
    title: "One product: Loopital",
    category: "Product",
    date: "Sep 16, 2026",
    body: "We are putting everything we have into one thing: a single health record for every Nigerian, and the network of hospitals, pharmacies and labs that uses it. Loopital now lives at loopital.com.",
    href: "/",
  },
  {
    title: "The future of hospital management software in Africa",
    category: "Insights",
    date: "May 15, 2026",
    body: "Health facilities across Africa still run on legacy systems or paper. Modern healthcare software can and should be within reach of every one of them, and that means free to join and built for the network that exists.",
  },
  {
    title: "How we approach product engineering",
    category: "Engineering",
    date: "Apr 20, 2026",
    body: "Software that organisations depend on needs a different mindset from software people try once. Reliability, performance and maintainability come first, because a hospital cannot wait for a fix.",
  },
  {
    title: "Why we are based in Port Harcourt",
    category: "Company",
    date: "Apr 8, 2026",
    body: "We are a technology company built from Nigeria, and Port Harcourt is where we build it. World-class software does not need to come from somewhere else.",
  },
];

const CATEGORIES = ["All", "Product", "Engineering", "Insights", "Company"];

export function InsightsPage() {
  const [cat, setCat] = useState("All");
  const shown = POSTS.filter((p) => cat === "All" || p.category === cat);

  return (
    <div>
      <PageHero title="News and notes." lede="What we are building, what changed, and what we have learned along the way." />

      <Band tone="ground">
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by topic">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={c === cat}
              onClick={() => setCat(c)}
              className={c === cat ? "os-btn os-btn-sm" : "os-btn-line os-btn-sm"}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="os-rows">
          {shown.map((p, i) => {
            const inner = (
              <div className="grid gap-3 py-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
                <div>
                  <p className="os-meta">{p.date}</p>
                  <p className="os-meta">{p.category}</p>
                </div>
                <div>
                  <h2 className="os-h3">
                    {p.title} {p.href && <span className="os-arrow">&rarr;</span>}
                  </h2>
                  <p className="os-body mt-3 max-w-[64ch]">{p.body}</p>
                </div>
              </div>
            );
            return (
              <Reveal key={p.title} delay={i * 0.04}>
                {p.href ? (
                  <a href={p.href} className="os-row os-row-link block">
                    {inner}
                  </a>
                ) : (
                  <div className="os-row">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </Band>
    </div>
  );
}
