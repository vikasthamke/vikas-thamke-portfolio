/**
 * Central type definitions for the portfolio.
 * All content in `src/data` conforms to these shapes so pages stay thin.
 */

export type ProjectCategory =
  | "Real-Time Streaming"
  | "Lakehouse & ELT"
  | "Analytics Engineering"
  | "Machine Learning";

export interface ProjectMetric {
  /** e.g. "10,000+" */
  value: string;
  /** e.g. "ride events processed" */
  label: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  /** Small caption under the label, e.g. the service name */
  sublabel?: string;
  /** Layer used to color-code the node */
  kind: "source" | "ingest" | "process" | "store" | "serve";
}

export interface PipelineDiagram {
  title: string;
  nodes: DiagramNode[];
  /** Pairs of node ids describing the data flow */
  edges: [string, string][];
}

export interface StarStory {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  featured: boolean;
  /** Cloud/platform badges shown on cards */
  stack: string[];
  metrics: ProjectMetric[];
  businessProblem: string;
  dataset: string;
  pipelineDesign: string[];
  engineeringDecisions: { decision: string; rationale: string }[];
  challenges: string[];
  dataQuality: string[];
  scalability: string;
  lessonsLearned: string[];
  resumeBullets: string[];
  star: StarStory;
  diagram: PipelineDiagram;
  sqlExample?: { title: string; code: string };
  githubUrl?: string; // TODO: add repository URL
  liveUrl?: string; // TODO: add live demo URL if available
  docsUrl?: string; // TODO: add documentation URL if available
}

export interface SkillCategory {
  title: string;
  icon: string; // lucide icon name resolved in the component
  skills: Skill[];
}

export interface Skill {
  name: string;
  /** Honest, label-based proficiency — no fake percentages. */
  level: "Production" | "Hands-on" | "Familiar";
}

export interface ExperienceItem {
  role: string;
  company: string;
  meta?: string; // e.g. "Remote · MedTech"
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  detail?: string;
  year?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  status?: "earned" | "in-progress" | "planned";
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
  draft?: boolean;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
}

export interface GitHubProfile {
  public_repos: number;
  followers: number;
  html_url: string;
  avatar_url: string;
}
