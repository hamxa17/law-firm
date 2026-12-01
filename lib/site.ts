// Central content + image config. Swap any image URL here for the original files
// (e.g. "/images/hero.jpg" after dropping them into /public/images).
//
// Anything wrapped in `ph(...)` is placeholder copy waiting on the client — the
// pages render it with a visible "placeholder" style so it can't ship by accident.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Marks copy that still needs client input. Rendered by <Ph> as a dashed note. */
export type Placeholder = { placeholder: string };
export const ph = (placeholder: string): Placeholder => ({ placeholder });
export const isPh = (v: unknown): v is Placeholder =>
  typeof v === "object" && v !== null && "placeholder" in v;

export const images = {
  hero: u("1507842217343-583bb7270b66", 2000),
  figBooks: u("1521587760476-6c12a4b040da", 400),
  secretarial: u("1450101499163-c8848c66ca85", 900),
  outsourced: u("1484788984921-03950022c9ef", 900),
  consultancy: u("1568992687947-868a62a9f521", 900),
  precedent: u("1481627834876-b7833e8f5570", 900),
  chambers: u("1505664194779-8beaceb93744", 900),
  ctaLibrary: u("1507842217343-583bb7270b66", 1800),
};

/* ── Routes ─────────────────────────────────────────────── */

export const routes = {
  home: "/",
  about: "/about",
  practice: "/practice-areas",
  lawyers: "/lawyers",
  careers: "/careers",
  blog: "/blog",
  contact: "/contact",
} as const;

export const navLeft = [
  { label: "Home", href: routes.home },
  { label: "About Us", href: routes.about },
  { label: "Practice Areas", href: routes.practice },
];
export const navRight = [
  { label: "Lawyers", href: routes.lawyers },
  { label: "Blog", href: routes.blog },
  { label: "Careers", href: routes.careers },
  { label: "Contact Us", href: routes.contact },
];

/* ── Contact ────────────────────────────────────────────── */

const WHATSAPP_NUMBER = "8801917506510";

export const contact = {
  phone: "+880 1917-506510",
  phoneHref: "tel:+8801917506510",
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  email: "advrajaul@outlook.com",
  addressLines: ["Green City Regency, 2nd Floor", "26-27 Kakrail", "Dhaka-1000, Bangladesh"],
  /** Google Maps place for Green City Regency, 26 Kakrail C/A (place id + pin checked on Google Maps, Dec 2026). */
  map: "https://www.google.com/maps/search/?api=1&query=Green+City+Regency%2C+26+Kakrail%2C+Dhaka&query_place_id=ChIJwYVm2vS4VTcRPgQtDP9tUhE",
  geo: { lat: 23.738059, lng: 90.4098305 },
  hours: ["Sunday–Thursday, 10:00 AM–6:00 PM", "Friday: Closed", "Saturday: By appointment"],
};

/** Keyless Google Maps embed with the pin on the building (Contact page). */
export const mapEmbed = `https://maps.google.com/maps?q=${contact.geo.lat},${contact.geo.lng}&z=17&hl=en&output=embed`;

/** WhatsApp click-to-chat link with a prefilled message. */
export const waLink = (message = "Hello Rajaul & Lawyers, I would like to discuss a legal matter.") =>
  `${contact.whatsapp}?text=${encodeURIComponent(message)}`;

export const mailLink = (subject?: string) =>
  subject ? `mailto:${contact.email}?subject=${encodeURIComponent(subject)}` : `mailto:${contact.email}`;

/* ── Firm ───────────────────────────────────────────────── */

