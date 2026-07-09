import type { Certification, EducationItem, ExperienceItem, Testimonial } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "Data Engineering & AI Upskilling",
    company: "Self-Directed",
    meta: "Full-time, structured transition into Data Engineering",
    start: "Dec 2024",
    end: "Present",
    summary:
      "Deliberate, project-driven transition from data science into platform-grade data engineering.",
    highlights: [
      "Built 3+ end-to-end production-grade data engineering projects across Azure, AWS, Databricks, and Snowflake — covering ingestion, transformation, and analytics-ready gold-layer delivery.",
      "Implemented real-time and batch data pipelines using Apache Kafka, Apache Spark, and DBT — applying Medallion Architecture (Bronze / Silver / Gold) and SCD Type 2 patterns across multiple project domains.",
      "Explored Generative AI and Large Language Models — built practical use cases integrating AI automation into data workflows and pipeline orchestration.",
    ],
    technologies: [
      "Azure",
      "AWS",
      "Databricks",
      "Delta Lake",
      "Snowflake",
      "Kafka",
      "Spark",
      "dbt",
      "Airflow",
      "Docker",
      "Python",
      "SQL",
    ],
  },
  {
    role: "Data Scientist (Senior Software Engineer)",
    company: "Agatsa Software Pvt. Ltd.",
    meta: "Remote · MedTech — ECG Analytics Platform",
    start: "Jul 2023",
    end: "Nov 2024",
    summary:
      "Owned deep-learning pipelines for a clinical ECG platform — from raw signal to production inference API — while leading a remote engineering team.",
    highlights: [
      "Improved ECG signal classification accuracy by 40% by engineering a CNN-LSTM hybrid deep learning model — designing the full data preprocessing, feature extraction, and model training pipeline in Python.",
      "Enhanced anomaly detection precision by 30% through Minnesota code-based ECG feature extraction, delivering clinically validated signal processing pipelines for real-time diagnostics.",
      "Estimated blood pressure from ECG signals achieving 82% correlation with clinical readings — delivering a production-ready inference pipeline with REST API integration via FastAPI.",
      "Led a cross-functional remote team of 5 engineers with Agile delivery via GitHub, Slack, and Zoom — completing project milestones 2 weeks ahead of schedule.",
    ],
    technologies: ["Python", "Deep Learning", "FastAPI", "REST APIs", "Git", "Agile"],
  },
];

export const education: EducationItem[] = [
  {
    degree: "M.Tech — Computer Science",
    institution: "Indian Institute of Technology (IIT), Kanpur",
    detail: "CPI 8.71 / 10.0",
    year: "Jun 2023",
  },
  {
    degree: "B.Tech — Computer Science",
    institution: "Amity University",
    // TODO: add graduation year for B.Tech
  },
];

/**
 * TODO: No certifications are listed on the current resume.
 * Add earned or in-progress certifications here — e.g.:
 * { title: "DP-203: Azure Data Engineer Associate", issuer: "Microsoft",
 *   date: "2026", verificationUrl: "https://...", status: "in-progress" }
 */
export const certifications: Certification[] = [];

/**
 * TODO: Collect 2–3 short testimonials from former colleagues or managers
 * (LinkedIn recommendations work well) and add them here.
 */
export const testimonials: Testimonial[] = [];
