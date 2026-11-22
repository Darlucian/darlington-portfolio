export type PortfolioLink = {
  label: string;
  href: string;
};

export type PortfolioService = {
  slug: "ai-automation" | "ai-software" | "ai-video" | "ai-integration";
  title: string;
  summary: string;
  offers: string[];
  problems: string[];
  whoBenefits: string;
  deliverables: string[];
  businessValue: string;
  relatedProjects: string[];
};

export type PortfolioProject = {
  slug: "lead-qualification-automation" | "brandify" | "ai-product-ads";
  title: string;
  category: string;
  origin: string;
  short: string;
  technologies: string[];
  problem: string;
  objective: string;
  solution: string;
  capabilities: string[];
  demonstrates: string[];
  liveUrl?: string;
  codeUrl?: string;
  walkthroughVideo?: string;
  screenshots: string[];
  results: string[];
  actualFeatures?: string[];
  plannedImprovements?: string[];
  workflowNodes?: Array<{ title: string; description: string }>;
  tools?: string[];
};

export const contact = {
  email: "iroegbudarlington0@gmail.com",
  linkedin: "http://www.linkedin.com/in/darlington-iroegbu-87b836293/",
  github: "https://github.com/Darlucian",
  x: "https://x.com/wunderfashy",
  instagram: "https://www.instagram.com/dar_ling_khan/",
  bookCallUrl: "https://calendly.com/iroegbudarlington/30min",
  resumeUrl: "TODO",
  profilePhoto: "/images/og/og-image.png",
};

export const buildInPublic = {
  startDate: "2026-11-09",
  totalDays: 90,
  repoUrl: "https://github.com/Darlucian/dev-to-cloud-devops-90",
  xUrl: "https://x.com/wunderfashy",
};

export const navigation = [
  { label: "Home", href: "#top", icon: "home" },
  { label: "Services", href: "#services", icon: "globe" },
  { label: "Work", href: "#work", icon: "grid" },
  { label: "About", href: "#about", icon: "person" },
  { label: "Contact", href: "#contact", icon: "email" },
];

export const hero = {
  name: "Iroegbu Darlington",
  title: "AI Solutions Developer | Automation & AI Integration Specialist",
  eyebrow: "Iroegbu Darlington · AI Solutions Consultant",
  headline: "I'm the guy that fixes and build your company at the same time.",
  headlineEmphasis: "automated systems",
  subline:
    "AI solutions developer building automation, API integrations, AI-powered applications and AI product videos for startups, agencies and service businesses. Remote from Benin City, Nigeria (UTC+1, overlapping UK and European working hours).",
  lookingFor: "Open to AI, automation, junior full-stack, DevOps and cloud opportunities.",
  photo: { src: "/images/og/og-image.png", alt: "Iroegbu Darlington" },
  primaryCta: { label: "Let's Work Together", href: "#contact" },
  secondaryCta: { label: "Explore My Work", href: "#work" },
};

export const person = {
  firstName: "Darlington",
  lastName: "Iroegbu",
  name: "Iroegbu Darlington",
  role: hero.title,
  avatar: hero.photo.src,
  email: contact.email,
  location: "Africa/Lagos",
  locale: "en",
};

export const proofStrip = [
  { value: "Shipped Live", label: "Brandify: live SaaS with early users" },
  { value: "Built and Managed", label: "Lead capture to reporting: one connected automation" },
  { kind: "dayCounter", label: "Day N of 90: building in public" },
  { value: "Work Hours", label: "UTC+1 Overlaps UK and European hours" },
];

export const featuredCapabilities = [
  {
    title: "AI Automation",
    description: "Remove repetitive work and connect the tools your team already uses.",
  },
  {
    title: "AI Software Development",
    description: "Build custom software with AI features, from SaaS products to internal tools.",
  },
  {
    title: "AI Video Production",
    description: "Create AI-powered product ads and launch videos for brands.",
  },
];