export const firm = {
  name: "Rajaul & Lawyers",
  descriptor: "Advocates & Tax Consultants",
  /** Hero tagline (recommended in the content pack). */
  heroTagline: "Clarity in Law. Confidence in Action.",
  /** Closing tagline. */
  tagline: "Your Legal Partner for Every Step",
  intro:
    "RAJAUL & LAWYERS is a leading provider of professional services in Bangladesh split into three core competencies.",
  vision:
    "Our firm’s vision is to provide legal services to all businesses, institutions or persons, to offer practical solutions to our clients and to be universally recognized as a full service law firm.",
  mission:
    "We undertake to embrace our client’s needs and address them soundly by offering turn-around time, to enable them to make informed decisions. We have a reputation for providing exceptional legal services.",
  quote: "We are renowned for our commitment to excellence — a commitment our clients recognize and value.",
  reputation:
    "We have a reputation for providing exceptional legal services, and for our ability to find innovative solutions to the most complex of legal problems.",
  founded: "2016",
  history: [
    { year: "2016", text: "Founded by two young advocates with a vision of making legal services more accessible to individuals and businesses." },
    { year: "2018", text: "Expanded practice to include corporate advisory and commercial dispute resolution." },
    { year: "2020", text: "Introduced remote consultations and digital case-management systems." },
    { year: "2022", text: "Established a dedicated Taxation and Corporate Compliance division." },
    { year: "2024", text: "Expanded the team of legal professionals and introduced specialized client advisory services." },
    { year: "2026", text: "Strengthened digital presence and expanded multidisciplinary legal services." },
  ],
};

/** "Our Standards" (About page). */
export const values = [
  { n: "01", title: "Integrity", body: "We believe trust is earned through honesty, transparency, and ethical legal practice." },
  { n: "02", title: "Precision", body: "Every legal matter deserves careful research, thoughtful analysis, and attention to detail." },
  { n: "03", title: "Commitment", body: "We approach every client’s matter with dedication, responsibility, and professionalism." },
  { n: "04", title: "Confidentiality", body: "We respect the sensitive nature of legal matters and prioritize the confidentiality of our clients." },
  { n: "05", title: "Practicality", body: "We focus on providing clear advice and practical legal solutions rather than unnecessary complexity." },
  { n: "06", title: "Accountability", body: "We take responsibility for our work and maintain clear communication throughout the legal process." },
];

/* ── Practice areas ─────────────────────────────────────── */

