// The services catalogue: everything Loopital builds for other organisations,
// plus the two platforms we sell outside healthcare.
//
// One source of truth so the services page, the two platform pages, the
// footer and the structured data cannot drift apart. Copy lives here rather
// than inline in the pages because it is the part that gets edited most, and
// editing it should not mean reading JSX.

import { productAccent } from "../lib/brand";

export type ServiceGroupId = "build" | "understand" | "automate";

export interface ServiceLine {
  id: string;
  /** Which of the three families this belongs to on the services page. */
  group: ServiceGroupId;
  /** The name as a buyer would search for it. */
  name: string;
  /** One line, shown large. Says what you get, not what we do. */
  summary: string;
  /** A short paragraph. Two or three sentences, no more. */
  body: string;
  /** Four concrete capabilities. These are what make the row scannable. */
  capabilities: string[];
}

/**
 * The order matters: it runs from the work people recognise and ask for by
 * name down to the work they do not yet know to ask for. Someone scanning for
 * "mobile app" finds it first; by the time they reach agentic automation they
 * have read enough to know we are serious.
 */
export const services: ServiceLine[] = [
  {
    id: "mobile",
    group: "build",
    name: "Mobile app development",
    summary: "iOS and Android apps people keep on the home screen.",
    body:
      "Design, the app itself, the API behind it, store submission and the releases that follow. We ship our own apps to real users in Nigeria, so we build for the networks and the devices people actually have, not for a demo on office wifi.",
    capabilities: ["iOS and Android", "Works on a weak connection", "Push and in-app messaging", "Store release and updates"],
  },
  {
    id: "desktop",
    group: "build",
    name: "Desktop app development",
    summary: "Software for the machine on the desk, not just the browser tab.",
    body:
      "Windows, macOS and Linux applications for work that does not belong in a tab: front desks, clinical workstations, point of sale, kiosks, and back office tools that need local files, printers or hardware.",
    capabilities: ["Windows, macOS and Linux", "Printers and devices", "Works offline, syncs later", "Signed installers and auto update"],
  },
  {
    id: "games",
    group: "build",
    name: "Game development",
    summary: "Playable, finished games for phone and desktop.",
    body:
      "Concept through to a shipped build: gameplay, art direction, audio, monetisation and the store listing. Mobile and desktop titles, and the branded games and training simulations organisations use to teach something that a slide deck cannot.",
    capabilities: ["Mobile and desktop titles", "Gameplay, art and audio", "Branded games and simulations", "Store launch and live updates"],
  },
  {
    id: "web",
    group: "build",
    name: "Website development",
    summary: "Sites that load fast, get found, and convert.",
    body:
      "Marketing sites, online stores, portals and content platforms. Speed and search are designed in from the first line rather than added at the end, and your team gets a content setup they can run without calling us.",
    capabilities: ["Marketing sites and stores", "Technical SEO from day one", "Content tools your team runs", "Analytics and conversion tracking"],
  },
  {
    id: "data",
    group: "understand",
    name: "Data analysis",
    summary: "Turn what you already collect into answers.",
    body:
      "You are almost certainly sitting on the data that answers your hardest questions. We clean it, model it, and answer those questions properly, so the monthly number arrives on schedule instead of being rebuilt by hand the night before.",
    capabilities: ["Cleaning and modelling", "Scheduled reporting", "Forecasting and segmentation", "Operational and cost analysis"],
  },
  {
    id: "bi",
    group: "understand",
    name: "Business intelligence and audits",
    summary: "Dashboards leadership trusts, and an honest look at what you run today.",
    body:
      "The audit comes first. We go through your systems, data and processes and tell you plainly what works, what it is costing you and what to fix first. Then the warehouse, the pipelines and the dashboards that put the whole business on one screen.",
    capabilities: ["Technology and data audits", "Warehouse and pipelines", "Executive dashboards", "Metrics defined once, used everywhere"],
  },
  {
    id: "ai",
    group: "automate",
    name: "Artificial intelligence systems",
    summary: "Intelligence built into the work, not bolted on beside it.",
    body:
      "Document understanding, speech, vision, and search across your own knowledge, tuned on your data and deployed where your data is allowed to live. We have taken these into production under real constraints, including Nigerian language speech and deployments that cannot depend on the internet.",
    capabilities: ["Document and speech systems", "Search over your own knowledge", "Model tuning on your data", "On-premises and offline options"],
  },
  {
    id: "agents",
    group: "automate",
    name: "Agentic automation",
    summary: "Software that does the work, not just the dashboard about it.",
    body:
      "Agents that carry out real steps of a process: answering the inbox, qualifying leads, preparing documents, reconciling records, moving data between systems that were never meant to talk. We run parts of our own company this way, so the limits we describe are ones we have hit ourselves.",
    capabilities: ["Back office and inbox agents", "Connected to your systems", "Approval gates where they matter", "Full audit trail and monitoring"],
  },
  {
    // Not "platforms": the services page anchors its Beacon and Modus band at
    // #platforms, and two elements cannot share an id.
    id: "custom-platforms",
    group: "automate",
    name: "Custom platforms and integrations",
    summary: "One system where there were six spreadsheets.",
    body:
      "Operational platforms built around how you actually work, and the integration that connects what you already run: payments, identity, messaging, accounting, and partner or government APIs. Including the careful part, moving off the old system without losing anything.",
    capabilities: ["Bespoke operational platforms", "Payments and identity", "Partner and government APIs", "Migration off legacy systems"],
  },
];

