// A page of its own for each of the nine services.
//
// The services page lists all nine in two lines each, which is right for somebody
// scanning and useless to a search engine: one page about nine things ranks for none of
// them. Somebody typing "mobile app development company in Nigeria" wants a page about
// exactly that, so each service gets one, with the words people actually search for in
// its title, its heading and its first paragraph.
//
// Copy rules, the same as everywhere on the site: plain words, no long dashes, nothing
// claimed that we have not done. Every page names where we are (Port Harcourt) and who
// we work with (Lagos, Abuja, the rest of Nigeria and abroad), because "in Nigeria" and
// "in Port Harcourt" are how most of these searches end.

export interface ServicePage {
  /** The `services` id this page expands. */
  id: string;
  /** The address, under /services. Written the way people search, not the way we talk. */
  slug: string;
  /** <title>, before " | Loopital". Keep under 50 characters. */
  searchTitle: string;
  /** Meta description, 120 to 160 characters. */
  searchBody: string;
  /** The heading on the page. */
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  /** Two short paragraphs: what it is and why it goes wrong elsewhere. */
  intro: string[];
  /** What a client actually receives. */
  deliverables: { title: string; body: string }[];
  /** Who usually asks for this, in one paragraph. */
  forWho: string;
  /** The tools, named, because technical buyers search for them. */
  stack: string[];
  faq: { q: string; a: string }[];
  /** Other service slugs worth reading next. */
  related: string[];
}

