import type { CSSProperties } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { colors, gradientBrand, tint } from "../lib/brand";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  serviceGroups,
  servicesInGroup,
  howWeWork,
  engagements,
  servicesFaq,
  platforms,
} from "../config/services";
import { CONTACT_EMAIL } from "../config/site";
import beaconLogo from "../../imports/edm73-logo.svg";
import modusLogo from "../../imports/modus-logo.svg";

const logoFor: Record<string, string> = { beacon: beaconLogo, modus: modusLogo };

const h1: CSSProperties = {
  fontSize: "clamp(2.3rem,5.4vw,4.2rem)",
  fontWeight: 800,
  color: colors.heading,
  letterSpacing: "-0.035em",
  lineHeight: 1.04,
};

const h2: CSSProperties = {
  fontSize: "clamp(1.8rem,3.6vw,2.9rem)",
  fontWeight: 800,
  color: colors.heading,
  letterSpacing: "-0.028em",
  lineHeight: 1.14,
};

const bandHeading: CSSProperties = {
  ...h2,
  fontSize: "clamp(1.6rem,3vw,2.3rem)",
};

const label: CSSProperties = {
  fontSize: "11.5px",
  fontWeight: 600,
  letterSpacing: "0.14em",
  color: colors.textTertiary,
};

const lede: CSSProperties = {
  color: colors.textSecondary,
  fontSize: "17px",
  lineHeight: 1.8,
};

