// The services catalogue: everything Loopital builds for other organisations,
// plus the two platforms we sell outside healthcare.
//
// One source of truth so the services page, the two platform pages, the
// footer and the structured data cannot drift apart. Copy lives here rather
// than inline in the pages because it is the part that gets edited most, and
// editing it should not mean reading JSX.
//
// Length is a constraint, not a style note. A stranger landing here is scanning
// for the one thing they came for, and nine services each carrying a paragraph
// is a wall they will not read. Every service gets a plain name, one line that
// says what you get, and one sentence of substance. That is the whole budget.
// Anything longer belongs on a page of its own, the way Beacon and Modus have.

import { productAccent } from "../lib/brand";

export type ServiceGroupId = "build" | "data" | "automate";

export interface ServiceLine {
  id: string;
  /** Which of the three families this belongs to on the services page. */
  group: ServiceGroupId;
  /** The name a buyer would search for, in plain words. */
  name: string;
  /** One line, shown first. Says what you get, not what we do. */
  summary: string;
  /** One sentence of substance. Not two. */
  detail: string;
}

/**
 * Grouped by what the work is, then ordered inside each group by how often it
 * is the reason somebody came.
 *
 * Game development sits last in its family rather than third because it is the
 * most specialised thing here, and custom platforms sits just above it because
 * it is the thing people describe rather than name.
 */
export const services: ServiceLine[] = [
  {
    id: "mobile",
    group: "build",
    name: "Mobile apps",
    summary: "iOS and Android apps people keep on the home screen.",
    detail:
      "Design, the app, the API behind it, store release and the updates after, built for the networks and devices people actually have.",
  },
  {
    id: "web",
    group: "build",
    name: "Websites and web apps",
    summary: "Sites that load fast, get found and convert.",
    detail:
      "Marketing sites, online stores, portals and content platforms, with speed and search designed in from the first line rather than added at the end.",
  },
  {
    id: "desktop",
    group: "build",
    name: "Desktop apps",
    summary: "Software for the machine on the desk, not just the browser tab.",
    detail:
      "Windows, macOS and Linux tools for front desks, clinical workstations, point of sale and anything that needs local files, printers or hardware.",
  },
  {
    // Not "platforms": the services page anchors its Beacon and Modus band at
    // #platforms, and two elements cannot share an id.
    id: "custom-platforms",
    group: "build",
    name: "Custom platforms and integrations",
    summary: "One system where there were six spreadsheets.",
    detail:
      "Operational software built around how you actually work, connected to the payments, identity, messaging and government systems you already depend on.",
  },
  {
    id: "games",
    group: "build",
    name: "Game development",
    summary: "Playable, finished games for phone and desktop.",
    detail:
      "Gameplay, art, audio and the store launch, including the branded games and training simulations that teach what a slide deck cannot.",
  },
  {
    id: "data",
    group: "data",
    name: "Data analysis",
    summary: "Turn what you already collect into answers.",
    detail:
      "We clean it, model it and answer your hardest questions properly, so the monthly number arrives on schedule instead of being rebuilt by hand the night before.",
  },
  {
    id: "bi",
    group: "data",
    name: "Business intelligence and audits",
    summary: "Dashboards leadership trusts, and an honest look at what you run today.",
    detail:
      "The audit comes first and tells you plainly what to fix and what it is costing you, then comes the warehouse, the pipelines and the dashboards.",
  },
  {
    id: "ai",
    group: "automate",
    name: "Artificial intelligence systems",
    summary: "Intelligence built into the work, not bolted on beside it.",
    detail:
      "Document understanding, speech, vision and search across your own knowledge, deployed where your data is allowed to live, including with no internet at all.",
  },
  {
    id: "agents",
    group: "automate",
    name: "Agentic automation",
    summary: "Software that does the work, not just the dashboard about it.",
    detail:
      "Agents that answer the inbox, qualify leads, prepare documents and reconcile records, with approval gates where they matter and a full audit trail.",
  },
];

