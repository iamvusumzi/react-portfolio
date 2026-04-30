export interface Project {
  title: string;
  description: string;
  tech: string[];
  githubLink: string;
  liveDemoLink?: string;
  image?: string;
}

export interface service {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export type Approach = service;

export const approach: Approach[] = [
  {
    title: "I build with control plane mindset.",
    description:
      "Every system I build is designed to be observable, configurable, and self-sufficient. Inspired by my time at Amazon, I treat operational excellence as a first-class concern — not an afterthought. That means structured logging, automated error handling, and configurable behaviour via UI or config, so you're not dependent on an engineer for every operational decision.",
  },
  {
    title: "I own problems end-to-end.",
    description:
      "From architecture design to deployment, I take full ownership of what I build. My background spans backend services, cloud infrastructure, frontend interfaces, and operational tooling — so I can move across the stack without dropping context or creating handoff gaps.",
  },
  {
    title: " I work the way production demands.",
    description:
      "Clean architecture, unit tested to a high standard, documented, and built for the next engineer. I've been oncall. I know what it costs when systems aren't built with care — and I build accordingly.",
  },
];

export const services: service[] = [
  {
    title: "Serverless Backend Development",
    description:
      "I design and build event-driven backend systems on AWS — Lambda, SQS, API Gateway — using Java and Python. Where needed, I extend into the frontend with React and TypeScript, delivering full backend-to-UI solutions built for reliability and low operational overhead.",
  },
  {
    title: "Cloud Infrastructure & Integration",
    description:
      "From Cognito-backed auth flows to RDS data layers and Terraform-managed infrastructure, I wire together the AWS services your product needs to run in production.",
  },
  {
    title: "Operational Resilience & Observability",
    description:
      "I build systems with observability baked in — structured logging, automated error handling, and configurable control planes — so your team spends less time firefighting.",
  },
];

export const projects: Project[] = [
  {
    title: "JobHunter ",
    description:
      "A serverless, event-driven job discovery and scoring platform featuring cost-optimised edge delivery, asynchronous ingestion and processing, resilient data pipelines, and quota-aware AI integration designed for reliability and observability.",
    tech: [
      "Java (Spring Boot)",
      "Python",
      "React, AWS Lambda, SQS, CloudFront",
      "Neon (PostgreSQL)",
      "Gemini AI",
    ],
    githubLink: "https://github.com/iamvusumzi/jobhunter-system",
    liveDemoLink: "https://dczhxohh0tth3.cloudfront.net/",
    image:
      "https://res.cloudinary.com/dmux2iw2e/image/upload/v1768744749/jobhunter-landing_p3nsj2.png",
  },
  {
    title: "Pizza Pulse",
    description:
      "A fast, API-driven pizza ordering application that allows users to browse a live menu, manage a cart, place priority or standard orders, and track deliveries by order ID, delivering a complete end-to-end ordering experience without authentication or online payments.",
    tech: ["JavaScript", "React", "React Router", "Redux", "Tailwind CSS"],
    githubLink: "https://github.com/iamvusumzi/react-pizza-pulse",
    liveDemoLink: "https://react-pizza-pulse.netlify.app/",
    image:
      "https://res.cloudinary.com/dmux2iw2e/image/upload/v1768746869/getulio-moraes-Wz3u9_GtkWc-unsplash_dah9fn.jpg",
  },
  {
    title: "DevHub CLI",
    description:
      "A developer-focused command-line tool for capturing, organising, and retrieving technical knowledge, enabling engineers to store insights locally and seamlessly sync notes, decisions, and ideas to Notion for easy reference.",
    tech: ["Python", "FastAPI", "Notion API", "JSON"],
    githubLink: "https://github.com/iamvusumzi/devhub",
    liveDemoLink: "https://github.com/iamvusumzi/devhub/blob/main/README.md",
    image:
      "https://res.cloudinary.com/dmux2iw2e/image/upload/v1768746436/dh_kx13tx.png",
  },
];

export const skills: string[] = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "Spring Boot",
  "FastAPI",
  "React",
  "HTML",
  "CSS",
  "AWS",
  "Linux",
  "Docker",
  "PostgreSQL",
  "Distributed Systems",
  "High Scale Systems",
  "Cloud Computing",
  "RESTful APIs",
  "Agile Methodologies",
  "Git",
  "Github",
  "Tailwind CSS",
];

export const contactInfo = {
  email: "vmsengana2@gmail.com",
  phone: "+27 72 366 3216",
  github: "https://github.com/iamvusumzi",
  linkedin: "https://linkedin.com/in/iamvusumzi",
  twitter: "https://x.com/iamvusumzi",
  resume: "https://cvdesignr.com/p/6977b5b267b30",
};
