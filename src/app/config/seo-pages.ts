// Per-route SEO metadata for the company pages, looked up by pathname and
// rendered once in RootLayout. The site root belongs to the Loopital app, which
// carries its own metadata. Unknown paths (404s) default to noindex.

import { organizationLd, breadcrumbLd, personLd, faqLd, serviceCatalogLd, serviceLd, softwareApplicationLd } from "./structured-data";
import { servicePages } from "./service-pages";
import { services, servicesFaq, platformById } from "./services";
import { FOUNDER_IMAGE, FOUNDER_SOCIALS } from "./site";

export interface PageSeo {
  title: string;
  description: string;
  noindex?: boolean;
  /**
   * Also tell crawlers not to follow the links out of this page. Only worth
   * setting on a page that is deliberately off the site: a noindex page still
   * passes crawl signals through its links unless you say otherwise.
   */
  nofollow?: boolean;
  type?: "website" | "article";
  /** Optional per-page OG/Twitter image (absolute or site-relative). */
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const beacon = platformById("beacon");
const modus = platformById("modus");

export const pageSeo: Record<string, PageSeo> = {
  "/refund-policy": {
    title: "Refund Policy",
    description:
      "When Loopital refunds a payment, how long it takes, and the few cases we cannot. Covers care payments, duplicate charges and cancellations.",
    jsonLd: breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Refund Policy", path: "/refund-policy" },
    ]),
  },
  // The research questionnaire, and deliberately not part of the site any more.
  // It is a form we send named people to by link, never a page anyone should
  // land on from a search or find in the menu, so: no nav or footer link, no
  // breadcrumb (a BreadcrumbList is a request to be shown in results, which is
  // the opposite of what this page wants), noindex and nofollow, and a
  // Disallow in robots.txt.
  "/contribute": {
    noindex: true,
    nofollow: true,
    title: "Help Us Build Loopital",
    description:
      "Tell us how you get healthcare today, or how your hospital runs. A few minutes of answers shape what Loopital becomes.",
    image: "/media/care-ward.jpg",
  },
  "/services": {
    title: "Loopital Services, Software, AI and Data Teams for Hire",
    description:
      "Loopital builds mobile and desktop apps, games, websites, data and business intelligence systems, artificial intelligence and agentic automation for organisations in any industry.",
    image: "/media/office-focus.jpg",
    jsonLd: [
      serviceCatalogLd({
        path: "/services",
        name: "Loopital Services",
        description:
          "Software, data and artificial intelligence services built by the team behind the Loopital health platform.",
        // The page itself now carries two lines per service rather than a
        // paragraph. The structured data keeps both halves so the catalogue
        // stays as descriptive to a crawler as it ever was.
        services: services.map((s) => ({
          id: s.id,
          name: s.name,
          description: `${s.summary} ${s.detail}`,
        })),
      }),
      faqLd(servicesFaq),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  },
  "/services/beacon": {
    title: "Beacon, School and Education Management Software",
    description:
      "Beacon runs admissions, students, staff, timetables, grades, fees and parent communication for schools, colleges and training institutions, in one platform.",
    image: beacon.heroImage,
    jsonLd: [
      softwareApplicationLd({
        name: "Beacon",
        category: "BusinessApplication",
        description: beacon.description,
        path: "/services/beacon",
      }),
      faqLd(beacon.faq),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Beacon", path: "/services/beacon" },
      ]),
    ],
  },
  "/services/modus": {
    title: "Modus, Facility and Maintenance Management Software",
    description:
      "Modus runs assets, maintenance, work orders, service requests, vendors and compliance across every building and site you operate, from one platform.",
    image: modus.heroImage,
    jsonLd: [
      softwareApplicationLd({
        name: "Modus",
        category: "BusinessApplication",
        description: modus.description,
        path: "/services/modus",
      }),
      faqLd(modus.faq),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Modus", path: "/services/modus" },
      ]),
    ],
  },
  "/about": {
    title: "About Loopital, Health Technology Built in Nigeria",
    description:
      "Loopital is a Nigerian health technology company: the Loopital app for patients, Loopital OS, the healthcare ERP for hospitals, clinics, pharmacies and HMOs, and software services.",
    image: "/media/clinic-team.jpg",
    jsonLd: organizationLd,
  },
  "/insights": {
    title: "Health Tech News and Insights from Loopital",
    description:
      "News and engineering notes from the team building Loopital, one connected health record for patients and hospitals across Nigeria.",
  },
  "/contact": {
    title: "Contact Loopital",
    description:
      "Talk to the Loopital team about bringing your facility onto Loopital OS, a software project, partnerships, support or press. We reply within one business day.",
  },
  "/tuamene.bestgod": {
    title: "Tuamene Bestgod, Founder & CEO of Loopital",
    description:
      "Tuamene Bestgod is the founder and CEO of Loopital, building Loopital, connecting Nigeria's hospitals with a single patient health identity. Speaker, volunteer, and advocate for impact.",
    image: FOUNDER_IMAGE,
    jsonLd: [
      personLd({
        name: "Tuamene Bestgod",
        jobTitle: "Founder & CEO of Loopital",
        path: "/tuamene.bestgod",
        image: FOUNDER_IMAGE,
        description:
          "Founder and CEO of Loopital, a health technology company connecting hospitals and giving every patient a single health identity. Public speaker and volunteer across innovation, education, environment, climate, and healthcare.",
        alumniOf: "Rivers State University",
        homeLocation: "Rivers State, Nigeria",
        knowsAbout: ["Artificial Intelligence", "Software Engineering", "Healthcare Technology", "Leadership", "Public Policy", "Innovation"],
        sameAs: FOUNDER_SOCIALS.map((s) => s.href),
      }),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Tuamene Bestgod", path: "/tuamene.bestgod" },
      ]),
    ],
  },
  // The team onboarding portal. Internal, behind a login, and holding NDAs and
  // payroll data — indexing it would put a door to that in search results.
  "/onboarding": {
    title: "Team Onboarding",
    description: "Loopital team onboarding. Sign in to continue.",
    noindex: true,
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How Loopital collects, uses and protects your information, including the health data held in your Loopital record.",
  },
  "/terms": {
    title: "Terms of Service",
    description: "The terms governing use of Loopital's website and app.",
  },
};

// The nine service pages, one entry each, from the same list the pages render.
for (const p of servicePages) {
  const path = `/services/${p.slug}`;
  pageSeo[path] = {
    title: p.searchTitle,
    description: p.searchBody,
    image: p.image,
    jsonLd: [
      serviceLd({ name: p.searchTitle, description: p.searchBody, path, serviceType: p.title.replace(/\.$/, "") }),
      faqLd(p.faq),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: p.searchTitle, path },
      ]),
    ],
  };
}

const NOT_FOUND: PageSeo = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist.",
  noindex: true,
};

/** Resolve SEO config for a pathname; unknown paths get a noindex 404 default. */
export function getPageSeo(pathname: string): PageSeo {
  const key = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  if (pageSeo[key]) return pageSeo[key];
  return NOT_FOUND;
}