export type PracticeArea = {
  slug: string;
  title: string;
  /** One-line summary (cards, page lead). */
  summary: string;
  /** Full description (practice page). */
  description: string;
  services: string[];
  /** Shown on the landing page. */
  featured?: boolean;
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "corporate-commercial",
    title: "Corporate & Commercial Law",
    summary: "Strategic legal solutions for businesses, from formation and governance to commercial transactions and growth.",
    description:
      "We advise businesses across every stage of their commercial journey. From establishing a legal entity to structuring complex transactions, our team helps clients navigate regulatory requirements, commercial relationships, corporate governance, and business risks.",
    services: ["Company incorporation", "Corporate restructuring", "Shareholder agreements", "Commercial contracts", "Corporate governance", "Mergers and acquisitions", "Business legal advisory", "Due diligence"],
    featured: true,
  },
  {
    slug: "banking-finance",
    title: "Banking & Financial Law",
    summary: "Legal guidance for financial transactions, banking relationships, lending, and regulatory compliance.",
    description:
      "We provide legal assistance to individuals, businesses, lenders, and financial institutions concerning financial transactions and banking regulations. Our services focus on protecting financial interests and ensuring legally sound arrangements.",
    services: ["Loan documentation", "Banking disputes", "Financial recovery", "Security documentation", "Mortgage documentation", "Debt restructuring", "Financial regulatory compliance"],
    featured: true,
  },
  {
    slug: "taxation-vat",
    title: "Taxation & VAT",
    summary: "Practical tax advisory, compliance, representation, and dispute-resolution services.",
    description:
      "Our tax practice assists individuals and businesses with taxation matters, VAT compliance, tax planning, assessment proceedings, and disputes with revenue authorities. We focus on helping clients understand their obligations and make informed financial decisions.",
    services: ["Income tax advisory", "Tax returns", "VAT registration", "VAT compliance", "Tax audits", "Tax assessment disputes", "Tax appeals", "Tax planning"],
    featured: true,
  },
  {
    slug: "land-property",
    title: "Land & Property Law",
    summary: "Legal support for property transactions, ownership verification, land disputes, and development.",
    description:
      "We assist clients in navigating property-related legal matters, from verifying ownership and conducting due diligence to drafting transaction documents and resolving land disputes.",
    services: ["Property due diligence", "Title verification", "Land registration", "Property transfer", "Sale and purchase agreements", "Land disputes", "Mutation assistance", "Real estate development agreements"],
    featured: true,
  },
  {
    slug: "litigation-disputes",
    title: "Litigation & Dispute Resolution",
    summary: "Representation and strategic legal assistance in civil, commercial, and other disputes.",
    description:
      "We represent clients in legal disputes and proceedings while pursuing practical, strategic solutions. Our approach combines thorough preparation, legal analysis, negotiation, and courtroom advocacy.",
    services: ["Civil litigation", "Commercial litigation", "Contractual disputes", "Recovery suits", "Injunctions", "Legal notices", "Alternative dispute resolution", "Appeals"],
    featured: true,
  },
  {
    slug: "constitutional",
    title: "Constitutional Law",
    summary: "Legal representation concerning constitutional rights, public law, and administrative actions.",
    description:
      "Our constitutional practice addresses matters involving fundamental rights, government decisions, administrative actions, and constitutional remedies. We assist clients in navigating complex public-law issues.",
    services: ["Writ petitions", "Judicial review", "Fundamental rights litigation", "Administrative law disputes", "Constitutional interpretation", "Public authority disputes"],
  },
  {
    slug: "criminal",
    title: "Criminal Law",
    summary: "Defense, representation, and legal assistance throughout criminal proceedings.",
    description:
      "We provide legal assistance to individuals involved in criminal investigations and proceedings. Our services cover case preparation, procedural guidance, representation, and defense strategy.",
    services: ["Criminal defense", "Bail applications", "Criminal appeals", "Investigation-related legal assistance", "Fraud and financial crime defense", "Criminal complaints", "Trial representation"],
  },
  {
    slug: "family",
    title: "Family Law",
    summary: "Sensitive and practical legal assistance for family relationships and personal matters.",
    description:
      "We handle family-related legal matters with discretion, empathy, and a focus on protecting our clients’ legal interests. Our services include representation, negotiation, and assistance with family-related documentation.",
    services: ["Divorce proceedings", "Marriage-related legal matters", "Maintenance claims", "Child custody", "Guardianship", "Family settlements", "Matrimonial disputes"],
    featured: true,
  },
  {
    slug: "employment-labour",
    title: "Employment & Labour Law",
    summary: "Legal advisory services for employers and employees concerning workplace rights and obligations.",
    description:
      "We assist organizations and individuals with employment relationships, workplace disputes, compliance, and employment documentation. Our goal is to help clients establish fair, legally compliant, and sustainable workplace practices.",
    services: ["Employment contracts", "HR legal compliance", "Labour disputes", "Employee termination", "Workplace policies", "Compensation disputes", "Labour litigation"],
  },
  {
    slug: "intellectual-property",
    title: "Intellectual Property Law",
    summary: "Protection and enforcement of creative works, brands, inventions, and intellectual assets.",
    description:
      "We help individuals and businesses protect their intellectual property and commercial identity. Our services cover registration, licensing, enforcement, and disputes involving intellectual property rights.",
    services: ["Trademark registration", "Copyright protection", "Patent-related assistance", "IP licensing", "Trademark disputes", "Brand protection", "Intellectual property agreements"],
  },
  {
    slug: "immigration",
    title: "Immigration Law",
    summary: "Legal guidance concerning visas, immigration applications, documentation, and related disputes.",
    description:
      "Our immigration practice assists individuals and businesses with immigration-related legal processes, documentation, and advisory services. We help clients understand applicable requirements and navigate procedural complexities.",
    services: ["Visa advisory", "Work permits", "Immigration documentation", "Residency matters", "Immigration appeals", "Business immigration assistance"],
  },
  {
    slug: "international-trade",
    title: "International Trade Law",
    summary: "Legal support for cross-border transactions, trade regulations, and international commercial relationships.",
    description:
      "We advise businesses engaged in international commerce on legal obligations, commercial agreements, trade-related regulatory matters, and cross-border disputes.",
    services: ["Import-export contracts", "International commercial agreements", "Trade compliance", "Customs-related legal matters", "Cross-border dispute resolution", "International business advisory"],
  },
  {
    slug: "insurance",
    title: "Insurance Law",
    summary: "Legal assistance with insurance claims, policy interpretation, disputes, and liability matters.",
    description:
      "We assist individuals and businesses with insurance-related legal matters, including policy disputes, claims, liability issues, and negotiation with insurers.",
    services: ["Insurance claim disputes", "Policy interpretation", "Insurance recovery", "Liability claims", "Settlement negotiations", "Insurance litigation"],
  },
  {
    slug: "arbitration-mediation",
    title: "Arbitration & Mediation",
    summary: "Alternative dispute-resolution services designed to resolve conflicts efficiently and professionally.",
    description:
      "We assist clients in resolving disputes outside traditional litigation through negotiation, mediation, and arbitration. Our approach emphasizes practical outcomes, confidentiality, and efficient resolution.",
    services: ["Arbitration proceedings", "Mediation", "Settlement negotiation", "Arbitration agreements", "Dispute-resolution strategy", "Enforcement of arbitral awards"],
  },
  {
    slug: "cyber-technology",
    title: "Cyber & Technology Law",
    summary: "Legal assistance involving digital businesses, technology contracts, privacy, and cyber-related disputes.",
    description:
      "We advise businesses and individuals on emerging legal challenges associated with technology, digital transactions, online services, and information management.",
    services: ["Technology contracts", "Data protection advisory", "Digital business legal support", "E-commerce compliance", "Cybercrime-related legal assistance", "Software licensing", "Online intellectual property disputes"],
  },
];

