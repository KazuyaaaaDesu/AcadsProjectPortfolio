import type { IconType } from "react-icons";
import { FaCode, FaServer, FaTerminal, FaUsersCog } from "react-icons/fa";
import { SiGit, SiNextdotjs, SiPrisma, SiReact, SiTypescript } from "react-icons/si";

export interface ExperienceResponsibility {
  title: string;
  description: string;
  icon: IconType;
  iconContainerClass: string;
}

export interface ExperienceTechnology {
  name: string;
  icon: IconType;
  color: string;
}

export interface Experience {
  code: string;
  category: string;
  role: string;
  company: string;
  companyLogo: string;
  companyLogoAlt: string;
  employmentType: string;
  summary: string;
  responsibilities: ExperienceResponsibility[];
  technologies: ExperienceTechnology[];
  platformUrl: string;
}

export interface ExperienceLearning {
  number: string;
  category: string;
  title: string;
  description: string;
  color: string;
}

export const experienceData: Experience[] = [
  {
    code: "EXP_001",
    category: "WORK EXPERIENCE",
    role: "Junior Developer",
    company: "Arcana Learning & Process Solutions",
    companyLogo: "images/ALPS_Logo-06.png",
    companyLogoAlt: "Arcana Learning and Processes Solutions",
    employmentType: "INTERNSHIP",
    summary:
      "Worked as a Junior Developer during my internship, contributing to the development of B2B administrative pages and web-based interfaces.",
    responsibilities: [
      {
        title: "B2B Administrative Pages",
        description:
          "Developed administrative pages designed for business-to-business workflows, focusing on usability, structure, and maintainable front-end implementation.",
        icon: FaCode,
        iconContainerClass:
          "border-blue-400/20 bg-blue-400/[0.04] text-blue-400",
      },
      {
        title: "React Development",
        description:
          "Built reusable interface components and page layouts using React while working within an existing development workflow.",
        icon: SiReact,
        iconContainerClass:
          "border-cyan-400/20 bg-cyan-400/[0.04] text-cyan-400",
      },
      {
        title: "TypeScript",
        description:
          "Used TypeScript to create structured, type-safe front-end code and maintain consistency throughout the application.",
        icon: SiTypescript,
        iconContainerClass:
          "border-purple-400/20 bg-purple-400/[0.04] text-purple-400",
      },
    ],
    technologies: [
      { name: "React", icon: SiReact, color: "text-cyan-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
      { name: "Frontend Development", icon: FaCode, color: "text-purple-400" },
    ],
    platformUrl: "https://arcana-learning.com/",
  },
  {
    code: "EXP_002",
    category: "PROJECT COLLABORATION",
    role: "Full-Stack / Frontend Contributor",
    company: "Archive (BSIS Capstone Management System)",
    companyLogo: "images/bsis-archive-logo.png",
    companyLogoAlt: "Archive Capstone Management System",
    employmentType: "Full-Stack Volunteer Developer",
    summary:
      "Contributed to the development of Archive, a full-stack capstone lifecycle platform built to centralize section management, milestone tracking, defense scheduling, and repository archiving.",
    responsibilities: [
      {
        title: "Role-Scoped Interface & Dashboards",
        description:
          "Built responsive, role-based views and workflow interfaces for administrators, faculty coordinators, advisers, and student capstone groups.",
        icon: SiNextdotjs,
        iconContainerClass:
          "border-emerald-400/20 bg-emerald-400/[0.04] text-emerald-400",
      },
      {
        title: "Capstone Lifecycle Workflows",
        description:
          "Implemented interactive UI flows covering section setup, milestone submissions, defense scheduling, and document review states.",
        icon: FaServer,
        iconContainerClass:
          "border-teal-400/20 bg-teal-400/[0.04] text-teal-400",
      },
      {
        title: "Type-Safe Architecture",
        description:
          "Collaborated across a Next.js, TypeScript, and Prisma codebase with structured server actions, soft-delete conventions, and strict type safety.",
        icon: SiTypescript,
        iconContainerClass:
          "border-sky-400/20 bg-sky-400/[0.04] text-sky-400",
      },
    ],
    technologies: [
      { name: "Next.js", icon: SiNextdotjs, color: "text-emerald-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-sky-400" },
      { name: "Prisma", icon: SiPrisma, color: "text-teal-400" },
    ],
    platformUrl: "https://bsis-archive.vercel.app",
  },
  {
code: "EXP_003",
    category: "STUDENT ORGANIZATION · DEV-COR",
    role: "Technical Operations Associate",
    company: "BulSU Computer Science Society — Developer Core Committee",
    companyLogo: "images/ComputerScienceOrg.png",
    companyLogoAlt: "BulSU Computer Science Society",
    employmentType: "TECHNICAL COMMITTEE",
    summary:
      "Served under the Developer Core Committee (DEV-COR) of the BulSU Computer Science Society, supporting technical operations, digital systems, and developer initiatives for the student organization.",
    responsibilities: [
      {
        title: "Technical Operations & System Support",
        description:
          "Managed technical workflows, tooling, and operational logistics for organization-led software initiatives, workshops, and student developer events.",
        icon: FaTerminal,
        iconContainerClass:
          "border-amber-400/20 bg-amber-400/[0.04] text-amber-400",
      },
      {
        title: "Committee Development & Documentation",
        description:
          "Collaborated with fellow committee developers on internal web tools, technical documentation, and maintainable repository standards.",
        icon: FaUsersCog,
        iconContainerClass:
          "border-orange-400/20 bg-orange-400/[0.04] text-orange-400",
      },
      {
        title: "Version Control & Collaboration",
        description:
          "Coordinated feature updates, code reviews, and release readiness across team repositories using structured Git workflows.",
        icon: SiGit,
        iconContainerClass:
          "border-violet-400/20 bg-violet-400/[0.04] text-violet-400",
      },
    ],
    technologies: [
      { name: "Web Development", icon: FaCode, color: "text-amber-400" },
      { name: "Technical Operations", icon: FaTerminal, color: "text-orange-400" },
      { name: "Git", icon: SiGit, color: "text-violet-400" },
    ],
    platformUrl: "https://compsciety.bulsu.org/",
  },
];

export const experienceLearnings: ExperienceLearning[] = [
  {
    number: "01",
    category: "EXPERIENCE",
    title: "Real-world Development",
    description:
      "Experienced working on software intended for real business workflows rather than purely academic projects.",
    color: "text-cyan-400",
  },
  {
    number: "02",
    category: "GROWTH",
    title: "Professional Workflow",
    description:
      "Learned how development decisions, requirements, and implementation come together in a professional environment.",
    color: "text-blue-400",
  },
  {
    number: "03",
    category: "SKILLS",
    title: "Front-End Engineering",
    description:
      "Strengthened my ability to structure, develop, and maintain modern React and TypeScript interfaces.",
    color: "text-purple-400",
  },
];