/**
 * The three families the services page is built around.
 *
 * Nine equal rows is a list; three families is an argument. The names are
 * deliberately plain nouns rather than the clever verb phrases that were here
 * before: "Things we make sense of" reads well to somebody who already knows
 * what we do, and means nothing to the stranger this page is for.
 */
export interface ServiceGroup {
  id: ServiceGroupId;
  /** The number shown alongside the band. */
  index: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
  /** A second, smaller frame, where one image cannot carry the whole family. */
  secondImage?: string;
  secondImageAlt?: string;
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: "build",
    index: "01",
    title: "Apps, sites and platforms",
    body:
      "Software with a face, for the phone, the desktop and the browser. Shipped to a store or a server, then maintained like something people depend on.",
    image: "/media/engineer-code.jpg",
    imageAlt: "A software engineer writing code at a two screen desk",
    secondImage: "/media/game-player.jpg",
    secondImageAlt: "A player at a lit keyboard during a game",
  },
  {
    id: "data",
    index: "02",
    title: "Data and business intelligence",
    body:
      "Getting the data you already collect clean, in one place, and in front of the people who decide things.",
    image: "/media/analyst-charts.jpg",
    imageAlt: "An analyst reviewing performance charts in an office",
  },
  {
    id: "automate",
    index: "03",
    title: "AI and automation",
    body:
      "The part of the work that is rules, repetition and copying between systems, and increasingly the judgement around it too.",
  },
];

export const servicesInGroup = (id: ServiceGroupId) => services.filter((s) => s.group === id);

export const serviceById = (id: string) => services.find((s) => s.id === id);

// ── How the work runs ───────────────────────────────────────────────────────

export const howWeWork = [
  {
    step: "01",
    title: "We scope it with you.",
    body: "A working session, then a written scope: what is in, what it costs and when it lands, before anyone writes code.",
  },
  {
    step: "02",
    title: "You see it running early.",
    body: "Work ships in short cycles, each ending in something you can click, so you change direction while that is still cheap.",
  },
  {
    step: "03",
    title: "We hand it over properly.",
    body: "The code, the accounts, the documentation and a trained team. You own it outright, and it keeps running without us.",
  },
];

export const engagements = [
  {
    title: "Fixed scope project",
    body: "A defined build with a price and a date, for when you know what you need and want certainty on both.",
  },
  {
    title: "Monthly retainer",
    body: "A standing share of our team for continuous work: features, maintenance, support and the backlog that never ends.",
  },
  {
    title: "Embedded engineers",
    body: "Our people inside your team, in your tools and your standups, for the roles you cannot fill fast enough.",
  },
];

export const servicesFaq = [
  {
    q: "Do you only work with healthcare organisations?",
    a: "No. Healthcare is where our own products live, but this team builds for banks, schools, logistics, energy, government agencies and startups. Loopital Limited is registered in Nigeria, works as a distributed team and takes clients anywhere.",
  },
  {
    q: "What does a project cost?",
    a: "It depends on scope, and we quote before any work starts. Send a paragraph describing what you need and we come back with a written scope and a price, at no charge.",
  },
  {
    q: "Can you work alongside a team we already have?",
    a: "Yes. We embed with in-house teams, review their code, take the module they cannot staff, or lead the build and hand it back. Whichever leaves your team stronger.",
  },
  {
    q: "Who owns the code you write?",
    a: "You do, on delivery, unless we agree otherwise in writing. The repositories, the infrastructure accounts and the documentation come with it.",
  },
  {
    q: "Do you maintain what you build?",
    a: "Yes, on a support agreement. It is optional, and nothing we build is designed to stop working without us.",
  },
];

// ── The two platforms ───────────────────────────────────────────────────────