/** Two-digit number from the area's position in the list ("01" … "15"). */
export const areaNumber = (slug: string) =>
  String(practiceAreas.findIndex((a) => a.slug === slug) + 1).padStart(2, "0");

export const areaHref = (slug: string) => `${routes.practice}#${slug}`;

export const featuredAreas = practiceAreas
  .filter((a) => a.featured)
  .map((a) => ({ ...a, n: areaNumber(a.slug), body: a.summary }));

/* ── Competencies / process ─────────────────────────────── */

export const competencies = [
  {
    title: "Corporate Secretarial Services",
    body: "Incorporation, statutory filings, returns and day-to-day legal compliance for companies.",
    img: images.secretarial,
  },
  {
    title: "Outsourced Professional Services",
    body: "Legal, tax and VAT expertise on call, so businesses can focus on running their operations.",
    img: images.outsourced,
  },
  {
    title: "Consultancy Solution Services",
    body: "Practical advice on matters of law, structuring and governance to support informed decisions.",
    img: images.consultancy,
  },
];

export const steps = [
  { n: "01", title: "Understand", body: "We begin by listening carefully to your concerns, objectives, and circumstances.", icon: "chat" },
  { n: "02", title: "Assess", body: "Our team evaluates the legal position, relevant facts, risks, and available options.", icon: "search" },
  { n: "03", title: "Strategize", body: "We develop a practical legal strategy tailored to your matter and objectives.", icon: "bulb" },
  { n: "04", title: "Act", body: "We execute the strategy through advisory, negotiation, documentation, or representation.", icon: "gavel" },
  { n: "05", title: "Support", body: "We maintain communication and provide guidance as your matter progresses.", icon: "scale" },
] as const;

/* ── Team ───────────────────────────────────────────────── */

/** Size of the team as stated by the firm; only some members are listed below so far. */
export const TEAM_SIZE = 11;

export type Member = {
  initials: string;
  name: string;
  alias?: string;
  role: string;
  quals: string;
  founder?: boolean;
  /** Portrait in /public/team, e.g. "/team/rajaul-islam.jpg" (4:5). Falls back to the placeholder. */
  photo?: string;
};

export const team: Member[] = [
  {
    initials: "RI",
    name: "Md. Rajaul Islam",
    alias: "Masud",
    role: "Advocate & Tax Consultant",
    quals: "B.A · LL.B · ITP (NBR)",
    founder: true,
  },
  {
    initials: "SB",
    name: "Shazada Begum",
    alias: "Surma",
    role: "Advocate & Tax, VAT Adviser",
    quals: "B.Com (Hon’s) · M.Com (Accounting) · LL.B · ITP (NBR) · PGD-Tax Management",
  },
  {
    initials: "FU",
    name: "Fatema Begum Urmi",
    role: "Advocate & Tax, VAT Adviser",
    quals: "BSS · MSS · LL.B · ITP (NBR) · PGD-Tax Management",
  },
  {
    initials: "MK",
    name: "Mohsina Mahin Khan",
    role: "Advocate & Tax, VAT Adviser",
    quals: "B.A (Hon’s) · M.A (English) RU · LL.B · PGD-Tax Management",
  },
];

