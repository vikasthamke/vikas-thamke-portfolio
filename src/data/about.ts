/** Narrative content for the About page. */

export const story = [
  "I'm a Data Engineer who came to the discipline the long way — through data science. At Agatsa, a MedTech company, I built deep-learning pipelines that turned raw ECG signals into clinical insight. The models were the headline, but the part I loved was everything around them: the preprocessing that made data trustworthy, the inference API that made results usable, the pipeline design that made the whole thing repeatable.",
  "That realisation reshaped my career. Since December 2024 I've been in a deliberate, full-time transition into data engineering — not by collecting course certificates, but by building production-grade platforms end to end: real-time streaming on Azure, medallion lakehouses on AWS and Snowflake, transformation layers in DBT with proper testing, history tracking, and cost discipline.",
  "My academic foundation is an M.Tech in Computer Science from IIT Kanpur (CPI 8.71). It taught me to reason from first principles; production work taught me that reliability is a design decision, not an afterthought.",
];

export const values = [
  {
    title: "Production over prototypes",
    description:
      "A pipeline that needs a human to babysit it is a demo. I design for idempotency, replays, and unattended operation from the first commit.",
  },
  {
    title: "Business impact, measured",
    description:
      "Every system I build has a number attached — 50% less manual effort, 30% faster queries. If the impact can't be measured, the work isn't finished.",
  },
  {
    title: "Data you can audit",
    description:
      "SCD Type 2, bronze-layer fidelity, DBT tests — trust in data comes from being able to trace every number back to its source.",
  },
  {
    title: "Communication is engineering",
    description:
      "I led a remote team of five across GitHub, Slack, and Zoom. Clear writing and honest status updates ship projects — we finished two weeks early.",
  },
];

export const philosophy = [
  {
    title: "Understand the business problem first",
    description:
      "Architecture follows the question the business needs answered. I start from the query patterns and work backwards to the pipeline.",
  },
  {
    title: "Simple, boring, reliable",
    description:
      "Managed services over self-hosted clusters, proven patterns over novelty. Excitement belongs in the results, not the on-call rotation.",
  },
  {
    title: "Learn by shipping",
    description:
      "I learn tools by building complete systems with them — ingestion to gold layer — because integration is where the real lessons live.",
  },
];

export const timeline = [
  {
    period: "Dec 2024 — Present",
    title: "Data Engineering & AI Upskilling",
    description:
      "Full-time transition: 3+ production-grade platforms on Azure, AWS, Databricks, and Snowflake; GenAI integration into data workflows.",
  },
  {
    period: "Jul 2023 — Nov 2024",
    title: "Data Scientist (Senior Software Engineer) · Agatsa Software",
    description:
      "Clinical ECG deep-learning pipelines in production; led a remote team of 5; shipped a FastAPI inference service.",
  },
  {
    period: "Jun 2023",
    title: "M.Tech, Computer Science · IIT Kanpur",
    description: "Graduated with CPI 8.71 / 10.0.",
  },
  {
    period: "Earlier",
    title: "B.Tech, Computer Science · Amity University",
    description: "", // TODO: add B.Tech years and any notable detail
  },
];

// TODO: add personal interests if you want them public (keeps the page human)
export const interests: string[] = [];
