export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  thumbnail?: string | null;
  gallery?: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured: boolean;
  published: boolean;
  tone: "plum" | "amber" | "blue";
  monogram: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  summary: string;
  items: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  icon:
    | "layout"
    | "building"
    | "shopping-bag"
    | "layers"
    | "dashboard"
    | "code"
    | "gauge";
  value: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  priceLabel: string;
  priceNote: string;
  summary: string;
  featured?: boolean;
  deliverables: string[];
  exclusions?: string[];
  ctaLabel: string;
  ctaHref: string;
  serviceValue: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  designation?: string;
  company?: string;
  feedback: string;
  rating?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const skills: SkillGroup[] = [
  {
    index: "01",
    category: "Frontend",
    summary: "Responsive, accessible interfaces built for clarity and speed.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    index: "02",
    category: "Backend",
    summary: "Structured server logic, APIs, and secure authentication flows.",
    items: [
      "Node.js",
      "Express.js",
      "Next.js API Routes",
      "REST APIs",
      "Auth.js",
      "Zod Validation",
    ],
  },
  {
    index: "03",
    category: "Database",
    summary: "Clean data modeling for reliable, maintainable applications.",
    items: ["MongoDB Atlas", "Mongoose", "MySQL", "Schema Design"],
  },
  {
    index: "04",
    category: "Tools & Deployment",
    summary: "Modern delivery workflows, media handling, and testing.",
    items: ["Git & GitHub", "Vercel", "ImageKit", "Postman", "Resend"],
  },
];

export const services: ServiceItem[] = [
  {
    index: "01",
    title: "Portfolio Website Development",
    description:
      "Clean, editorial personal portfolios designed to present your work clearly and turn visitors into enquiries.",
    icon: "layout",
    value: "Portfolio Website",
  },
  {
    index: "02",
    title: "Business Website Development",
    description:
      "Fast, mobile-first company websites structured around clear messaging, credibility, and lead conversion.",
    icon: "building",
    value: "Business Website",
  },
  {
    index: "03",
    title: "E-commerce Development",
    description:
      "Modern storefronts focused on effortless product browsing, responsive layouts, and maintainable catalogs.",
    icon: "shopping-bag",
    value: "E-commerce Website",
  },
  {
    index: "04",
    title: "Full Stack Web Applications",
    description:
      "End-to-end MERN and Next.js applications tailored to your workflow, data model, and user roles.",
    icon: "layers",
    value: "Custom Web Application",
  },
  {
    index: "05",
    title: "Admin Dashboard Development",
    description:
      "Focused internal dashboards for managing content, enquiries, products, and operational workflows.",
    icon: "dashboard",
    value: "Admin Dashboard",
  },
  {
    index: "06",
    title: "API Development and Integration",
    description:
      "Well-validated REST APIs and third-party integrations for email, media storage, and business tools.",
    icon: "code",
    value: "API Development & Integration",
  },
  {
    index: "07",
    title: "Website Optimization",
    description:
      "Performance, Core Web Vitals, accessibility, and technical SEO improvements for existing sites.",
    icon: "gauge",
    value: "Website Optimization",
  },
];

export const projects: ProjectItem[] = [
  {
    number: "01",
    slug: "ahmed-wardrobe",
    title: "Ahmed Wardrobe",
    category: "E-commerce Experience",
    description:
      "A refined fashion storefront concept built to make product discovery feel effortless.",
    technologies: ["Next.js", "TypeScript", "E-commerce"],
    thumbnail: null,
    liveUrl: "https://ahmedwardrobe.vercel.app",
    githubUrl: null,
    featured: true,
    published: true,
    tone: "plum",
    monogram: "A/W",
  },
  {
    number: "02",
    slug: "merciful-tools",
    title: "Merciful Tools",
    category: "Business Platform",
    description:
      "A business website direction with clear product storytelling and a flexible admin foundation.",
    technologies: ["React", "Node.js", "Dashboard"],
    thumbnail: null,
    liveUrl: "https://merciful-tools.vercel.app",
    githubUrl: null,
    featured: true,
    published: true,
    tone: "amber",
    monogram: "M/T",
  },
  {
    number: "03",
    slug: "ocai-awards",
    title: "OCAI Awards",
    category: "Awards Platform",
    description:
      "A considered awards and nomination platform for organizing recognition at every step.",
    technologies: ["Next.js", "MongoDB", "Auth"],
    thumbnail: null,
    liveUrl: "https://ocai-award.vercel.app",
    githubUrl: null,
    featured: true,
    published: false,
    tone: "blue",
    monogram: "O/A",
  },
  {
    number: "04",
    slug: "mohd-sameer-portfolio",
    title: "Mohd Sameer Portfolio",
    category: "Portfolio Website",
    description:
      "A clean, responsive personal portfolio built for Mohd Sameer, a Credit Manager and finance professional in New Delhi.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    thumbnail: null,
    liveUrl: "https://mohdsameer-portfolio.vercel.app",
    githubUrl: null,
    featured: true,
    published: true,
    tone: "blue",
    monogram: "M/S",
  },
];