export interface PlatformPage {
  id: "beacon" | "modus";
  name: string;
  category: string;
  tagline: string;
  /** Card and overview description. */
  description: string;
  accent: string;
  path: string;
  highlights: string[];
  /** Hero and split photography. */
  heroImage: string;
  heroImageAlt: string;
  splitImage: string;
  splitImageAlt: string;
  /** The page itself. */
  headline: string;
  subhead: string;
  ideaTitle: string;
  ideaBody: string;
  ideaPunch: string;
  steps: { title: string; body: string }[];
  splitTitle: string;
  splitBody: string;
  scopeTitle: string;
  scopeBody: string;
  noteTitle: string;
  noteBody: string;
  ctaLabel: string;
  closing: string;
  faq: { q: string; a: string }[];
}

/**
 * A platform of ours that lives on its own domain.
 *
 * Loopital OS is the healthcare one. It is not a `PlatformPage`, because that type
 * carries everything a dedicated page on THIS site needs (the idea, the steps, the
 * split, the FAQ) and Loopital OS has a whole site of its own at os.loopital.com with
 * all of that on it. Duplicating a shortened version here would be a second copy of the
 * argument to keep in step, and the one that ranks would be the wrong one.
 *
 * So this is the short form: enough for the band on the services page, and a link out.
 */
export interface ExternalPlatform {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  accent: string;
  /** Absolute, because it leaves this site. */
  href: string;
  heroImage: string;
  heroImageAlt: string;
  ctaLabel: string;
}

export const externalPlatforms: ExternalPlatform[] = [
  {
    id: "loopital-os",
    name: "Loopital OS",
    category: "Health operations",
    tagline: "The operating system for a health business.",
    description:
      "One record for every department, the billing and the HMO claim that come off it, and the patients who keep coming back. For hospitals, clinics, pharmacies, laboratories and the HMOs and employers alongside them. Free for ever to join.",
    accent: productAccent.os,
    href: "https://os.loopital.com",
    heroImage: "/media/clinic-team.jpg",
    heroImageAlt: "A clinical team on a hospital ward in Nigeria",
    ctaLabel: "Talk to us",
  },
];