export const services: PortfolioService[] = [
  {
    slug: "ai-automation",
    title: "AI Automation & Workflow Integration",
    summary: "I build automation systems that remove repetitive work and connect the tools your team already uses.",
    offers: [
      "Lead generation automation",
      "Lead qualification and scoring",
      "CRM automation",
      "Automated email workflows",
      "Business process automation",
      "Automated reporting",
      "Application integrations",
      "Make.com and API integrations",
      "Webhook-based workflows",
      "AI-powered workflow automation",
    ],
    problems: [
      "Leads are captured in one place and followed up in another.",
      "Manual data entry and copy-paste between tools.",
      "No clear view of what's happening in the pipeline.",
    ],
    whoBenefits: "Agencies, service businesses and small teams that handle leads and admin by hand.",
    deliverables: [
      "Working, tested automation scenarios",
      "A workflow diagram showing how data moves",
      "A short handover walkthrough",
    ],
    businessValue: "Less manual admin, faster and more consistent lead handling, and clearer reporting.",
    relatedProjects: ["lead-qualification-automation"],
  },
  {
    slug: "ai-software",
    title: "AI-Powered Software Development",
    summary: "I build custom software with AI built in, from SaaS products to internal tools.",
    offers: [
      "Custom AI-powered SaaS applications",
      "AI content generation tools",
      "AI chatbots and assistants",
      "AI API integrations",
      "Custom business applications",
      "AI-powered internal tools",
      "Full-stack application development",
    ],
    problems: [
      "An idea that needs to become a working product.",
      "A tool that should use AI but doesn't yet.",
      "Spreadsheets and manual steps holding back an internal process.",
    ],
    whoBenefits: "Startup founders, SaaS teams and businesses that want a custom tool instead of stitching generic ones together.",
    deliverables: [
      "A deployed, working application",
      "Auth, database and AI features as scoped",
      "Source code and a handover walkthrough",
    ],
    businessValue: "Turn an idea into a functional product, or add AI to software you already run.",
    relatedProjects: ["brandify"],
  },
  {
    slug: "ai-video",
    title: "AI Video Production & Advertising",
    summary: "I create AI-powered product ads and launch videos for brands.",
    offers: [
      "AI product advertisements",
      "Cinematic promotional videos",
      "Product launch videos",
      "Social media video advertisements",
      "AI-generated product visuals",
      "Marketing video production",
      "Short-form promotional content",
    ],
    problems: [
      "Product launches that need video but have no production team.",
      "Social channels that need a steady flow of short promotional clips.",
    ],
    whoBenefits: "Brands, ecommerce stores, agencies and founders launching products.",
    deliverables: [
      "Finished promotional videos",
      "Formats for the channels you choose",
      "Revisions as agreed",
    ],
    businessValue: "Engaging promotional content that showcases your product.",
    relatedProjects: ["ai-product-ads"],
  },
  {
    slug: "ai-integration",
    title: "AI Integration & Custom Solutions",
    summary: "I connect AI to the software and processes your business already runs on.",
    offers: [
      "AI model API integrations",
      "Third-party API integrations",
      "AI assistants for business operations",
      "CRM integrations",
      "Custom workflow connections",
      "AI-powered customer support",
      "Intelligent business tools",
    ],
    problems: [
      "Useful AI that isn't connected to your real data or tools.",
      "Support or operations questions answered by hand, over and over.",
    ],
    whoBenefits: "Teams with existing software who want practical AI inside it, not a replacement.",
    deliverables: [
      "A working integration with your existing tools",
      "Validated, error-handled AI responses",
      "Clear documentation of how it works",
    ],
    businessValue: "Make existing software and operations smarter through practical AI.",
    relatedProjects: ["lead-qualification-automation", "brandify"],
  },
];