/**
 * The three families the services page is built around.
 *
 * Nine equal rows is a list; three families is an argument. It also matches how
 * the work actually arrives: people come wanting a thing built, or wanting to
 * understand what they already have, or wanting something to stop being done by
 * hand. Each band gets its own layout so the page has a rhythm rather than one
 * repeated card nine times.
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
    title: "Things we build.",
    body:
      "Apps, sites and games, for the phone, the desktop and the browser. Shipped to a store or a server, then maintained like something people depend on, because they do.",
    image: "/media/engineer-code.jpg",
    imageAlt: "A software engineer writing code at a two screen desk",
    secondImage: "/media/game-player.jpg",
    secondImageAlt: "A player at a lit keyboard during a game",
  },
  {
    id: "understand",
    index: "02",
    title: "Things we make sense of.",
    body:
      "You are already collecting the data that answers your hardest questions. This is the work of getting it clean, getting it in one place, and putting it in front of the people who decide things.",
    image: "/media/analyst-charts.jpg",
    imageAlt: "An analyst reviewing performance charts in an office",
  },
  {
    id: "automate",
    index: "03",
    title: "Things we make run themselves.",
    body:
      "The part of the work that is rules, repetition and copying between systems. Software can hold all of it, and increasingly it can hold the judgement around it too.",
  },
];

export const servicesInGroup = (id: ServiceGroupId) => services.filter((s) => s.group === id);

export const serviceById = (id: string) => services.find((s) => s.id === id);

// ── How the work runs ───────────────────────────────────────────────────────

export const howWeWork = [
  {
    step: "01",
    title: "We scope it with you.",
    body: "A working session, then a written scope: what is in, what is out, what it costs and when it lands. You get that before anyone writes code, and it is what we are held to.",
  },
  {
    step: "02",
    title: "You see it running early.",
    body: "Work goes out in short cycles, each ending in something you can click. You change direction while changing direction is still cheap, which is the whole reason we work this way.",
  },
  {
    step: "03",
    title: "We hand it over properly.",
    body: "The code, the documentation, the accounts and a trained team. You own it outright. We stay on for support if you want that, and the system keeps running if you do not.",
  },
];

export const engagements = [
  {
    title: "Fixed scope project",
    body: "A defined build with a price and a date. Best when you know what you need and want certainty on both.",
  },
  {
    title: "Monthly retainer",
    body: "A standing share of our team for continuous work: new features, maintenance, support and the backlog that never ends.",
  },
  {
    title: "Embedded engineers",
    body: "Our people inside your team, in your tools and your standups, for the roles you cannot fill fast enough.",
  },
];

export const servicesFaq = [
  {
    q: "Do you only work with healthcare organisations?",
    a: "No. Healthcare is where our own products live, but this team builds for banks, schools, logistics, energy, government agencies and startups. The engineering is the same work.",
  },
  {
    q: "Can you work alongside a team we already have?",
    a: "Yes. We embed with in-house teams, review their code, take the module they cannot staff, or lead the build and hand it back. Whichever leaves your team stronger.",
  },
  {
    q: "Where is your team based?",
    a: "Loopital Limited is registered in Nigeria and works as a distributed team. We build for clients anywhere and work across time zones.",
  },
  {
    q: "What does a project cost?",
    a: "It depends on scope, and we quote before any work starts. Send a short description of what you need and we come back with a written scope and a price, at no charge.",
  },
  {
    q: "Who owns the code you write?",
    a: "You do, on delivery, unless we agree something else in writing. You get the repositories, the infrastructure accounts and the documentation with it.",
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

export const platforms: PlatformPage[] = [
  {
    id: "beacon",
    name: "Beacon",
    category: "Education management",
    tagline: "The operating system for schools and training institutions.",
    description:
      "Admissions, students, staff, classes, timetables, grades, fees and the messages that go home, in one platform. Built for schools, colleges and training institutions that are running the whole term out of a folder of spreadsheets.",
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
      "Assets, maintenance, work orders, service requests, vendors, compliance and space, across every building and site you run, from one platform. For estates, campuses, plants and anyone who gets the call when something breaks.",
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
