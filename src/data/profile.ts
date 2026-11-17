// Single source of truth for all site content.
// Edit this file to update the resume, projects, and links — no JSX changes needed.

export interface Link {
  label: string;
  href: string;
}

export interface SocialLink extends Link {
  icon: "github" | "linkedin" | "x" | "email";
}

export interface ExperienceGroup {
  title: string;
  bullets: string[];
}

export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  groups: ExperienceGroup[];
}

export type ProjectStatus = "Production" | "Completed";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  status?: ProjectStatus;
  context: string; // e.g. "DevVibe" or "Final Year Project"
  role: string;
  problem: string;
  outcome: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
  /** Closed-source client/company work — no public repo or demo. */
  private?: boolean;
  github?: string;
  live?: string;
  images?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  grade?: string;
}

export const person = {
  name: "Abdul Ahad",
  role: "Software Engineer",
  location: "Multan, Pakistan",
  availability: "Open to remote and Gulf roles",
  email: "ahadcodes.dev@gmail.com",
  resumeUrl: "/resume.pdf",
  siteUrl: "https://abdulahad.me",
  headline: "Full-stack engineer with 1.5 years of production experience.",
  subheadline:
    "I built a multi-tenant ERP serving real businesses in Pakistan — from architecture to deployment.",
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/ahadcodes7", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdulahad710/", icon: "linkedin" },
  { label: "X (Twitter)", href: "https://x.com/d7_fluke", icon: "x" },
  { label: "Email", href: `mailto:${person.email}`, icon: "email" },
];

export const nav: Link[] = [
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  aboutMe:
    "I'm a full-stack engineer based in Multan, Pakistan. Over the past year and a half I've been the primary developer on a production ERP system serving retail businesses across Pakistan — building everything from FBR-compliant invoicing to multi-branch inventory and real-time analytics. My stack is PERN: PostgreSQL, Express, React, Node.js. I work heavily with AI-assisted development workflows and write publicly about what that actually looks like in production, not in demos.",
  journey:
    "I started with C++ and data structures in university, moved into web development, and graduated with a 3.9 CGPA in Information Technology. My first role put me in the deep end — sole developer on a greenfield ERP product with no senior engineer to fall back on. That year taught me more about building real software than any coursework did. I'm now focused on backend systems, AI-native development workflows, and building in public.",
};

export const experience: Experience[] = [
  {
    company: "DevVibe",
    location: "Multan, Pakistan",
    role: "Associate Software Engineer",
    period: "July 2025 – Present",
    groups: [
      {
        title: "Sadahisab — POS & ERP",
        bullets: [
          "Primary engineer on Sadahisab, a multi-tenant POS and ERP system now serving 25 paying businesses",
          "Integrated Pakistan's FBR and PRA APIs for automated, tax-compliant invoice generation",
          "Built inventory module supporting multi-UOM, barcode scanning, and batch/lot tracking",
          "Designed accounting core managing ledgers, vouchers, and credit/cash reconciliation",
          "Delivered analytics dashboard for real-time sales insights across multiple branches",
        ],
      },
      {
        title: "Held & EMASS Toolkit",
        bullets: [
          "Built the backend for Held, a mobile app for people with mental disabilities — library, community feed, posts, reactions, and comments",
          "Built the EMASS release toolkit for IDE items and their versions, with installers and documentation kept in secured OCI storage per version",
        ],
      },
      {
        title: "Team",
        bullets: ["Onboarded and mentored one intern as team grew"],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "sadahisab",
    name: "Sadahisab",
    tagline: "Multi-tenant POS & ERP for Pakistani retail",
    status: "Production",
    context: "DevVibe",
    role: "Primary engineer — architecture to deployment",
    problem:
      "Retail businesses in Pakistan need tax-compliant invoicing (FBR/PRA), stock control, and bookkeeping across branches — usually spread over separate tools.",
    outcome: "In production with 25 businesses running daily sales, inventory, and accounts on it.",
    highlights: [
      "FBR and PRA API integration for automated, compliant invoices",
      "Inventory with multi-UOM, barcode scanning, and batch/lot tracking",
      "Accounting core: ledgers, vouchers, credit/cash reconciliation",
      "Multi-branch analytics dashboard with real-time sales insights",
    ],
    stack: ["Node.js", "Express", "React", "PostgreSQL"],
    featured: true,
    private: true,
  },
  {
    id: "held",
    name: "Held",
    tagline: "Community app for people with mental disabilities",
    context: "DevVibe",
    role: "Backend engineer",
    problem:
      "A safe, simple space where users can find resources and connect with a supportive community.",
    outcome: "Backend powering the library, community feed, and engagement features of the mobile app.",
    highlights: [
      "Resource library",
      "Community feed with posting",
      "Reactions and comments",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Vitest", "OCI"],
    private: true,
  },
  {
    id: "emass",
    name: "EMASS Toolkit",
    tagline: "Release management for IDE items",
    context: "DevVibe",
    role: "Engineer",
    problem:
      "IDE items ship many releases, each with installers and documentation that must be versioned and distributed securely.",
    outcome: "Every release has its installers and docs stored per version in secured OCI storage.",
    highlights: [
      "Items with versioned releases",
      "Installers and documentation attached per version",
      "Secured OCI object storage",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Vitest", "OCI"],
    private: true,
  },
  {
    id: "joblix",
    name: "Joblix",
    tagline: "Full-stack job portal with AI features",
    status: "Completed",
    context: "Final Year Project",
    role: "Full-stack developer",
    problem: "Connect job seekers and recruiters with role-based workflows and AI-assisted profiles.",
    outcome: "Complete hiring flow: posting, search, applications, tracking, and notifications.",
    highlights: [
      "JWT auth with Google OAuth, OTP, and password reset",
      "Custom email domain via Mailgun",
      "AI profile completion, ATS scoring, and job description generation (Gemini)",
      "Notifications for recruiters and applicants",
    ],
    stack: ["Next.js", "React Query", "Node.js", "Express", "PostgreSQL", "Prisma", "Gemini API"],
    github: "https://github.com/ahadcodes7/fyp",
    images: [
      "https://res.cloudinary.com/dvmyuuouh/image/upload/v1749147572/ajyf2ezgt09dw4ymgdyv.png",
      "https://res.cloudinary.com/dvmyuuouh/image/upload/v1749147925/z13x5sel6lgckeqctccq.png",
      "https://res.cloudinary.com/dvmyuuouh/image/upload/v1749147691/csp2yow1vwnr3nlkk93m.png",
      "https://res.cloudinary.com/dvmyuuouh/image/upload/v1749147959/acefvhkw5qiovz8k8njl.png",
      "https://res.cloudinary.com/dvmyuuouh/image/upload/v1749149555/yy3iyjslmjuxl8uouq3q.png",
      "https://res.cloudinary.com/dvmyuuouh/image/upload/v1749147753/g3lr1nwlf8nk2sivemgx.png",
    ],
  },
];

export const skills: SkillGroup[] = [
  { category: "Backend", items: ["Node.js", "Express", "TypeScript", "REST APIs", "Vitest"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "React Query"] },
  { category: "Database", items: ["PostgreSQL", "Prisma ORM", "Redis"] },
  { category: "Cloud / DevOps", items: ["Docker", "OCI Object Storage", "Linux", "Git"] },
  { category: "AI & Tools", items: ["OpenCode", "Agentic AI workflows", "Gemini API"] },
];

export const education: Education[] = [
  {
    degree: "BS Information Technology",
    institution: "Muhammad Nawaz Sharif University of Agriculture, Multan",
    period: "2021 – 2025",
    grade: "CGPA 3.9",
  },
];
