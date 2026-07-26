type NavItem = {
  label: string;
  sectionId: string;
};

type SocialLink = {
  label: "Email" | "LinkedIn" | "GitHub";
  href: string;
  external: boolean;
};

export type Project = {
  number: string;
  slug: "attend" | "medable" | "qa-assessment";
  title: string;
  category: string;
  date: string;
  context: string;
  summary: string;
  contributions: readonly string[];
  technologies: readonly string[];
};

type Experience = {
  date: string;
  company: string;
  role: string;
  summary: string;
  current?: boolean;
};

type Principle = {
  number: string;
  title: string;
  description: string;
};

type SkillGroup = {
  number: string;
  label: string;
  skills: readonly string[];
};

export const navItems: readonly NavItem[] = [
  { label: "Work", sectionId: "work" },
  { label: "Experience", sectionId: "experience" },
  { label: "How I Work", sectionId: "how-i-work" },
  { label: "Skills", sectionId: "skills" },
  { label: "About", sectionId: "about" },
  { label: "Contact", sectionId: "contact" },
];

export const socialLinks: readonly SocialLink[] = [
  {
    label: "Email",
    href: "mailto:dbazina71@yahoo.com",
    external: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/davor-bazina/",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/dbazin00",
    external: true,
  },
];

export const projects: readonly Project[] = [
  {
    number: "01",
    slug: "attend",
    title: "Attend",
    category: "Workforce Management Platform",
    date: "2025–Present",
    context:
      "Attend is a workforce and time-management platform used by more than 200 organizations across hospitality and other industries.",
    summary:
      "I work across feature delivery, integrations, authentication, interface modernization, deployment, and ongoing production support.",
    contributions: [
      "Full-stack feature development",
      "REST APIs and external integrations",
      "Authentication and Single Sign-On",
      "UI modernization",
      "Bug fixing",
      "Performance improvements",
      "Deployment",
      "Production support",
      "Collaboration with clients and support teams",
    ],
    technologies: [
      "Grails",
      "Groovy",
      "GSP",
      "JavaScript",
      "HTML",
      "CSS",
      "SQL",
      "REST APIs",
      "Linux",
      "Tomcat",
    ],
  },
  {
    number: "02",
    slug: "medable",
    title: "Medable Clinical Trial Platform",
    category: "Client project through Studion",
    date: "2021–2024",
    context: "Frontend engineering delivered through Studion as a client engagement.",
    summary:
      "I developed and maintained more than 100 standardized clinical trial questionnaires for the Medable clinical trial platform, supporting pharmaceutical companies including GSK, Lilly, and AbbVie.",
    contributions: [
      "Questionnaire implementation",
      "Frontend business logic",
      "Validation rules",
      "Maintenance",
      "Bug fixing",
      "Feature and content updates",
      "Collaboration with QA engineers",
      "Collaboration with project managers and developers",
      "Collaboration with non-technical stakeholders",
      "Onboarding support",
      "Technical and process documentation",
    ],
    technologies: ["React", "JavaScript", "Node.js", "MongoDB", "HTML", "CSS", "GitLab"],
  },
  {
    number: "03",
    slug: "qa-assessment",
    title: "QA Assessment Platform",
    category: "Internal recruitment tooling",
    date: "2025",
    context: "Internal recruitment and QA assessment tooling developed at Studion.",
    summary:
      "Developed frontend functionality for an internal QA assessment platform containing intentionally introduced software defects that candidates were expected to identify, reproduce, and report.",
    contributions: [
      "Frontend feature development",
      "Realistic software-defect scenarios",
      "Collaboration with QA engineers",
      "Translating testing scenarios into candidate exercises",
      "Improving assessment consistency",
    ],
    technologies: ["Next.js", "TypeScript", "React"],
  },
];

export const experience: readonly Experience[] = [
  {
    date: "April 2025–Present",
    company: "Hotel’s Touch",
    role: "Software Engineer",
    summary:
      "Building and supporting Attend across feature delivery, external integrations, authentication, interface modernization, deployment, and production operations.",
    current: true,
  },
  {
    date: "January 2025–April 2025",
    company: "Studion",
    role: "Software Engineer",
    summary:
      "Returned to support internal product initiatives and recruitment tooling, including frontend work for a QA assessment platform.",
  },
  {
    date: "June 2021–August 2024",
    company: "Studion",
    role: "Software Engineer",
    summary:
      "Delivered frontend engineering for the Medable client project, maintaining standardized clinical trial questionnaires and collaborating across QA, delivery, and stakeholder teams.",
  },
];

export const principles: readonly Principle[] = [
  {
    number: "01",
    title: "Ownership",
    description:
      "I prefer taking features from initial requirements through implementation, testing, deployment, and post-release support.",
  },
  {
    number: "02",
    title: "Practical architecture",
    description:
      "I prefer maintainable solutions that solve the current problem without introducing unnecessary complexity. When requirements are likely to evolve, I try to leave clear extension points rather than over-engineering the initial implementation.",
  },
  {
    number: "03",
    title: "Quality and speed",
    description:
      "I move quickly where the risk is low and invest more design and testing effort where mistakes would be expensive.",
  },
  {
    number: "04",
    title: "AI-assisted development",
    description:
      "I use tools such as Codex to explore solutions, break down complex tasks, reduce repetitive work, and identify potential edge cases. AI-generated output is manually reviewed, tested, and adapted before integration.",
  },
  {
    number: "05",
    title: "Collaboration",
    description:
      "I work comfortably with developers, QA engineers, project managers, support teams, clients, and non-technical stakeholders.",
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    number: "01",
    label: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    number: "02",
    label: "Backend",
    skills: ["Node.js", "Grails", "Groovy", "REST APIs", "Authentication", "Single Sign-On"],
  },
  {
    number: "03",
    label: "Data",
    skills: ["PostgreSQL", "SQL", "MongoDB", "Prisma"],
  },
  {
    number: "04",
    label: "Delivery",
    skills: ["Git", "GitLab", "Docker", "Linux", "Tomcat", "CI/CD"],
  },
];
