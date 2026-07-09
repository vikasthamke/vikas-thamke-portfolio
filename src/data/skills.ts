import type { SkillCategory } from "@/types";

/**
 * Skills exactly as evidenced in the resume, grouped for recruiters.
 * Proficiency uses honest labels — "Production" (shipped with it),
 * "Hands-on" (built real projects), "Familiar" (working knowledge).
 */
export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", level: "Production" },
      { name: "SQL", level: "Production" },
    ],
  },
  {
    title: "Big Data & Processing",
    icon: "Layers",
    skills: [
      { name: "Apache Spark", level: "Hands-on" },
      { name: "Databricks", level: "Hands-on" },
      { name: "Delta Lake", level: "Hands-on" },
      { name: "Unity Catalog", level: "Hands-on" },
      { name: "ETL / ELT Pipelines", level: "Production" },
      { name: "Incremental Processing (CDC)", level: "Hands-on" },
      { name: "Idempotency Patterns", level: "Hands-on" },
    ],
  },
  {
    title: "Streaming",
    icon: "Radio",
    skills: [
      { name: "Apache Kafka", level: "Hands-on" },
      { name: "Azure Event Hubs", level: "Hands-on" },
      { name: "Spark Structured Streaming", level: "Hands-on" },
      { name: "Databricks Autoloader", level: "Hands-on" },
      { name: "Lakeflow / Delta Live Tables", level: "Hands-on" },
    ],
  },
  {
    title: "Orchestration & CI/CD",
    icon: "Workflow",
    skills: [
      { name: "Apache Airflow", level: "Hands-on" },
      { name: "Azure Data Factory", level: "Hands-on" },
      { name: "Databricks Jobs & SDK", level: "Hands-on" },
      { name: "Databricks Asset Bundles", level: "Hands-on" },
      { name: "Docker", level: "Hands-on" },
    ],
  },
  {
    title: "Cloud Platforms",
    icon: "Cloud",
    skills: [
      { name: "Microsoft Azure", level: "Hands-on" },
      { name: "Azure Data Factory", level: "Hands-on" },
      { name: "ADLS Gen2", level: "Hands-on" },
      { name: "AWS S3", level: "Hands-on" },
      { name: "AWS IAM", level: "Hands-on" },
    ],
  },
  {
    title: "Data Warehousing & Transformation",
    icon: "Database",
    skills: [
      { name: "Snowflake", level: "Hands-on" },
      { name: "dbt Core (models, tests, snapshots)", level: "Hands-on" },
      { name: "Jinja Templating & Macros", level: "Hands-on" },
      { name: "PostgreSQL", level: "Hands-on" },
      { name: "External Stages", level: "Hands-on" },
    ],
  },
  {
    title: "Architecture & Concepts",
    icon: "Network",
    skills: [
      { name: "Medallion Architecture", level: "Hands-on" },
      { name: "Star Schema", level: "Hands-on" },
      { name: "SCD Type 2", level: "Hands-on" },
      { name: "Data Lakes", level: "Hands-on" },
      { name: "Batch + Real-time Design", level: "Hands-on" },
    ],
  },
  {
    title: "AI & Automation",
    icon: "Sparkles",
    skills: [
      { name: "Generative AI", level: "Hands-on" },
      { name: "Large Language Models", level: "Hands-on" },
      { name: "Deep Learning (CNN-LSTM)", level: "Production" },
      { name: "Automation Workflows", level: "Hands-on" },
      { name: "Claude AI", level: "Hands-on" },
    ],
  },
  {
    title: "Tools & Delivery",
    icon: "Wrench",
    skills: [
      { name: "Git / GitHub", level: "Production" },
      { name: "REST APIs", level: "Production" },
      { name: "FastAPI", level: "Production" },
      { name: "Slack", level: "Production" },
      { name: "Agile Delivery", level: "Production" },
    ],
  },
  {
    title: "Leadership & Communication",
    icon: "Users",
    skills: [
      { name: "Remote Team Leadership", level: "Production" },
      { name: "Cross-functional Collaboration", level: "Production" },
      { name: "Technical Communication", level: "Production" },
    ],
  },
];

export const proficiencyLegend = [
  {
    level: "Production" as const,
    description: "Shipped and maintained with it in a professional setting",
  },
  {
    level: "Hands-on" as const,
    description: "Built complete, production-grade projects with it",
  },
  {
    level: "Familiar" as const,
    description: "Working knowledge, actively deepening",
  },
];
