// Single source of truth for all site content.
// Edit this file to update the resume, projects, and links. No JSX changes needed.

export interface Link {
  label: string;
  href: string;
}

export interface SocialLink extends Link {
  icon: "github" | "linkedin" | "x" | "email";
}

export interface ExperienceGroup {
  title: string;
  /** Links the group to a project (stack, tagline, case-study modal). */
  projectId?: string;
  bullets: string[];
}

export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  /** "YYYY-MM", used to show time in role. */
  start: string;
  /** "YYYY-MM"; omit while current. */
  end?: string;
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
  /** Closed-source client/company work, no public repo or demo. */
  private?: boolean;
  github?: string;
  live?: string;
  images?: string[];
  /** Blog post slugs (src/content/blog/posts.ts) with the in-depth engineering write-up. */
  posts?: string[];
}

export interface Interest {
  label: string;
  detail: string;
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
  location: "Pakistan",
  availability: "Open to projects and connections",
  email: "ahadcodes.dev@gmail.com",
  resumeUrl: "/resume.pdf",
  siteUrl: "https://abdulahad.me",
  headline: "Full-stack engineer with 1.5 years of production experience.",
  subheadline:
    "I build a multi-tenant ERP serving real businesses, from architecture to deployment.",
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
    "I'm a full-stack software engineer based in Multan, Pakistan. I own features end to end: the PostgreSQL schema, the Node.js and TypeScript APIs, and the React screens on top. I like problems that come with real-world rules attached, such as tax compliance, units of measure, and accounts that have to reconcile. AI tools like Claude Code are part of my daily workflow, and I test what I ship with Vitest. I write about the engineering behind these systems on my blog.",
  journey:
    "I started with C++ and data structures at university, moved into web development, and graduated in Information Technology. My first role put me on a greenfield ERP as its primary engineer, so I made architecture decisions early and then supported them in production with real businesses depending on them. Now I'm focused on systems as a whole and on documenting the engineering behind what I build.",
  /** Shown in the About "At a glance" list. */
  basedIn: "Multan, Pakistan",
  focus: "Systems as a whole",
  interests: [
    { label: "Football", detail: "Real Madrid supporter, and FC matches with friends." },
    {
      label: "Gaming",
      detail:
        "Competitive games through my teens (peak Ascendant in Valorant), plus story games like RDR2, The Last of Us, and GTA.",
    },
    { label: "Shows", detail: "Breaking Bad, Game of Thrones, Peaky Blinders, MobLand, Vikings, and more." },
  ] as Interest[],
};

export const experience: Experience[] = [
  {
    company: "DevVibe",
    location: "Multan, Pakistan",
    role: "Associate Software Engineer",
    period: "July 2025 – Present",
    start: "2025-07",
    groups: [
      {
        title: "Sadahisab (POS & ERP)",
        projectId: "sadahisab",
        bullets: [
          "Primary engineer on Sadahisab, a multi-tenant POS and ERP system now serving 25 paying businesses",
          "Integrated Pakistan's FBR and PRA APIs for automated, tax-compliant invoice generation",
          "Built inventory module supporting multi-UOM, barcode scanning, and batch/lot tracking",
          "Designed accounting core managing ledgers, vouchers, and credit/cash reconciliation",
          "Delivered analytics dashboard for real-time sales insights across multiple branches",
        ],
      },
      {
        title: "Held",
        projectId: "held",
        bullets: [
          "Built the library module with an admin dashboard, letting users and admins publish HTML-powered content libraries",
          "Built the community module: users join and leave communities, admins manage members, and members post, react, and comment",
          "Implemented cursor-based pagination across feeds and listings",
          "Used PostgreSQL full-text search to find the right library posts and sections",
        ],
      },
      {
        title: "EMASS Toolkit",
        projectId: "emass",
        bullets: [
          "Built the end-to-end release portal where the client publishes releases for its hardware, organised by product and IDE",
          "Built version-grouped uploads for installers and documentation, with releases stored and managed in OCI Object Storage",
          "Integrated an email service and built a worker that sends bulk emails to users for new releases and rollbacks",
          "Integrated HubSpot into the portal",
          "Added infinite scroll backed by cursor-based pagination",
        ],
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
    role: "Primary engineer, from architecture to deployment",
    problem:
      "Retail businesses in Pakistan need tax-compliant invoicing (FBR/PRA), stock control, and bookkeeping across branches, usually spread over separate tools.",
    outcome: "In production with 25 businesses running daily sales, inventory, and accounts on it.",
    highlights: [
      "FBR and PRA API integration for automated, compliant invoices",
      "Inventory with multi-UOM, barcode scanning, and batch/lot tracking",
      "Accounting core: ledgers, vouchers, credit/cash reconciliation",
      "Multi-branch analytics dashboard with real-time sales insights",
    ],
    stack: ["Node.js", "Express", "React", "PostgreSQL", "Prisma", "OCI"],
    featured: true,
    private: true,
    posts: ["multi-tenancy-sadahisab"],
  },
  {
    id: "held",
    name: "Held",
    tagline: "Community app for people with mental disabilities",
    context: "DevVibe",
    role: "Backend engineer",
    problem:
      "A safe, simple space where users can find resources and connect with a supportive community.",
    outcome: "Backend for the app's content library and communities, from admin publishing to posts, reactions, and comments.",
    highlights: [
      "Library module with an admin dashboard for HTML-powered content",
      "Communities: join, leave, and admin member management",
      "Posts, reactions, and comments",
      "Cursor-based pagination and PostgreSQL full-text search",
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
      "Releases organised by product and IDE",
      "Installers and documentation grouped by version in OCI Object Storage",
      "Email worker for bulk release and rollback announcements",
      "HubSpot integration, infinite scroll with cursor-based pagination",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Vitest", "OCI", "HubSpot"],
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
  { category: "Database", items: ["PostgreSQL", "Prisma ORM"] },
  { category: "Cloud / DevOps", items: ["Oracle Cloud (OCI)", "OCI Object Storage", "Linux", "Git"] },
  { category: "AI & Tools", items: ["Claude Code", "OpenCode", "Agentic AI workflows"] },
];

export const education: Education[] = [
  {
    degree: "BS Information Technology",
    institution: "Muhammad Nawaz Sharif University of Agriculture, Multan",
    period: "2021 – 2025",
    grade: "CGPA 3.9",
  },
];
