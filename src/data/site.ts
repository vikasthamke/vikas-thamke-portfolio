/**
 * Global site configuration — single source of truth for identity,
 * contact channels, and SEO defaults.
 */
export const site = {
  name: "Vikas Thamke",
  role: "Data Engineer",
  headline: "Data pipelines that ship to production.",
  subheadline:
    "I design and build real-time and batch data platforms on Azure and AWS — Spark, Kafka, Databricks, Snowflake, and DBT — with the reliability mindset of a production engineer.",
  // TODO: confirm public location / relocation preference (e.g. "Open to relocation — Netherlands / EU")
  location: "India · Open to opportunities in Europe",
  email: "vikas.thedatascientist@gmail.com",
  phone: "+91 8867821194",
  github: "https://github.com/vikas-thamke",
  githubUsername: "vikas-thamke",
  linkedin: "https://www.linkedin.com/in/vikas-thamke/",
  resumePath: "/resume/Vikas_Thamke_Resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vikas-thamke.vercel.app", // TODO: set your production domain
  description:
    "Vikas Thamke — Data Engineer building scalable real-time and batch data pipelines on Azure and AWS with Apache Spark, Kafka, Databricks, Snowflake, and DBT. M.Tech in Computer Science from IIT Kanpur.",
  keywords: [
    "Data Engineer",
    "Azure Data Engineer",
    "Apache Spark",
    "Apache Kafka",
    "Databricks",
    "Snowflake",
    "DBT",
    "ETL",
    "Data Pipelines",
    "Medallion Architecture",
    "IIT Kanpur",
  ],
} as const;

/** Headline numbers a recruiter should see in the first 30 seconds. */
export const impactStats = [
  { value: "3", label: "end-to-end data platforms across Azure, AWS & Databricks" },
  { value: "40%", label: "model accuracy gain shipped to production (MedTech)" },
  { value: "SCD-2", label: "historized dimensional models in every lakehouse build" },
  { value: "8.71", label: "CPI — M.Tech, IIT Kanpur" },
] as const;