export const platforms: PlatformPage[] = [
  {
    id: "beacon",
    name: "Beacon",
    category: "Education management",
    tagline: "The operating system for schools and training institutions.",
    description:
      "Admissions, students, staff, classes, timetables, grades, fees and the messages that go home, in one platform. For schools and colleges running the whole term out of a folder of spreadsheets.",
    accent: productAccent.edm73,
    path: "/services/beacon",
    highlights: ["Admissions and enrolment", "Students and staff", "Grades and timetables", "Fees and communication"],
    heroImage: "/media/school-students.jpg",
    heroImageAlt: "Secondary school students in uniform between classes",
    splitImage: "/media/school-study.jpg",
    splitImageAlt: "Students working together over their books in class",
    headline: "One system for the whole school.",
    subhead:
      "Admissions, students, staff, timetables, grades, fees and messages home. All of it in one place, all of it talking to itself.",
    ideaTitle: "Six spreadsheets is not a system.",
    ideaBody:
      "Admissions in one file, fees in another, results in a third, and a group chat for parents. Every one of them is somebody's job to keep in step, and the day they disagree is the day a parent notices first.",
    ideaPunch: "One record per student. Everything hangs off it.",
    steps: [
      { title: "Bring your school across.", body: "Students, staff, classes and your fee structure, loaded before you start." },
      { title: "Run the term.", body: "Admissions, attendance, timetables, grades and fees, from one place." },
      { title: "Keep parents in the loop.", body: "Results, invoices and announcements go home automatically, on the record." },
    ],
    splitTitle: "The term runs itself, mostly.",
    splitBody:
      "Registration opens and closes on schedule. Fee reminders go out without anybody writing them. Results reach parents the day they are approved. The work that used to be twenty people remembering becomes the system doing it.",
    scopeTitle: "For schools, colleges and training institutions.",
    scopeBody:
      "Admissions and enrolment, student and staff records, classes and timetables, grades and transcripts, fees and receipts, and communication home. Built for institutions run by people with far too much to do.",
    noteTitle: "Beacon is opening soon.",
    noteBody:
      "We are onboarding institutions one at a time so each rollout is done properly. Ask for a demo and we will walk you through it using your own admissions and fee structure.",
    ctaLabel: "Request a Beacon demo",
    closing: "Give the school one system to trust.",
    faq: [
      {
        q: "Can Beacon handle our fee structure?",
        a: "Yes. Termly or sessional fees, per-class amounts, discounts, siblings, scholarships and part payments. We set it up with your real structure during the demo rather than a sample one.",
      },
      {
        q: "Do parents need an app?",
        a: "No. Results, invoices and announcements reach parents the way they already receive things. A parent portal is there for those who want it.",
      },
      {
        q: "We already have years of student records. Can they come across?",
        a: "Yes. Bringing existing students, staff, classes and balances across is part of onboarding, and it happens before you start using the system rather than after.",
      },
    ],
  },
  {
    id: "modus",
    name: "Modus",
    category: "Facility management",
    tagline: "Every facility, fully under control.",
    description:
      "Assets, maintenance, work orders, service requests, vendors, compliance and space, across every building you run, from one platform. For estates, campuses, plants and anyone who gets the call when something breaks.",
    accent: productAccent.fms13,
    path: "/services/modus",
    highlights: ["Assets and maintenance", "Work orders and requests", "Vendors and contracts", "Compliance and safety"],
    heroImage: "/media/tower-lagos.jpg",
    heroImageAlt: "An office tower in Lagos",
    splitImage: "/media/facility-engineer.jpg",
    splitImageAlt: "A field engineer working on building equipment",
    headline: "Every building, under control.",
    subhead:
      "Assets, maintenance, work orders, vendors and compliance across every site you run. One register, one queue, one record.",
    ideaTitle: "Facilities work is reactive. It does not have to be.",
    ideaBody:
      "A generator fails, someone calls someone, a contractor comes out, and none of it is written down anywhere the next person will find. So the same fault gets diagnosed three times by three people.",
    ideaPunch: "Log it once. Everyone after you knows.",
    steps: [
      { title: "Put everything in the register.", body: "Every asset across every site, with what it is and when it was last touched." },
      { title: "Work goes in a queue.", body: "Requests and faults become work orders with an owner, so nothing sits in an inbox." },
      { title: "The history stays.", body: "What was done, by whom, at what cost. The next person is not starting from scratch." },
    ],
    splitTitle: "Planned beats reactive, every time.",
    splitBody:
      "Modus turns maintenance from a run of emergencies into a schedule. Inspections and certificates surface before they lapse, contractors are tracked against the jobs they did, and you can finally see what a building costs to run.",
    scopeTitle: "For the people who keep buildings running.",
    scopeBody:
      "Assets and maintenance, work orders and service requests, vendors and contracts, compliance and safety, and space across every site. Whether that is one office or forty.",
    noteTitle: "Modus is not open to everyone yet.",
    noteBody:
      "We are finishing it properly before handing it to teams who depend on it. Ask for early access and we will bring you in as we open the next group.",
    ctaLabel: "Ask about early access",
    closing: "Stop firefighting. Start running the estate.",
    faq: [
      {
        q: "Does Modus work across more than one site?",
        a: "That is the point of it. Assets, work orders and costs are grouped by site, and you can look at one building or the whole estate without exporting anything.",
      },
      {
        q: "Can technicians use it in the field?",
        a: "Yes. Work orders, checklists and photos work from a phone, including where the signal is poor, and sync when the connection comes back.",
      },
      {
        q: "What about vendors and contractors?",
        a: "They are tracked against the jobs they did, the time they took and what they charged, so renewal conversations are based on a record rather than a memory.",
      },
    ],
  },
];

export const platformById = (id: "beacon" | "modus") => platforms.find((p) => p.id === id)!;
