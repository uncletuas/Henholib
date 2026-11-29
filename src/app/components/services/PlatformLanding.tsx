import type { CSSProperties } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { colors, gradientBrand, tint } from "../../lib/brand";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import type { PlatformPage } from "../../config/services";

const label: CSSProperties = {
  fontSize: "11.5px",
  fontWeight: 600,
  letterSpacing: "0.14em",
};

const h2: CSSProperties = {
  fontSize: "clamp(1.7rem,3.2vw,2.6rem)",
  fontWeight: 800,
  color: colors.heading,
  letterSpacing: "-0.028em",
  lineHeight: 1.15,
};

const lede: CSSProperties = {
  color: colors.textSecondary,
  fontSize: "17px",
  lineHeight: 1.8,
};

function Frame({ src, alt, ratio = "4/3", lift = true }: { src: string; alt: string; ratio?: string; lift?: boolean }) {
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

/**
 * The shape both platform pages take.
 *
 * Beacon and Modus are sold to somebody who already knows the problem
 * intimately and is deciding whether we understand it too, so the page argues
 * before it lists: the idea band states the problem in their words, the three
 * steps say what changes on Monday, and the feature scope comes last, once
 * there is a reason to care what is in it. Both are pre-launch and the page
 * says so plainly rather than burying it, because a platform page that
 * pretends to be live and then asks for a demo is the thing that loses a lead.
 *
 * No icons. Photography, the accent rule and the product mark carry it.
 */
export function PlatformLanding({ platform, logo }: { platform: PlatformPage; logo: string }) {
  const p = platform;

  return (
    <div>
      {/* Hero */}
      <section style={{ background: colors.surfaceMuted, paddingTop: "56px" }}>
        <div className="max-w-7xl mx-auto px-6">
          <nav className="mb-10 flex items-center gap-2" style={{ fontSize: "13px", color: colors.textTertiary }}>
            <Link to="/services" className="transition-colors hover:text-black" style={{ color: colors.textSecondary }}>
              Services
            </Link>
            <span>/</span>
            <span style={{ color: colors.heading, fontWeight: 500 }}>{p.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-3 mb-8">
                <ImageWithFallback src={logo} alt="" className="h-11 w-11 object-contain" />
                <div>
                  <p
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: colors.heading,
                      letterSpacing: "-0.02em",
                      lineHeight: 1.2,
                    }}
                  >
                    {p.name}
                  </p>
                  <p style={{ ...label, color: p.accent }}>{p.category.toUpperCase()}</p>
                </div>
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.2rem,4.8vw,3.7rem)",
                  fontWeight: 800,
                  color: colors.heading,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.06,
                  marginBottom: "24px",
                }}
              >
                {p.headline}
              </h1>
              <p style={{ ...lede, fontSize: "18px", marginBottom: "36px" }}>{p.subhead}</p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/contact?topic=${p.id}`}
                  className="inline-flex items-center px-8 py-4 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: gradientBrand }}
                >
                  {p.ctaLabel}
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center px-8 py-4 text-[14px] font-semibold transition-colors hover:bg-white"
                  style={{ color: colors.heading, border: `1px solid ${colors.hairlineStrong}` }}
                >
                  All services
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <Frame src={p.heroImage} alt={p.heroImageAlt} ratio="4/3" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* The idea */}
      <section style={{ background: colors.surface, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="max-w-3xl"
          >
            <h2 style={{ ...h2, marginBottom: "22px" }}>{p.ideaTitle}</h2>
            <p style={{ ...lede, marginBottom: "32px" }}>{p.ideaBody}</p>
            <p
              style={{
                fontSize: "clamp(1.25rem,2.4vw,1.6rem)",
                fontWeight: 700,
                color: colors.heading,
                letterSpacing: "-0.025em",
                lineHeight: 1.35,
                paddingLeft: "22px",
                borderLeft: `3px solid ${p.accent}`,
              }}
            >
              {p.ideaPunch}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three steps */}
      <section style={{ background: colors.surfaceMuted, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {p.steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08 }}
                className="p-8"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.hairline}`,
                  borderTop: `2px solid ${tint(p.accent, 0.55)}`,
                }}
              >
                <p style={{ ...label, color: colors.textTertiary, marginBottom: "18px" }}>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: colors.heading,
                    letterSpacing: "-0.015em",
                    marginBottom: "10px",
                    lineHeight: 1.35,
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ color: colors.textSecondary, fontSize: "15px", lineHeight: 1.8 }}>{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Split */}
      <section style={{ background: colors.surface, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <h2 style={{ ...h2, marginBottom: "22px" }}>{p.splitTitle}</h2>
              <p style={{ ...lede, fontSize: "16.5px" }}>{p.splitBody}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <Frame src={p.splitImage} alt={p.splitImageAlt} ratio="4/3" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scope */}
      <section style={{ background: colors.surfaceMuted, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-5"
            >
              <h2 style={{ ...h2, marginBottom: "20px" }}>{p.scopeTitle}</h2>
              <p style={{ ...lede, fontSize: "16px" }}>{p.scopeBody}</p>
            </motion.div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
              {p.highlights.map((hl, i) => (
                <motion.div
                  key={hl}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.06 }}
                  className="p-6"
                  style={{
                    background: colors.surface,
                    border: `1px solid ${colors.hairline}`,
                    borderLeft: `2px solid ${tint(p.accent, 0.55)}`,
                  }}
                >
                  <p style={{ fontSize: "15.5px", fontWeight: 600, color: colors.heading, letterSpacing: "-0.01em" }}>
                    {hl}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Status note. No photograph: the page has used both of its frames by
          now, and repeating one to fill a panel is worse than an honest panel. */}
      <section style={{ background: colors.surface, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 lg:grid-cols-12"
            style={{ border: `1px solid ${colors.hairline}`, borderLeft: `3px solid ${p.accent}` }}
          >
            <div className="lg:col-span-12 p-10 lg:p-14 flex flex-col justify-center max-w-3xl" style={{ background: colors.surfaceMuted }}>
              <h2
                style={{
                  fontSize: "clamp(1.4rem,2.6vw,1.9rem)",
                  fontWeight: 800,
                  color: colors.heading,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.25,
                  marginBottom: "16px",
                }}
              >
                {p.noteTitle}
              </h2>
              <p style={{ ...lede, fontSize: "16px", marginBottom: "28px" }}>{p.noteBody}</p>
              <div>
                <Link
                  to={`/contact?topic=${p.id}`}
                  className="inline-flex items-center px-7 py-3.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: gradientBrand }}
                >
                  {p.ctaLabel}
                </Link>
              </div>
            </div>
          </motion.div>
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
              <h2 style={h2}>Questions about {p.name}.</h2>
            </motion.div>
            <div className="lg:col-span-8">
              {p.faq.map((f, i) => (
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
                marginBottom: "36px",
              }}
            >
              {p.closing}
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/contact?topic=${p.id}`}
                className="inline-flex items-center px-8 py-4 text-[14px] font-semibold transition-opacity hover:opacity-90"
                style={{ background: "#FFFFFF", color: colors.heading }}
              >
                {p.ctaLabel}
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-8 py-4 text-[14px] font-semibold"
                style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.45)" }}
              >
                See all services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