export const process = [
  { number: "01", title: "Discover", description: "Understand the process, the people and what's slowing things down." },
  { number: "02", title: "Map", description: "Draw the workflow and agree the smallest version worth building." },
  { number: "03", title: "Build", description: "Connect the tools, with validation and error handling." },
  { number: "04", title: "Test", description: "Run real scenarios end to end before anything goes live." },
  { number: "05", title: "Hand over", description: "Walk through how it works and what to do when something breaks." },
];

export const whyMe = [
  "I start from the process, not the tool.",
  "Custom-built and connected to what you already use.",
  "Plain-English updates, easy to work with across time zones.",
  "Honest about scope: I'll tell you if something isn't worth automating.",
  "Built to be used: tested end to end before launch.",
];

export const about = {
  intro:
    "I'm a developer focused on building intelligent software and automation systems that solve real-world business problems. My work combines software development, AI integration, workflow automation and creative technology. I enjoy turning complex ideas into practical, usable solutions that help businesses work smarter.",
  beforeSoftware:
    "Before software I worked in design and lead generation, so I think about the customer and the pipeline, not only the code.",
  experience: [
    {
      role: "Mobile App Development Intern",
      org: "Excelerate",
      dates: "Aug to Sep 2026",
      detail: "Worked with a team on shared features in a Flutter codebase; certificate of completion received.",
    },
    {
      role: "Lead Generator and Account Manager",
      org: "CR Healthcare Agency",
      dates: "2022 to 2024",
      detail: "100+ qualified leads and 12+ long-term prospects using HubSpot CRM, Freshdesk and social outreach.",
    },
    {
      role: "Graphic Design Trainer",
      org: "Reddex",
      dates: "2024 to 2025",
      detail: "Trained 7+ employees in CorelDRAW, Figma and Canva.",
    },
  ],
  learningInPublic:
    "I'm in a 90-day DevOps challenge, sharing what I learn as I go, because I want the systems I build to keep running reliably once they're live.",
  capabilities: {
    daily: ["Next.js", "React", "Node.js", "TypeScript", "Supabase", "Make.com, N8N, Claude, HubSpot"],
    comfortable: ["GitHub Actions", "REST APIs and webhooks", "OAuth", "Python", "Figma", "Video Generation tools", "SQL"],
    learning: ["Linux", "Docker", "AWS", "Terraform", "Flutter",],
  },
};

