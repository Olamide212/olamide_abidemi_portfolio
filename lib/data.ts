// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Taiwo Abidemi Olamide",
  shortName: "Taiwo Olamide",
  initials: "TAO",
  title: "Full Stack Software Engineer",
  location: "Osogbo, Nigeria",
  availability: "Open to remote roles and hybrid in Lagos",
  email: "abidemiola74@gmail.com",
  phone: "+234 904 356 7483",
  github: "https://github.com/olamide212",
  linkedin: "https://www.linkedin.com/in/taiwo-abidemi-olamide",
  cvUrl: "", // TODO: drop your CV PDF in /public (e.g. /cv.pdf) and put the path here
  intro:
    "Full Stack Software Engineer working in React, Next.js, TypeScript and Node.js on PostgreSQL. Founder and lead engineer of GetZavi, an AI-powered marketplace that runs inside WhatsApp, with payment splitting, wallets and nationwide money transfers.",
};

export const stats = [
  { value: "7 yrs", label: "building for the web, from design to engineering" },
  { value: "3 cities", label: "GetZavi live in Lagos, Osogbo and Ibadan" },
  { value: "9+ clients", label: "production websites, incl. a federal agency" },
  { value: "Web + mobile", label: "Next.js and React Native/Expo" },
];

export const featured = {
  name: "GetZavi",
  role: "Founder & Lead Engineer",
  url: "https://getzavi.store",
  image: "/projects/getzavi.webp",
  summary:
    "A WhatsApp-native, AI-powered marketplace connecting customers, vendors and delivery riders. Customers order food, groceries, pharmacy items and home services by chatting or sending a voice note.",
  highlights: [
    "Conversational recommendations and upselling with OpenAI embeddings and pgvector semantic search",
    "Instant payment splitting to every vendor and rider with Paystack Subaccounts and Multi-Split",
    "Send money to any bank in Nigeria, straight from WhatsApp",
    "Voice-note ordering via AssemblyAI, with English and Yoruba support",
    "Multi-vendor routing, inventory substitution and scheduled reminders on Redis/Bull queues",
  ],
  stack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "pgvector", "Redis/Bull", "WhatsApp Cloud API", "Paystack"],
  flow: ["WhatsApp", "Node API", "AI + pgvector", "Split payment"],
  chat: [
    { from: "user", text: "I need groceries for the week, rice, eggs and tomatoes" },
    { from: "bot", text: "Found a basket at a supermarket near you. Eggs are out, so I've suggested a close substitute. Want to add bread too?" },
    { from: "user", text: "Yes, checkout" },
    { from: "bot", text: "Paid. Your rider is on the way." },
  ],
};

type Project = {
  tag: string;
  name: string;
  description: string;
  stack: string;
  url?: string;
  image?: string; // screenshot in /public/projects, 1372 × 857
};

export const projects: Project[] = [
  {
    tag: "Fintech · Contract",
    name: "QwickerApp",
    url: "https://www.qwickerapp.com/",
    image: "/projects/qwickerapp.webp",
    description:
      "A fintech app for instant money transfers and bill payments. I worked on the frontend, including broadcast messaging and audience targeting in the admin dashboard.",
    stack: "React · Next.js · TypeScript",
  },
  {
    tag: "E-commerce · Contract",
    name: "Dagan African Market",
    url: "https://www.daganmarket.com/",
    image: "/projects/dagan-african-market.webp",
    description:
      "An online store selling African groceries, spices, beauty products and fashion across the US. I built the web app, mobile app and admin dashboard.",
    stack: "React · Next.js · TypeScript",
  },
  {
    tag: "Client project",
    name: "Arismile Holdings",
    url: "https://www.arismileholdings.com/",
    image: "/projects/arismile-holdings.webp",
    description:
      "Corporate websites for an engineering and construction group and its subsidiaries.",
    stack: "React · Next.js · TypeScript",
  },
  {
    tag: "Client project",
    name: "Cadillac Security",
    url: "https://www.cadillacsecurity.com.ng/",
    image: "/projects/cadillac-security.webp",
    description:
      "A corporate website for a private security company, with service pages and an assessment request flow.",
    stack: "React · Next.js · TypeScript",
  },
  {
    tag: "Retail software · Personal project",
    name: "DoatMart",
    // url: "https://doatmart.com/", // not loading on 31 Dec 2026, add back once the site is up
    description:
      "A retail system for West African shops, restaurants and salons. It brings point of sale, online store, stock, staff permissions and sales reports into one place.",
    stack: "Node.js · Prisma · React · Next.js · TypeScript",
  },
  {
    tag: "Client project",
    name: "Crypto-to-Naira OTC bot",
    description:
      "A WhatsApp exchange bot that verifies deposits by transaction ID on Etherscan, TronGrid and Blockstream, then pays out Naira automatically.",
    stack: "Node.js · Prisma · Bull · Paystack Transfers",
  },
  {
    tag: "Mobile app",
    name: "Bondies",
    description:
      "A dating app where AI suggests profiles, drafts ice breakers and messages, and can reply for a user until they take over. Includes a reusable identity-verification flow.",
    stack: "React Native · Expo · Redux",
  },
  {
    tag: "Freelance · 2020–2023",
    name: "Websites for 9+ clients",
    description:
      "Figma prototypes to production sites for organisations including the National Social Investment Programme Agency and Global Property Partners.",
    stack: "Figma · WordPress · Webflow",
  },
];

export const experience = [
  { role: "Founder & Lead Engineer", org: "GetZavi (Oatchip Ltd)", dates: "Mar 2026 – Present" },
  { role: "Frontend Developer (Contract)", org: "Qwicker App Fintech · Remote", dates: "Apr 2024 – Jun 2026" },
  { role: "Frontend & Mobile App Developer (Contract)", org: "WOSA Fintech · Remote", dates: "Mar 2025 – Oct 2025" },
  { role: "Full Stack Developer", org: "Kaltech Consultancy (USA) · Remote", dates: "Mar 2024 – Jan 2025" },
  { role: "Freelance Web Developer & UI Designer", org: "Self-employed · Remote", dates: "Mar 2020 – Sep 2023" },
  { role: "Head of Design, Digital Marketing & IT", org: "Moahz Group · Abuja", dates: "Nov 2020 – May 2022" },
  { role: "Head of IT", org: "Startech Integrated Services · Abuja", dates: "Dec 2019 – Nov 2020" },
];

export const skills = [
  { group: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS, Vue.js" },
  { group: "Backend", items: "Node.js, Express, REST APIs, webhooks" },
  { group: "Data", items: "PostgreSQL, Prisma, Redis, Bull, MongoDB, Supabase" },
  { group: "Mobile", items: "React Native, Expo, Expo Router, Redux" },
  { group: "AI", items: "OpenAI embeddings, pgvector search, AssemblyAI" },
  { group: "Payments & APIs", items: "Paystack, Flutterwave, Paga, WhatsApp Cloud API" },
  { group: "Tools", items: "Git, GitHub, Vercel, Railway, Claude Code" },
  { group: "Design", items: "Figma, Adobe XD, Photoshop, Illustrator" },
];