export const servicePages: ServicePage[] = [
  {
    id: "mobile",
    slug: "mobile-app-development",
    searchTitle: "Mobile App Development Company in Nigeria",
    searchBody:
      "Loopital designs and builds iOS and Android apps in Nigeria, from Port Harcourt for clients in Lagos, Abuja and abroad. Design, API, store release and support.",
    title: "Mobile app development in Nigeria.",
    lede: "iOS and Android apps that people keep on the home screen, built by the team that ships the Loopital app.",
    image: "/media/loopital-app-home.jpg",
    imageAlt: "The home screen of the Loopital app on a phone",
    intro: [
      "We design, build and release mobile apps for iOS and Android, with the server and the admin dashboard behind them. We are a Nigerian team based in Port Harcourt, and we build for organisations in Lagos, Abuja, across Nigeria and abroad.",
      "Most apps that fail here fail on the network, not the idea. They assume fast data and a new phone, and they break on a two year old Android in a weak signal area. Ours are built and tested for the phones and connections people actually have, with offline storage where the work cannot wait for a signal.",
    ],
    deliverables: [
      { title: "Product and interface design", body: "Screens your users understand on first open, designed and tested before any code is written." },
      { title: "iOS and Android apps", body: "One codebase in React Native or Flutter where it fits, native Swift or Kotlin where it does not." },
      { title: "The backend and API", body: "Accounts, payments, notifications and the data behind the app, hosted where you choose." },
      { title: "Payments and identity", body: "Paystack and Flutterwave, bank transfer, wallets, BVN and NIN checks, and SMS or WhatsApp one time codes." },
      { title: "Store release", body: "Google Play and the App Store, including the review process, listings and screenshots." },
      { title: "Support after launch", body: "Crash monitoring, updates for new OS versions, and the next set of features." },
    ],
    forWho:
      "Banks and fintechs, logistics and delivery companies, hospitals and HMOs, schools, retailers and founders with a first product to prove. If your customers or staff live on their phones, this is usually where the work starts.",
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Node.js", "PostgreSQL", "Firebase", "Paystack", "Flutterwave"],
    faq: [
      {
        q: "How much does it cost to build a mobile app in Nigeria?",
        a: "It depends on what the app has to do. A focused first version with accounts, a few core screens and payments costs far less than a marketplace with three kinds of user. We send a written scope and a fixed price after one working session, at no charge.",
      },
      {
        q: "How long does a mobile app take to build?",
        a: "A first version that real users can install usually takes eight to fourteen weeks. You see it running on your own phone within the first few weeks, not at the end.",
      },
      {
        q: "Do you build for both iOS and Android?",
        a: "Yes, usually from one codebase so both get every feature at the same time. Where an app needs deep access to the phone's hardware we build natively instead.",
      },
      {
        q: "Will the app work with poor internet?",
        a: "If the work needs it, yes. We store data on the phone and sync when the connection returns, the way the Loopital OS app keeps a clinic working through an outage.",
      },
    ],
    related: ["website-development", "custom-software-development", "game-development"],
  },
  {
    id: "web",
    slug: "website-development",
    searchTitle: "Website Design and Development in Nigeria",
    searchBody:
      "Website design and web app development in Port Harcourt, Lagos and across Nigeria. Fast business websites, online stores and portals, built to rank on Google.",
    title: "Website design and development in Nigeria.",
    lede: "Business websites, online stores, portals and web apps that load fast, get found on Google and turn visitors into enquiries.",
    image: "/media/engineer-code.jpg",
    imageAlt: "A software engineer writing code at a two screen desk",
    intro: [
      "We design and build websites and web applications for businesses, schools, hospitals and public bodies, from our base in Port Harcourt for clients in Lagos, Abuja and the rest of Nigeria.",
      "A website is not finished when it looks right. It is finished when it loads in under three seconds on a phone, when Google can read every page, and when the people who arrive can find the one thing they came for. We build that in from the first line rather than adding it at the end.",
    ],
    deliverables: [
      { title: "Business and corporate websites", body: "The site that explains what you do, with pages written for the searches your customers make." },
      { title: "Online stores", body: "Product catalogues, carts and checkout with Paystack or Flutterwave, and the stock behind them." },
      { title: "Portals and web apps", body: "Customer accounts, staff dashboards, booking systems and anything else that lives in a browser." },
      { title: "Search engine optimisation", body: "Clean structure, real page content, structured data, sitemaps and the Search Console set up and verified." },
      { title: "Content management", body: "Pages and posts your own team can edit without calling a developer." },
      { title: "Hosting and care", body: "Secure hosting, backups, certificates and updates, so the site keeps working after launch." },
    ],
    forWho:
      "Companies whose current site is slow, out of date or never shows up in search; businesses selling online for the first time; and organisations that need a portal for customers, members, students or staff.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "WordPress", "Tailwind CSS", "Paystack"],
    faq: [
      {
        q: "How much does a website cost in Nigeria?",
        a: "A business website with a handful of pages costs far less than an online store or a portal with accounts. We quote a fixed price after a short conversation about what the site has to do, and the quote is free.",
      },
      {
        q: "Will my website rank on Google?",
        a: "We build every site so Google can read it fully: real content on every page, fast loading, proper titles and structured data. Ranking also depends on your content and the links you earn over time, and we tell you plainly what that takes.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes. We set up an editor so your team can change text, images and posts without touching code.",
      },
      {
        q: "Do you redesign existing websites?",
        a: "Yes. We keep the addresses that already rank, redirect the ones that change, and move your content across so you do not lose the search traffic you have.",
      },
    ],
    related: ["mobile-app-development", "custom-software-development", "business-intelligence"],
  },
  {
    id: "desktop",
    slug: "desktop-app-development",
    searchTitle: "Desktop Application Development in Nigeria",
    searchBody:
      "Windows, macOS and Linux desktop software built in Nigeria: point of sale, front desk and offline tools that keep working through power and internet outages.",
    title: "Desktop application development.",
    lede: "Software for the computer on the desk: point of sale, front desk, workstation and offline tools that keep working when the internet does not.",
    image: "/media/support-desk.jpg",
    imageAlt: "A support desk with staff working at desktop computers",
    intro: [
      "We build desktop applications for Windows, macOS and Linux, for work that needs printers, scanners, cash drawers or other hardware, or that cannot stop when the connection drops. Our own Loopital OS desktop app runs hospital front desks this way.",
      "In Nigeria the internet and the power both go. A browser tab that loses its connection loses the queue. A properly built desktop app keeps working, stores what is done locally, and syncs to the server in the right order when the line comes back.",
    ],
    deliverables: [
      { title: "Windows, macOS and Linux apps", body: "Installed software with a signed installer and automatic updates." },
      { title: "Offline first operation", body: "Local storage and an ordered sync, so nothing is typed twice after an outage." },
      { title: "Hardware integration", body: "Receipt and label printers, barcode scanners, card readers, cash drawers and scales." },
      { title: "Point of sale systems", body: "Tills for shops, pharmacies, restaurants and service counters, connected to stock and accounts." },
      { title: "Sync with your server", body: "The desktop app and your web or mobile apps share one set of data." },
      { title: "Rollout and support", body: "Installation across branches, staff training and updates pushed without a site visit." },
    ],
    forWho:
      "Retailers, pharmacies, hospitals, banks and branch networks with counters and workstations; factories and warehouses; and any team whose work cannot wait for the internet.",
    stack: ["Electron", "Tauri", ".NET", "SQLite", "React", "Node.js"],
    faq: [
      {
        q: "Why build a desktop app instead of a website?",
        a: "When the work needs hardware, has to keep going offline, or runs all day on the same machine. A desktop app can print to a receipt printer, read a scanner and keep its data through an outage, which a browser tab cannot do reliably.",
      },
      {
        q: "Will it work without internet?",
        a: "Yes, that is usually the reason for building one. Work is saved on the machine and sent to the server when the connection returns.",
      },
      {
        q: "Can you build a point of sale system for us?",
        a: "Yes. Sales, receipts, stock, shifts and end of day reports, connected to your accounts and working across branches.",
      },
    ],
    related: ["custom-software-development", "mobile-app-development", "website-development"],
  },
  {
    id: "custom-platforms",
    slug: "custom-software-development",
    searchTitle: "Custom Software Development Company in Nigeria",
    searchBody:
      "Custom software, ERP and integrations built in Nigeria around how your organisation works, connected to payments, identity, messaging and government systems.",
    title: "Custom software development in Nigeria.",
    lede: "One system where there were six spreadsheets: operational software built around how your organisation actually works.",
    image: "/media/office-meeting.jpg",
    imageAlt: "A team meeting around a table in an office",
    intro: [
      "We build custom software for organisations whose work does not fit an off the shelf product: internal platforms, ERPs, workflow systems and the integrations that connect them. We are a Nigerian software company based in Port Harcourt, working with clients in Lagos, Abuja and beyond.",
      "We have built this kind of system for ourselves several times over. Loopital OS runs hospitals, HMOs and employers on one platform; Beacon runs schools; Modus runs buildings. The same team builds yours.",
    ],
    deliverables: [
      { title: "Discovery and design", body: "We map how the work flows today, where it breaks, and what the system has to do." },
      { title: "Internal platforms and ERPs", body: "Operations, finance, inventory, HR and approvals in one system with one set of records." },
      { title: "Integrations", body: "Paystack, Flutterwave, banks, NIN and BVN verification, SMS and WhatsApp, accounting software and government portals." },
      { title: "Data migration", body: "Your spreadsheets and old systems brought across cleanly before you switch over." },
      { title: "Security and audit", body: "Role based access, audit trails and data held where your regulator expects it." },
      { title: "Handover and support", body: "Code, documentation and a trained team. You own it outright." },
    ],
    forWho:
      "Organisations running on spreadsheets and WhatsApp groups, companies whose software does not talk to each other, and public bodies digitising a paper process.",
    stack: ["TypeScript", "Node.js", "NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker", "REST and FHIR APIs"],
    faq: [
      {
        q: "Should we build custom software or buy a product?",
        a: "Buy when a product does what you need. Build when your process is the thing that sets you apart, or when the products you have tried force you into workarounds. We will tell you honestly which one you need, even if the answer is not us.",
      },
      {
        q: "Can you connect our existing systems?",
        a: "Yes. Most of our work involves connecting payments, identity checks, messaging, accounting and government systems so data is entered once.",
      },
      {
        q: "Who owns the software?",
        a: "You do, on delivery: the code, the infrastructure accounts and the documentation.",
      },
      {
        q: "Do you build ERP systems?",
        a: "Yes, tailored to how your organisation runs. Loopital OS, our healthcare ERP, is one we built and run ourselves.",
      },
    ],
    related: ["website-development", "ai-automation", "business-intelligence"],
  },
  {
    id: "games",
    slug: "game-development",
    searchTitle: "Game Development Company in Nigeria",
    searchBody:
      "Mobile and desktop game development in Nigeria: gameplay, art, audio and store launch, plus branded games and training simulations for companies and schools.",
    title: "Game development in Nigeria.",
    lede: "Playable, finished games for phone and desktop, and the branded games and simulations that teach what a slide deck cannot.",
    image: "/media/game-player.jpg",
    imageAlt: "A player at a lit keyboard during a game",
    intro: [
      "We develop games for mobile and desktop: the design, the gameplay, the art and audio, and the launch on the app stores and Steam. We are a Nigerian studio team based in Port Harcourt, working with clients across Nigeria and abroad.",
      "Alongside entertainment games we build games with a job to do: branded games for marketing campaigns, learning games for schools, and training simulations for staff, where practising a situation teaches more than reading about it.",
    ],
    deliverables: [
      { title: "Game design", body: "The core loop, the levels and the progression, prototyped and played early." },
      { title: "Mobile and desktop games", body: "Android, iOS, Windows and Mac, built in Unity or Godot." },
      { title: "Art, animation and audio", body: "Characters, worlds and sound with an identity of their own." },
      { title: "Branded and advergames", body: "Games that carry a brand or a campaign and are worth playing for their own sake." },
      { title: "Training simulations", body: "Scenarios for safety, customer service, health and education that staff and students learn by doing." },
      { title: "Launch and live updates", body: "Store listings, analytics, in app purchases or ads, and updates after release." },
    ],
    forWho:
      "Studios and founders with a game to finish, brands running a campaign, schools and edtech companies, and organisations training staff on situations that are expensive or dangerous to practise for real.",
    stack: ["Unity", "Godot", "C#", "Blender", "WebGL", "Google Play", "App Store", "Steam"],
    faq: [
      {
        q: "Do you make games for companies and brands?",
        a: "Yes. Branded games, campaign games and training simulations are a large part of game work for organisations, and we scope them around what the player should come away knowing or feeling.",
      },
      {
        q: "Which platforms do you build games for?",
        a: "Android, iOS, Windows and Mac, and the web where a game needs to open from a link.",
      },
      {
        q: "Can you finish a game another team started?",
        a: "Often, yes. We review the project first and tell you honestly what it needs.",
      },
    ],
    related: ["mobile-app-development", "artificial-intelligence", "website-development"],
  },
  {
    id: "data",
    slug: "data-analytics",
    searchTitle: "Data Analytics Services in Nigeria",
    searchBody:
      "Data analysis for Nigerian organisations: clean your data, model it and answer your hard questions, with monthly reporting that arrives on schedule.",
    title: "Data analytics services.",
    lede: "Turn what you already collect into answers: cleaned, modelled and reported, so the monthly number is not rebuilt by hand the night before.",
    image: "/media/analyst-charts.jpg",
    imageAlt: "An analyst reviewing performance charts in an office",
    intro: [
      "We help organisations make sense of the data they already have: sales, operations, customers, patients, students or field data. We clean it, join it up, model it and answer the questions leadership is actually asking. Based in Port Harcourt, we work with clients in Lagos, Abuja and across Nigeria.",
      "Most organisations do not lack data. They have it in five spreadsheets that disagree, collected by people who were never told what it was for. The first job is making it trustworthy; the answers come after.",
    ],
    deliverables: [
      { title: "Data cleaning and preparation", body: "Duplicates removed, formats fixed and sources joined, with every step written down." },
      { title: "Analysis and modelling", body: "Trends, segments, forecasts and the statistical work behind a decision." },
      { title: "Survey and field data", body: "Design, collection and analysis for research, monitoring and evaluation." },
      { title: "Automated reporting", body: "The weekly and monthly reports produced by the system, not by a person at midnight." },
      { title: "Plain language findings", body: "What the numbers mean and what to do about them, written for the people who decide." },
    ],
    forWho:
      "Companies preparing board and investor reports, NGOs reporting to funders, health organisations, schools and public bodies with data they have collected and never used.",
    stack: ["Python", "SQL", "PostgreSQL", "R", "Excel", "Power BI", "Looker Studio"],
    faq: [
      {
        q: "What does a data analysis project involve?",
        a: "We start with the questions you need answered, then look at what data you have. Cleaning and joining usually takes the most time. You get the answers, the method, and a repeatable way to run it again.",
      },
      {
        q: "Our data is in spreadsheets. Is that a problem?",
        a: "No. That is where most organisations start, and turning spreadsheets into something reliable is part of the work.",
      },
      {
        q: "Can you analyse survey and field data for funders?",
        a: "Yes, including monitoring and evaluation reporting for NGOs and development programmes.",
      },
    ],
    related: ["business-intelligence", "artificial-intelligence", "ai-automation"],
  },
  {
    id: "bi",
    slug: "business-intelligence",
    searchTitle: "Business Intelligence Consulting in Nigeria",
    searchBody:
      "Business intelligence and systems audits in Nigeria: an honest look at what you run, then the data warehouse, pipelines and dashboards leadership can trust.",
    title: "Business intelligence and audits.",
    lede: "Dashboards leadership trusts, and an honest look at the systems and data you run today.",
    image: "/media/office-focus.jpg",
    imageAlt: "A professional working with focus at an office desk",
    intro: [
      "We set up business intelligence for organisations that want to see the business as it is, every day, instead of waiting for a report. Every engagement starts with an audit of your systems and data, and ends with dashboards your leadership reads and believes. We are based in Port Harcourt and work with clients in Lagos, Abuja and across Nigeria.",
      "The audit comes first because a dashboard built on bad data is worse than none: it is confidently wrong. We tell you plainly what to fix, what it is costing you, and what to leave alone.",
    ],
    deliverables: [
      { title: "Systems and data audit", body: "What you run, how it connects, where the numbers disagree and what that costs." },
      { title: "Data warehouse", body: "One place where the numbers from every system meet, kept up to date automatically." },
      { title: "Data pipelines", body: "Scheduled, monitored jobs that move data from your systems into the warehouse." },
      { title: "Dashboards", body: "Power BI, Looker Studio or a custom dashboard, designed around the decisions people make." },
      { title: "Definitions everyone agrees on", body: "What counts as revenue, an active customer or a completed job, written down once." },
    ],
    forWho:
      "Leadership teams running on monthly spreadsheets, companies with several systems that never agree, and organisations about to buy software that want an independent view first.",
    stack: ["Power BI", "Looker Studio", "Metabase", "PostgreSQL", "BigQuery", "dbt", "Python"],
    faq: [
      {
        q: "What is a business intelligence audit?",
        a: "A structured review of the systems you run and the data they produce: where it lives, how reliable it is, and what decisions it can support. You get a written report with priorities and costs.",
      },
      {
        q: "Which dashboard tools do you use?",
        a: "Power BI, Looker Studio and Metabase most often, or a custom dashboard inside your own software. We pick what your team can maintain.",
      },
      {
        q: "How long before we have dashboards?",
        a: "The audit takes two to four weeks. The first dashboards usually follow within a month after that, then we add to them.",
      },
    ],
    related: ["data-analytics", "custom-software-development", "ai-automation"],
  },
  {
    id: "ai",
    slug: "artificial-intelligence",
    searchTitle: "AI Development Company in Nigeria",
    searchBody:
      "AI development in Nigeria: document understanding, speech in Nigerian languages, vision and search over your own knowledge, deployed where your data may live.",
    title: "Artificial intelligence systems.",
    lede: "Intelligence built into the work, not bolted on beside it: documents, speech, vision and search over your own knowledge.",
    image: "/media/doctor-tablet.jpg",
    imageAlt: "A doctor reading a tablet computer",
    intro: [
      "We build artificial intelligence into the systems organisations already use: reading and checking documents, transcribing and speaking Nigerian languages, recognising what is in images, and answering questions from your own policies and records. We are a Nigerian AI team based in Port Harcourt, working with clients in Lagos, Abuja and beyond.",
      "We have done this in one of the hardest settings there is. Loopital's own products use speech recognition and synthesis in Nigerian languages and document AI for health, and we have built them to run where data is not allowed to leave the building, including with no internet at all.",
    ],
    deliverables: [
      { title: "Document understanding", body: "Forms, invoices, claims and reports read, checked and entered into your systems automatically." },
      { title: "Speech and Nigerian languages", body: "Transcription and voice in English, Pidgin, Yoruba, Igbo and Hausa, for call centres and field work." },
      { title: "Search over your own knowledge", body: "Staff ask a question and get an answer drawn from your documents, with the source shown." },
      { title: "Vision", body: "Recognising products, documents, damage or defects in photographs and video." },
      { title: "Private and on site deployment", body: "Models run in your cloud, your data centre or offline, where your regulator requires it." },
    ],
    forWho:
      "Banks, insurers and HMOs processing documents at volume, hospitals and health programmes, customer service teams, and any organisation with knowledge locked in files nobody can search.",
    stack: ["Python", "PyTorch", "Claude and other large language models", "Whisper", "Retrieval and vector search", "On premise GPU deployment"],
    faq: [
      {
        q: "Can AI work with Nigerian languages?",
        a: "Yes. We have built speech recognition and synthesis for Nigerian languages into our own products, and we apply the same work for clients.",
      },
      {
        q: "Does our data have to leave Nigeria?",
        a: "No. We can deploy models in a Nigerian data centre, in your own premises, or fully offline, when your regulator or your policy requires it.",
      },
      {
        q: "Where should we start with AI?",
        a: "With one task that is repetitive, high volume and easy to check, such as reading a standard form. We prove it there, measure it, then widen it.",
      },
    ],
    related: ["ai-automation", "data-analytics", "custom-software-development"],
  },
  {
    id: "agents",
    slug: "ai-automation",
    searchTitle: "AI Agents and Business Automation in Nigeria",
    searchBody:
      "AI agents and business process automation in Nigeria: agents that answer the inbox, qualify leads, prepare documents and reconcile records, with approvals.",
    title: "AI agents and business automation.",
    lede: "Software that does the work, not just the dashboard about it, with an approval step wherever one matters.",
    image: "/media/team-lagos.jpg",
    imageAlt: "A team working together in an office in Lagos",
    intro: [
      "We build AI agents and automations that take on real work: answering customer messages on WhatsApp and email, qualifying and following up leads, preparing documents, reconciling payments against records, and moving data between systems. We are based in Port Harcourt and work with clients in Lagos, Abuja and across Nigeria.",
      "We run agents in our own business every day, including the one that works our sales pipeline. What we learned is that the agent is the easy part. The hard part is the guard rails: knowing which actions need a person to approve them, keeping a record of everything it did, and stopping it cleanly when it is unsure.",
    ],
    deliverables: [
      { title: "Customer service agents", body: "Answers on WhatsApp, email and web chat, drawn from your own policies, handing over to a person when needed." },
      { title: "Sales and lead agents", body: "Research, qualification, follow up and booking, logged in your CRM." },
      { title: "Document preparation", body: "Proposals, reports, letters and filings drafted from your data for a person to approve." },
      { title: "Reconciliation and back office", body: "Payments matched to invoices, records checked against each other, exceptions flagged." },
      { title: "Approval gates and audit trail", body: "A person signs off what matters, and every action is recorded." },
    ],
    forWho:
      "Teams buried in repetitive messages, sales teams with more leads than people, finance teams reconciling by hand, and operations teams copying data between systems.",
    stack: ["Claude and other large language models", "Model Context Protocol", "WhatsApp Business API", "Node.js", "Python", "Zapier and n8n"],
    faq: [
      {
        q: "What can an AI agent do for my business?",
        a: "Anything that follows rules and repeats: answering common questions, following up leads, preparing standard documents and checking records against each other. It does the first ninety percent and a person approves the rest.",
      },
      {
        q: "Can an agent reply to customers on WhatsApp?",
        a: "Yes, through the official WhatsApp Business API, within Meta's rules on consent and templates, and handing over to your staff when a conversation needs a person.",
      },
      {
        q: "How do we stop an agent making mistakes?",
        a: "By deciding up front which actions need approval, limiting what it can touch, and recording everything it does. We build those controls before we switch anything on.",
      },
    ],
    related: ["artificial-intelligence", "custom-software-development", "data-analytics"],
  },
];

export const servicePageBySlug = (slug: string) => servicePages.find((p) => p.slug === slug);
export const servicePageById = (id: string) => servicePages.find((p) => p.id === id);