export const pricingPackages: PricingTier[] = [
  {
    id: "starter-portfolio",
    name: "Starter Portfolio",
    badge: "New Year 2027 Offer",
    priceLabel: "₹1,999",
    priceNote: "Introductory one-time build fee",
    summary:
      "A sharply designed one-page portfolio for students, freelancers, and creators who want a clean online presence fast.",
    featured: true,
    deliverables: [
      "One-page portfolio website",
      "Responsive layout (mobile, tablet, desktop)",
      "About, Skills, Projects & Contact sections",
      "WhatsApp direct-enquiry integration",
      "Basic technical SEO setup (metadata, sitemap, semantic HTML)",
      "One round of revisions",
    ],
    exclusions: [
      "Domain name & paid hosting fees",
      "Backend functionality, databases & admin panels",
      "Additional pages or custom integrations",
      "Premium third-party services or stock assets",
    ],
    ctaLabel: "Claim Starter Offer",
    ctaHref: "#contact",
    serviceValue: "Portfolio Website",
  },
  {
    id: "business-website",
    name: "Business Website",
    priceLabel: "Custom Quote",
    priceNote: "Tailored to pages, content & integrations",
    summary:
      "A multi-section or multi-page digital presence crafted for growing brands, local businesses, and service teams.",
    deliverables: [
      "Custom responsive design tailored to your brand",
      "Multi-page or structured conversion homepage",
      "Contact & lead capture form with email notifications",
      "WhatsApp CTA & social links integration",
      "On-page technical SEO foundation & performance tuning",
      "Agreed revision rounds & launch handover",
    ],
    exclusions: [
      "Domain, hosting & paid email plan costs",
      "Copywriting, photography & third-party licenses unless scoped",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "#contact",
    serviceValue: "Business Website",
  },
  {
    id: "custom-web-app",
    name: "Custom Web Application",
    priceLabel: "Custom Quote",
    priceNote: "Scoped by architecture, database & features",
    summary:
      "Full stack Next.js and MERN applications with authentication, dashboards, APIs, and custom business logic.",
    deliverables: [
      "Architecture planning & MongoDB / MySQL schema design",
      "Full stack frontend, APIs & validation layer",
      "Authentication, role access & admin dashboard (as scoped)",
      "E-commerce, booking, or workflow integrations",
      "Security headers, error handling & deployment setup",
      "Post-launch handover documentation",
    ],
    exclusions: [
      "Cloud infrastructure, database & API usage fees",
      "Ongoing feature retainers (available separately)",
    ],
    ctaLabel: "Discuss Your Project",
    ctaHref: "#contact",
    serviceValue: "Custom Web Application",
  },
];

// Only verified, genuine client testimonials belong here.
// Leave empty until approved real feedback is added via database or content update.
export const testimonials: TestimonialItem[] = [];

export const faqs: FaqItem[] = [
  {
    question: "What is the typical delivery timeline?",
    answer:
      "A one-page Starter Portfolio is typically delivered within 3–5 working days once your content, bio, and project details are received. Multi-page business websites generally take 1–3 weeks, and custom full stack web applications are scheduled based on feature scope after discovery.",
  },
  {
    question: "Are domain and hosting included in the ₹1,999 package?",
    answer:
      "No. Domain registration and paid hosting plans are excluded unless separately agreed. Free-tier deployment options (such as a Vercel subdomain) can be set up for eligible static or lightweight projects, and I can guide you when purchasing your own custom domain.",
  },
  {
    question: "How does the payment process work?",
    answer:
      "Work begins after scope confirmation and an agreed advance milestone (typically 50% upfront for small builds, with the balance due before final handover or live launch). Larger custom applications can be split into clear milestone payments.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "The ₹1,999 Starter Portfolio includes one consolidated round of revisions covering text tweaks, spacing, and minor layout refinements. Business websites and custom web applications include revision rounds defined in your quotation. Additional structural changes outside scope are quoted separately.",
  },
  {
    question: "Do you offer website maintenance after launch?",
    answer:
      "Yes. Optional maintenance and update support can be arranged separately for content edits, dependency updates, performance monitoring, or new features whenever you need them.",
  },
  {
    question: "Will my website be SEO-friendly and rank on Google?",
    answer:
      "Every build includes sound technical SEO fundamentals—clean semantic HTML, unique titles and meta descriptions, canonical URLs, Open Graph tags, sitemap, robots configuration, and responsive performance. Search engine rankings depend on many external factors (content, competition, domain authority), so specific Google rankings cannot be guaranteed.",
  },
  {
    question: "Can I add custom functionality like a database, payments, or an admin panel?",
    answer:
      "Absolutely. Features such as MongoDB databases, authentication, admin dashboards, e-commerce catalogs, or API integrations can be built on top of a Business Website or scoped under the Custom Web Application package.",
  },
];

export const contactServiceOptions = [
  "Portfolio Website",
  "Business Website",
  "E-commerce Website",
  "Custom Web Application",
  "Admin Dashboard",
  "API Development & Integration",
  "Website Optimization",
] as const;

export const contactBudgetOptions = [
  "₹1,999 (Starter Portfolio Offer)",
  "₹5,000 – ₹15,000",
  "₹15,000 – ₹40,000",
  "₹40,000+",
  "Need a custom quote",
] as const;