export const projects: PortfolioProject[] = [
  {
    slug: "lead-qualification-automation",
    title: "AI Lead Qualification & Automation System",
    category: "AI Automation / Business Process Automation",
    origin: "Personal project",
    short:
      "An automated workflow that captures leads, qualifies them, syncs them to a CRM, notifies the team and tracks results in reports.",
    technologies: ["Make.com", "CRM integration", "Notifications", "Reporting"],
    problem: "When leads are handled by hand, qualification is slow, inconsistent and easy to lose track of.",
    objective: "Handle the whole lead process in one connected workflow, from first contact to reporting.",
    solution:
      "A Make.com workflow that captures each lead, qualifies it, creates the record in the CRM, sends notifications and feeds reporting and lead tracking.",
    capabilities: [
      "Automated lead capture",
      "Lead qualification",
      "CRM integration",
      "Automated notifications",
      "Reporting and lead tracking",
    ],
    demonstrates: [
      "Workflow architecture",
      "Business automation",
      "CRM integration",
      "API and application connectivity",
      "Automation system design",
    ],
    walkthroughVideo: "https://drive.google.com/file/d/1o8vmYvfF3IMsJbp3KSYootDW2xXPmnqL/view?usp=sharing",
    screenshots: ["/images/projects/project-01/autom.jpg"],
    results: ["TODO"],
    workflowNodes: [
      { title: "Lead captured", description: "A new lead enters the workflow." },
      { title: "Lead qualified", description: "The lead is checked against the agreed criteria." },
      { title: "Added to CRM", description: "The qualified record is created or updated." },
      { title: "Team notified", description: "Relevant people receive the alert." },
      { title: "Reported and tracked", description: "The outcome is recorded for reporting." },
    ],
  },
  {
    slug: "brandify",
    title: "Brandify: AI-Powered Content Creation SaaS",
    category: "AI Software Development / SaaS",
    origin: "Personal product, live",
    short:
      "A SaaS that learns a creator's niche, audience and goals, then generates personalized content ideas.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Google Gemini API", "Paystack", "Upstash Redis", "Vercel"],
    problem: "Creators struggle to know what to post, and planning content takes time.",
    objective: "Cut the work of planning content with ideas personalized to each creator.",
    solution:
      "Onboarding captures creator type, niche, audience size, goals and struggles. A Gemini-powered engine turns that into personalized ideas, each with a hook, concept, format, platform fit, first step, recommended tools and an effort estimate.",
    actualFeatures: [
      "Google, X and email sign-in with protected routes",
      "Personalized onboarding",
      "AI idea generation with validated structured output",
      "Saving and managing ideas with status",
      "Dashboard with analytics charts",
      "Paystack subscription plans (Starter, Pro, Creator) with signed-webhook verification",
      "Per-user rate limiting",
    ],
    plannedImprovements: [
      "A post-writing flow with tone selection",
      "A daily posting plan with viral hooks and a posting-frequency choice",
      "Tool guidance inside generated ideas",
    ],
    capabilities: [
      "AI idea generation",
      "Personalized onboarding",
      "Protected authentication",
      "Subscription billing",
      "Rate limiting",
      "Saved idea management",
    ],
    demonstrates: [
      "AI product development",
      "Full-stack SaaS architecture",
      "Authentication and authorization",
      "Billing and webhooks",
      "AI output validation",
    ],
    liveUrl: "https://brandify-jade.vercel.app/",
    codeUrl: "https://github.com/Darlucian/Brandify",
    walkthroughVideo: "https://lnkd.in/p/ehtwFEFG",
    screenshots: ["/images/projects/project-01/bra.jpg"],
    results: ["Live in production with early users"],
  },
  {
    slug: "ai-product-ads",
    title: "AI Product Advertisements & Launch Videos",
    category: "AI Video Production / Creative Advertising",
    origin: "Personal concept work",
    short: "AI-powered promotional videos and launch videos for branded products.",
    technologies: ["Google Flow", "Veo", "Professional video editing software"],
    problem: "Product brands need engaging video, and many small teams have no production crew.",
    objective: "Create cinematic, product-focused promotional videos using AI video tools.",
    solution: "AI-generated product visuals and scenes, directed and edited into finished ads and launch videos.",
    tools: ["Google Flow", "Veo", "Professional video editing software"],
    demonstrates: [
      "AI video generation",
      "Creative direction",
      "Product visualization",
      "Commercial storytelling",
      "Marketing content production",
      "Video editing",
    ],
    capabilities: ["AI product visuals", "Promotional videos", "Launch videos", "Short-form advertising"],
    screenshots: ["/images/projects/project-01/ava.jpg"],
    results: ["TODO"],
    walkthroughVideo: "https://www.instagram.com/dar_ling_khan/",
  },
];

export const testimonials: Array<{
  quote: string;
  name: string;
  role: string;
  source: string;
  draft: boolean;
}> = [
  { quote: "TODO", name: "TODO", role: "TODO", source: "TODO", draft: true },
  { quote: "TODO", name: "TODO", role: "TODO", source: "TODO", draft: true },
  { quote: "TODO", name: "TODO", role: "TODO", source: "TODO", draft: true },
];

export const seo = {
  title: "Iroegbu Darlington | AI Automation & AI Software Developer",
  description:
    "AI solutions developer building business automation, Make.com and API integrations, AI-powered software and AI product videos for startups and agencies.",
  locale: "en_US",
  ogImage: "/images/og/home.jpg",
  themeColor: "gold",
};

export function isTodo(value: string | undefined): boolean {
  return !value || value.trim() === "true";
}

export function isRenderableDraft(draft: boolean, isProduction: boolean): boolean {
  return !draft || !isProduction;
}