export const founder = team.find((m) => m.founder)!;

export const PORTRAIT_PLACEHOLDER = "/team/placeholder.svg";

export const founderBio = ph("Founder biography — career, courts of practice, areas of focus (2–3 paragraphs)");

/* ── Stats (counted from the content above where possible) ─ */

export const stats = [
  { n: String(practiceAreas.length).padStart(2, "0"), label: "Practice Areas" },
  { n: String(TEAM_SIZE).padStart(2, "0"), label: "Advocates & Advisers" },
  { n: "07", label: "Advocates at the Bar" },
  { n: String(competencies.length).padStart(2, "0"), label: "Core Competencies" },
];

/* ── Careers ────────────────────────────────────────────── */

export const careersIntro =
  "We welcome motivated legal professionals, researchers and law students who want meaningful work, mentorship and a collaborative, multidisciplinary team.";

export type Opening = {
  role: string;
  type: string;
  experience: string;
  summary: string;
  duties?: string[];
};

export const openings: Opening[] = [
  {
    role: "Associate Advocate",
    type: "Full-Time",
    experience: "2–4 years",
    summary:
      "We are seeking a motivated legal professional with experience in litigation, legal research, drafting, and client communication. The successful candidate will work alongside senior advocates and contribute to ongoing legal matters.",
    duties: ["Conduct legal research", "Draft legal documents", "Assist in litigation", "Prepare case files", "Communicate with clients", "Attend court proceedings"],
  },
  {
    role: "Legal Research Associate",
    type: "Full-Time",
    experience: "1–3 years",
    summary:
      "The position involves legal research, case analysis, preparation of legal memoranda, and assisting the team with documentation and case preparation.",
  },
  {
    role: "Legal Intern",
    type: "Part-Time",
    experience: "Fresh graduates or final-year law students",
    summary:
      "An opportunity for aspiring legal professionals to gain practical exposure to legal research, drafting, case preparation, and law-firm operations.",
  },
];

export const careerPerks = [
  { n: "01", title: "Meaningful Work", body: "Work on real legal challenges with experienced professionals." },
  { n: "02", title: "Professional Growth", body: "Develop legal skills through mentorship, research, and practical experience." },
  { n: "03", title: "Collaborative Environment", body: "Work alongside a multidisciplinary team committed to professional excellence." },
];

export const hiringSteps = [
  { n: "01", title: "Application", body: "Submit your CV and cover letter.", icon: "chat" },
  { n: "02", title: "Review", body: "Applications are screened based on qualifications and experience.", icon: "search" },
  { n: "03", title: "Interview", body: "Shortlisted candidates are invited for an interview.", icon: "scale" },
  { n: "04", title: "Assessment", body: "Candidates may be asked to complete a legal research or drafting exercise.", icon: "gavel" },
  { n: "05", title: "Offer", body: "Selected candidates receive an employment offer.", icon: "bulb" },
] as const;

/* ── FAQ ────────────────────────────────────────────────── */

export const faqs = [
  {
    q: "How do I schedule a consultation?",
    a: "You may contact our office by phone, email, or WhatsApp.",
  },
  {
    q: "Do you offer online consultations?",
    a: "Yes. Online consultations may be arranged for clients who are unable to visit our office.",
  },
  {
    q: "How much does a consultation cost?",
    a: "Fees depend on the nature and complexity of the legal matter. Our team will communicate applicable fees before proceeding.",
  },
  {
    q: "Do you handle corporate and individual matters?",
    a: "Yes. Our practice serves both corporate clients and individuals across a range of legal matters.",
  },
  {
    q: "Can I send documents before my consultation?",
    a: "Yes. Relevant documents may be shared securely before the consultation to help our team understand your matter.",
  },
];