/** Photography sits in a plain frame with a soft lift, never a rounded card. */
function Frame({
  src,
  alt,
  ratio = "4/3",
  lift = true,
}: {
  src: string;
  alt: string;
  ratio?: string;
  lift?: boolean;
}) {
  return (
    <div
      className="overflow-hidden w-full"
      style={{
        aspectRatio: ratio,
        background: colors.surfaceMuted,
        boxShadow: lift ? "0 24px 64px rgba(10,10,11,0.12)" : "none",
      }}
    >
      <ImageWithFallback src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}

/** One service, as it reads inside its family band. */
function ServiceEntry({
  id,
  name,
  summary,
  body,
  capabilities,
  onDark = false,
}: {
  id: string;
  name: string;
  summary: string;
  body: string;
  capabilities: string[];
  onDark?: boolean;
}) {
  const head = onDark ? "#FFFFFF" : colors.heading;
  const lead = onDark ? "#E4E4E7" : colors.text;
  const soft = onDark ? "#9CA3AF" : colors.textSecondary;
  const rule = onDark ? "rgba(255,255,255,0.14)" : colors.hairline;
  const chipBg = onDark ? "rgba(255,255,255,0.06)" : colors.surfaceMuted;

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="py-8"
      style={{ borderTop: `1px solid ${rule}`, scrollMarginTop: "96px" }}
    >
      <h3
        style={{
          fontSize: "clamp(1.15rem,1.8vw,1.4rem)",
          fontWeight: 700,
          color: head,
          letterSpacing: "-0.02em",
          lineHeight: 1.3,
          marginBottom: "8px",
        }}
      >
        {name}
      </h3>
      <p style={{ color: lead, fontSize: "15.5px", fontWeight: 500, lineHeight: 1.6, marginBottom: "12px" }}>
        {summary}
      </p>
      <p style={{ color: soft, fontSize: "15px", lineHeight: 1.8, marginBottom: "18px" }}>{body}</p>
      <ul className="flex flex-wrap gap-2">
        {capabilities.map((c) => (
          <li
            key={c}
            style={{
              fontSize: "12.5px",
              color: soft,
              padding: "6px 11px",
              background: chipBg,
              border: `1px solid ${rule}`,
            }}
          >
            {c}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/**
 * The services page.
 *
 * Built as bands rather than one repeated card: a hero that runs into a
 * full-bleed frame, three service families each with its own layout (text and
 * images swap sides, and the third goes dark), the two platforms as alternating
 * splits, then process, engagements, proof, questions and the close. No icons
 * anywhere. The only marks on the page are the two product logos, which are
 * identity rather than decoration, and photography does the rest of the work.
 */
export function ServicesPage() {
  const [build, understand, automate] = serviceGroups;

  return (
    <div>
      {/* Hero, running into a full-bleed frame that overlaps the next band. */}
      <section style={{ background: colors.surfaceMuted, paddingTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <p style={{ ...label, marginBottom: "22px" }}>LOOPITAL SERVICES</p>
            <h1 style={{ ...h1, marginBottom: "26px" }}>
              The engineering team behind Loopital, available to build yours.
            </h1>
            <p style={{ ...lede, fontSize: "19px", maxWidth: "700px" }}>
              Loopital builds and runs its own health platform in production, for real users, under real
              conditions. The same team builds software, data systems and artificial intelligence for
              organisations in any industry.
            </p>
            <div className="flex flex-wrap gap-3 mt-10 mb-16">
              <Link
                to="/contact?topic=project"
                className="inline-flex items-center px-8 py-4 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: gradientBrand }}
              >
                Start a project
              </Link>
              <a
                href="#what-we-build"
                className="inline-flex items-center px-8 py-4 text-[14px] font-semibold transition-colors hover:bg-white"
                style={{ color: colors.heading, border: `1px solid ${colors.hairlineStrong}` }}
              >
                See what we build
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-7xl mx-auto px-6"
          style={{ marginBottom: "-88px", position: "relative", zIndex: 1 }}
        >
          <Frame src="/media/team-lagos.jpg" alt="Two colleagues reviewing work together on a laptop" ratio="21/9" />
        </motion.div>
      </section>

      {/* Section opener */}
      <section
        id="what-we-build"
        style={{ background: colors.surface, padding: "152px 0 0", scrollMarginTop: "72px" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="max-w-3xl"
          >
            <p style={{ ...label, marginBottom: "18px" }}>WHAT WE BUILD</p>
            <h2 style={{ ...h2, marginBottom: "20px" }}>Nine disciplines, one team.</h2>
            <p style={lede}>
              Most of our work combines several of them. An app needs an API, a dashboard needs a warehouse,
              and an automation is only as good as the data under it. You brief one team, not five vendors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 01 Build: copy left, a pair of frames right */}
      <section style={{ background: colors.surface, padding: "64px 0 96px" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                className="mb-6"
              >
                <p style={{ ...label, marginBottom: "14px" }}>{build.index}</p>
                <h3 style={{ ...bandHeading, marginBottom: "16px" }}>{build.title}</h3>
                <p style={{ ...lede, fontSize: "16.5px", maxWidth: "620px" }}>{build.body}</p>
              </motion.div>
              {servicesInGroup("build").map((s) => (
                <ServiceEntry key={s.id} {...s} />
              ))}
              <div style={{ borderTop: `1px solid ${colors.hairline}` }} />
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="lg:sticky lg:top-28 flex flex-col gap-6"
              >
                <Frame src={build.image!} alt={build.imageAlt!} ratio="4/3" />
                <div className="w-full lg:w-3/4 lg:self-end">
                  <Frame src={build.secondImage!} alt={build.secondImageAlt!} ratio="3/4" lift={false} />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Understand: frame left, copy right, on the muted ground */}
      <section style={{ background: colors.surfaceMuted, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="lg:sticky lg:top-28"
              >
                <Frame src={understand.image!} alt={understand.imageAlt!} ratio="3/4" />
              </motion.div>
            </div>
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                className="mb-6"
              >
                <p style={{ ...label, marginBottom: "14px" }}>{understand.index}</p>
                <h3 style={{ ...bandHeading, marginBottom: "16px" }}>{understand.title}</h3>
                <p style={{ ...lede, fontSize: "16.5px", maxWidth: "620px" }}>{understand.body}</p>
              </motion.div>
              {servicesInGroup("understand").map((s) => (
                <ServiceEntry key={s.id} {...s} />
              ))}
              <div style={{ borderTop: `1px solid ${colors.hairline}` }} />
            </div>
          </div>
        </div>
      </section>

      {/* 03 Automate: the dark band. No photograph here on purpose. This is the
          part of the work with nothing to photograph, and a stock server rack
          would be decoration standing in for a claim. */}
      <section style={{ background: "#0A0A0B", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                className="lg:sticky lg:top-28"
              >
                <p style={{ ...label, color: "#6B7280", marginBottom: "14px" }}>{automate.index}</p>
                <h3
                  style={{
                    fontSize: "clamp(1.6rem,3vw,2.3rem)",
                    fontWeight: 800,
                    color: "#FFFFFF",
                    letterSpacing: "-0.028em",
                    lineHeight: 1.14,
                    marginBottom: "18px",
                  }}
                >
                  {automate.title}
                </h3>
                <p style={{ color: "#9CA3AF", fontSize: "16.5px", lineHeight: 1.8 }}>{automate.body}</p>
              </motion.div>
            </div>
            <div className="lg:col-span-7">
              {servicesInGroup("automate").map((s) => (
                <ServiceEntry key={s.id} {...s} onDark />
              ))}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.14)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Platforms, as alternating full-width splits */}
      <section id="platforms" style={{ background: colors.surface, padding: "96px 0 0", scrollMarginTop: "72px" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="max-w-3xl mb-16"
          >
            <p style={{ ...label, marginBottom: "18px" }}>PLATFORMS</p>
            <h2 style={{ ...h2, marginBottom: "20px" }}>Two of them are already built.</h2>
            <p style={lede}>
              Some problems are common enough that we built the system once, properly, rather than building it
              again for every client. If yours is one of these, you are buying a platform, not a project.
            </p>
          </motion.div>
        </div>

        {platforms.map((p, i) => {
          const flipped = i % 2 === 1;
          return (
            <div
              key={p.id}
              style={{
                background: flipped ? colors.surfaceMuted : colors.surface,
                padding: "72px 0",
                borderTop: `1px solid ${colors.hairline}`,
              }}
            >
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: flipped ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                    className={flipped ? "lg:order-2" : ""}
                  >
                    <Frame src={p.heroImage} alt={p.heroImageAlt} ratio="4/3" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    className={flipped ? "lg:order-1" : ""}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <ImageWithFallback src={logoFor[p.id]} alt="" className="h-9 w-9 object-contain" />
                      <div>
                        <p
                          style={{
                            fontSize: "19px",
                            fontWeight: 700,
                            color: colors.heading,
                            letterSpacing: "-0.02em",
                            lineHeight: 1.2,
                          }}
                        >
                          {p.name}
                        </p>
                        <p style={{ fontSize: "11.5px", fontWeight: 600, letterSpacing: "0.1em", color: p.accent }}>
                          {p.category.toUpperCase()}
                        </p>
                      </div>
                    </div>

                    <h3 style={{ ...bandHeading, marginBottom: "16px" }}>{p.tagline}</h3>
                    <p style={{ ...lede, fontSize: "16px", marginBottom: "24px" }}>{p.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {p.highlights.map((hl) => (
                        <div
                          key={hl}
                          className="px-4 py-3"
                          style={{
                            background: colors.surface,
                            border: `1px solid ${colors.hairline}`,
                            borderLeft: `2px solid ${tint(p.accent, 0.55)}`,
                          }}
                        >
                          <p
                            style={{
                              fontSize: "14px",
                              fontWeight: 600,
                              color: colors.heading,
                              letterSpacing: "-0.01em",
                            }}
                          >
                            {hl}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        to={p.path}
                        className="inline-flex items-center px-7 py-3.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ background: gradientBrand }}
                      >
                        Explore {p.name}
                      </Link>
                      <Link
                        to={`/contact?topic=${p.id}`}
                        className="inline-flex items-center px-7 py-3.5 text-[14px] font-semibold transition-colors hover:bg-white"
                        style={{ color: colors.heading, border: `1px solid ${colors.hairlineStrong}` }}
                      >
                        {p.ctaLabel}
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* How we work */}
      <section style={{ background: colors.surface, padding: "96px 0", borderTop: `1px solid ${colors.hairline}` }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <Frame src="/media/office-meeting.jpg" alt="Two colleagues scoping work at a whiteboard" ratio="3/2" />
              <div className="mt-8">
                <p style={{ ...label, marginBottom: "14px" }}>HOW WE WORK</p>
                <h2 style={{ ...bandHeading, marginBottom: "16px" }}>No surprises, in either direction.</h2>
                <p style={{ ...lede, fontSize: "16px" }}>
                  Most software projects fail quietly, somewhere between a vague brief and a demo nobody saw
                  coming. We work in a way that makes that difficult.
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              {howWeWork.map((w, i) => (
                <motion.div
                  key={w.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.08 }}
                  className="grid grid-cols-[auto_1fr] gap-6 sm:gap-8 py-8"
                  style={{ borderTop: `1px solid ${colors.hairline}` }}
                >
                  <p
                    style={{
                      fontSize: "clamp(1.7rem,3vw,2.4rem)",
                      fontWeight: 800,
                      color: colors.textTertiary,
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                      opacity: 0.45,
                    }}
                  >
                    {w.step}
                  </p>
                  <div>
                    <h3
                      style={{
                        fontSize: "19px",
                        fontWeight: 700,
                        color: colors.heading,
                        letterSpacing: "-0.015em",
                        marginBottom: "10px",
                      }}
                    >
                      {w.title}
                    </h3>
                    <p style={{ color: colors.textSecondary, fontSize: "15.5px", lineHeight: 1.8 }}>{w.body}</p>
                  </div>
                </motion.div>
              ))}
              <div style={{ borderTop: `1px solid ${colors.hairline}` }} />
            </div>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section style={{ background: colors.surfaceMuted, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="mb-14 max-w-2xl"
          >
            <p style={{ ...label, marginBottom: "18px" }}>WORKING TOGETHER</p>
            <h2 style={h2}>Three ways to bring us in.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagements.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08 }}
                className="p-8 flex flex-col"
                style={{ background: colors.surface, border: `1px solid ${colors.hairline}` }}
              >
                <p style={{ ...label, marginBottom: "20px" }}>{String(i + 1).padStart(2, "0")}</p>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: colors.heading,
                    marginBottom: "12px",
                    letterSpacing: "-0.015em",
                  }}
                >
                  {e.title}
                </h3>
                <p style={{ color: colors.textSecondary, fontSize: "15px", lineHeight: 1.8 }}>{e.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Loopital */}
      <section style={{ background: colors.surface, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <Frame src="/media/office-focus.jpg" alt="An engineer working through a problem at a laptop" ratio="4/5" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <p style={{ ...label, marginBottom: "18px" }}>WHY LOOPITAL</p>
              <h2 style={{ ...h2, marginBottom: "22px" }}>We are our own hardest client.</h2>
              <p style={{ ...lede, fontSize: "16px", marginBottom: "18px" }}>
                Loopital runs a live health platform: patient records, payments, messaging and emergency
                alerts, used by people who are not forgiving about downtime. Every constraint an agency
                usually learns on your project, we learned on ours first.
              </p>
              <p style={{ ...lede, fontSize: "16px", marginBottom: "32px" }}>
                That is the difference between a shop that builds software and a company that has to live in
                it afterwards. We build what we would be willing to operate.
              </p>
              <div className="flex flex-col">
                {[
                  "Production systems, not prototypes handed over at the demo",
                  "Built for African networks, devices and payment rails",
                  "Security, data protection and handover treated as part of the build",
                ].map((line) => (
                  <div key={line} className="py-4" style={{ borderTop: `1px solid ${colors.hairline}` }}>
                    <p style={{ color: colors.text, fontSize: "15.5px", lineHeight: 1.65 }}>{line}</p>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${colors.hairline}` }} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section style={{ background: colors.surfaceMuted, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-4 lg:sticky lg:top-28 self-start"
            >
              <p style={{ ...label, marginBottom: "18px" }}>QUESTIONS</p>
              <h2 style={bandHeading}>The ones we get asked first.</h2>
            </motion.div>
            <div className="lg:col-span-8">
              {servicesFaq.map((f, i) => (
                <motion.div
                  key={f.q}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.05 }}
                  className="py-7"
                  style={{ borderTop: `1px solid ${colors.hairline}` }}
                >
                  <h3
                    style={{
                      fontSize: "17px",
                      fontWeight: 700,
                      color: colors.heading,
                      marginBottom: "10px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {f.q}
                  </h3>
                  <p style={{ color: colors.textSecondary, fontSize: "15.5px", lineHeight: 1.8 }}>{f.a}</p>
                </motion.div>
              ))}
              <div style={{ borderTop: `1px solid ${colors.hairline}` }} />
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section style={{ background: "#06080F", padding: "104px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="max-w-3xl"
          >
            <h2
              style={{
                fontSize: "clamp(2rem,4.4vw,3.2rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                marginBottom: "22px",
              }}
            >
              Tell us what you need built.
            </h2>
            <p style={{ color: "#A1A1AA", fontSize: "17px", lineHeight: 1.8, marginBottom: "36px" }}>
              A paragraph is enough to start. We come back with questions, a written scope and a price, and
              none of that costs you anything.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact?topic=project"
                className="inline-flex items-center px-8 py-4 text-[14px] font-semibold transition-opacity hover:opacity-90"
                style={{ background: "#FFFFFF", color: colors.heading }}
              >
                Start a project
              </Link>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center px-8 py-4 text-[14px] font-semibold transition-colors"
                style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.45)" }}
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
