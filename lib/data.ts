// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Taiwo Abidemi Olamide",
  shortName: "Taiwo Olamide",
  initials: "TAO",
  title: "Full Stack Software Engineer",
  location: "Osogbo, Nigeria",
  availability: "Open to remote full stack roles",
  email: "abidemiola74@gmail.com",
  phone: "+234 904 356 7483",
  github: "https://github.com/olamide212",
  linkedin: "", // TODO: add your profile link, e.g. https://www.linkedin.com/in/your-name
  cvUrl: "", // TODO: drop your CV PDF in /public (e.g. /cv.pdf) and put the path here
  intro:
    "Full Stack Software Engineer working in React, Next.js, TypeScript and Node.js on PostgreSQL. Founder and lead engineer of GetZavi, an AI-powered marketplace that runs inside WhatsApp, with live payment splitting and wallets.",
};

export const stats = [
  { value: "8+ yrs", label: "in tech, from design to engineering" },
  { value: "3 cities", label: "GetZavi live in Osogbo, Lagos, Ibadan" },
  { value: "9+ clients", label: "production websites, incl. a federal agency" },
  { value: "Web + mobile", label: "Next.js and React Native/Expo" },
];

export const featured = {
  name: "GetZavi",
  role: "Founder & Lead Engineer",
  url: "https://getzavi.store",
  summary:
    "A WhatsApp-native, AI-powered marketplace connecting customers, vendors and delivery riders. Customers order food, groceries, pharmacy items and home services by chatting or sending a voice note.",
  highlights: [
    "Conversational recommendations and upselling with OpenAI embeddings and pgvector semantic search",
    "Instant payment splitting to every vendor and rider with Paystack Subaccounts and Multi-Split",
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

export const projects = [
  {
    tag: "Fintech · Contract",
    name: "Qwicker App (Fintech Application)",
    url: "https://www.qwickerapp.com/",
    description:
      "A fintech application focusing on Instant money transfer and Bill payments. This application consists of the Users Web/mobile App, Admin/Merchant Dashboard",
    stack: "React · Next.js · TypeScript",
  },
  {
    tag: "Ecommerce · Contract",
    name: "Dagan Africa Market",
     url: "https://www.daganmarket.com/",
    description:
      "A Shop African online store that sells groceries, spices, beauty products and fashion in Clarksville, TN, United state. this application consists of the web application, mobile application and the complete admin dashboard",
    stack: "React · Next.js · TypeScript",
  },
  {
    tag: "Ecommerce Retail Software · Personal Project",
    name: "DoatMart",
     url: "https://doatmart.com/",
    description:
      "Ais a retail operating system built for West African businesses—including groceries, pharmacies, restaurants, and salons—that unifies point-of-sale (POS), online storefronts, branded mobile apps, and multi-branch inventory under a single catalogue. Instead of stitching together separate tills, websites, and spreadsheets, merchants manage stock, orders, staff permissions, and sales reporting from one central system.",
    stack: "Node.js, Prisma, React · Next.js · TypeScript",
  },
  {
    tag: "Client project",
    name: "Crypto-to-Naira OTC bot",
    description:
      "A WhatsApp exchange bot that verifies deposits by transaction ID on Etherscan, TronGrid and Blockstream, then pays out Naira automatically.",
    stack: "Node.js · Prisma · Bull · Paystack Transfers",
  },
  {
    tag: "Client project",
    name: "A corporate website for Arismile Holdings and its subsidiaries websites",
         url: "https://www.arismileholdings.com/",
    description:
      "Arismile Holdings is a preeminent, indigenous powerhouse in Engineering, Procurement and Construction (EPC), redefined by a legacy of technical precision and a vision for continental transformation. We operate at the nexus of Africa’s most critical sectors - Mining, Energy, Oil & Gas and Digital Infrastructure - orchestrating complex projects that bridge the gap between resource potential and industrial reality.",
       stack: "React · Next.js · TypeScript",
  },
  {
    tag: "Client project",
    name: "A corporate website for Cardillac Security",
         url: "https://www.cadillacsecurity.com.ng/",
    description:
      "A foremost premium private security organization engineered to mitigate risks and protect high-value assets in an increasingly complex global environment.",
       stack: "React · Next.js · TypeScript",
  },
  {
    tag: "Mobile app",
    name: "Bondies",
    description:
      "A social and dating app with a reusable identity-verification flow and custom native tab navigation.",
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
  { role: "Founder, CEO & Lead Engineer", org: "Oatchip Ltd (GetZavi)", dates: "Present" },
  { role: "Frontend Developer (Contract)", org: "Qwicker App Fintech · Remote", dates: "Apr 2024 – Jun 2026" },
  { role: "Frontend & Mobile App Developer (Contract)", org: "WOSA Fintech · Remote", dates: "Mar 2025 – Oct 2025" },
  { role: "Full Stack Developer", org: "Kaltech Consultancy (USA) · Remote", dates: "Mar 2024 – Jan 2025" },
  { role: "Freelance Web Developer & UI Designer", org: "Self-employed · Remote", dates: "Mar 2020 – Sep 2023" },
  { role: "Head of Design, Digital Marketing & IT", org: "Moahz Group · Abuja", dates: "Nov 2020 – May 2022" },
  { role: "Head of IT", org: "Startech Integrated Services · Abuja", dates: "Dec 2019 – Nov 2020" },
];

export const skills = [
  { group: "Frontend", items: "React, Next.js, TypeScript, Vue.js" },
  { group: "Backend", items: "Node.js, Express, REST APIs, webhooks" },
  { group: "Data", items: "PostgreSQL, Prisma, Redis, Bull, MongoDB, Supabase" },
  { group: "Mobile", items: "React Native, Expo, Expo Router, Redux" },
  { group: "AI", items: "OpenAI embeddings, pgvector search, AssemblyAI" },
  { group: "Payments & APIs", items: "Paystack, Flutterwave, Paga, WhatsApp Cloud API" },
  { group: "Tools", items: "Git, GitHub, Vercel, Railway, Claude Code" },
  { group: "Design", items: "Figma, Adobe XD, Photoshop, Illustrator" },
];
