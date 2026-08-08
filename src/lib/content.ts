// ---------------------------------------------------------------------------
// ✏️  All portfolio content lives here. Edit freely — the page updates live.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Javier Benitez",
  role: "Platform Engineer",
  company: "Kry / LIVI",
  tagline: "Platform engineering for reliable, faster-moving teams",
  photo: "/images/javier-profile.jpg",
  intro:
    "I'm a Platform Engineer at Kry / LIVI with 10 years of experience building cloud platforms, developer tooling, data platforms, and distributed systems. I focus on the infrastructure and workflows that let engineering teams ship confidently in production.",
};

export const about = {
  heading: "I build platforms that make hard engineering work easier to operate.",
  paragraphs: [
    "At Kry I've worked across platform engineering, backend systems, ML infrastructure, data platforms, reliability, and developer experience during a period of fast growth. Recent work includes modernising the data platform with Dagster, dbt, and Sling; introducing ephemeral test environments; improving AWS database access through IAM-authenticated RDS Proxy; and leading production incident response.",
    "I like work that sits between systems and people: technical enough to demand good architecture, and practical enough that the success metric is whether other engineers can move faster with fewer surprises. That has led me into ADRs, internal tooling, MCP registries, AI-assisted code review workflows, observability, and production migrations where the quiet result matters more than the launch noise.",
  ],
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer, Platform Engineering",
    company: "Kry / LIVI",
    period: "Sep 2020 - Present",
    points: [
      "Drive cross-team platform initiatives across developer experience, data platforms, reliability, and AWS cloud infrastructure.",
      "Modernise Kry's data platform by migrating from a legacy proprietary orchestration system to Dagster, dbt, and Sling, simplifying operations and moving Analytics toward self-service workflows.",
      "Introduced ephemeral test environments so teams can provision isolated environments on demand instead of depending on long-lived shared infrastructure.",
      "Drove production service migration to IAM-authenticated RDS Proxy, improving database access security, operational consistency, and connection management.",
      "Serve as rotating Incident Commander for production incidents, coordinating response, communication, and post-incident improvements.",
      "Lead development of an organisation-wide AI-assisted code review platform that combines repository context, engineering standards, and automated review workflows.",
    ],
  },
  {
    role: "Co-Founder & CTO",
    company: "Grape",
    period: "Apr 2020 - Mar 2022",
    points: [
      "Built an ML-powered receipt-scanning and expiry-prediction product using Python and AWS Step Functions.",
      "Owned backend architecture, infrastructure, mobile delivery, and technical decisions from discovery through implementation.",
    ],
  },
  {
    role: "Thesis Worker",
    company: "Eficode",
    period: "Nov 2019 - Sep 2020",
    points: [
      "Researched and implemented zero-downtime database schema migration using Terraform, Aurora MySQL, and Go.",
      "Built Terraform-based infrastructure modules for production systems.",
    ],
  },
  {
    role: "Co-Founder & CTO",
    company: "Trukatu",
    period: "Jan 2019 - Jan 2020",
    points: [
      "Built a peer-to-peer rental platform for outdoor equipment, owning backend services, mobile delivery, and cloud infrastructure.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Vipera Plc",
    period: "Oct 2017 - Jul 2018",
    points: [
      "Tech lead on multiple fintech projects, contributing to architecture and system design.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  stack: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    title: "Data Platform Modernisation",
    description:
      "Migrating a legacy proprietary orchestration system to a more maintainable platform built around Dagster, dbt, and Sling, with clearer operations and more self-service analytics workflows.",
    stack: ["Dagster", "dbt", "Sling", "AWS"],
  },
  {
    title: "AI-Assisted Code Review",
    description:
      "Leading an organisation-wide developer tooling initiative that combines repository context, engineering standards, and automated review flows before human review.",
    stack: ["LLMs", "Developer Experience", "MCP", "Automation"],
  },
  {
    title: "Ephemeral Test Environments",
    description:
      "Introduced on-demand isolated environments that reduce reliance on shared long-lived infrastructure and make integration testing safer for service teams.",
    stack: ["AWS", "CI/CD", "Platform Engineering"],
  },
  {
    title: "Production ML Systems",
    description:
      "Led Kry's first production ML systems across ETL, training, evaluation, A/B testing, deployment, and monitoring.",
    stack: ["SageMaker", "ETL", "A/B Testing", "Monitoring"],
  },
  {
    title: "Zero-Downtime Data Migrations",
    description:
      "Designed migration paths for high-availability production systems handling hundreds of millions of rows without service interruption.",
    stack: ["Aurora", "Terraform", "Go", "Reliability"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Cloud & Infrastructure",
    items: ["AWS", "ECS", "Fargate", "Aurora/RDS", "RDS Proxy", "IAM", "Terraform", "Docker", "GCP"],
  },
  {
    group: "Platform Engineering",
    items: ["Developer Experience", "Internal Platforms", "Infrastructure as Code", "CI/CD", "GitHub Actions", "Observability", "Datadog", "Incident Response"],
  },
  {
    group: "Data & AI Platforms",
    items: ["Dagster", "dbt", "Sling", "AWS Step Functions", "SageMaker", "ETL", "Model Deployment", "Model Evaluation"],
  },
  {
    group: "Programming",
    items: ["Java", "Go", "Python", "Spring Boot", "Vert.x", "Distributed Systems"],
  },
];

export const education = [
  {
    degree: "MSc, Cloud Computing & Services",
    school: "EIT Digital (Aalto University & KTH Royal Institute of Technology)",
    period: "2018 - 2020",
  },
  {
    degree: "BSc, Computer Engineering",
    school: "Technical University of Madrid",
    period: "2012 - 2017",
  },
];

export const languages = [
  { language: "Spanish", level: "Native" },
  { language: "English", level: "C2" },
];

export const connect = {
  heading: "Connect",
  sub: "I'm always happy to talk platform engineering, developer experience, data platforms, reliability, or thoughtful uses of AI in engineering workflows.",
  links: [
    {
      label: "Email",
      value: "javier.benitezf51@gmail.com",
      href: "mailto:javier.benitezf51@gmail.com",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/javierbf",
      href: "https://www.linkedin.com/in/javierbf/",
    },
    {
      label: "GitHub",
      value: "github.com/javib51",
      href: "https://github.com/javib51",
    },
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
];
