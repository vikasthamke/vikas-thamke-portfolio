import type { Project } from "@/types";

/**
 * Project case studies. Content is sourced from the project dossiers
 * (Uber, Spotify, Walmart) and the resume — no invented metrics.
 * Fields marked TODO need real links or assets from Vikas.
 */
export const projects: Project[] = [
  {
    slug: "uber-real-time-ride-analytics",
    title: "Uber Real-Time Ride Analytics Platform",
    tagline:
      "A streaming lakehouse on Azure and Databricks — live booking events and a historical backfill unified into a governed star schema with SCD Type-2 history.",
    category: "Real-Time Streaming",
    featured: true,
    stack: [
      "Azure Event Hub (Kafka)",
      "Azure Data Factory",
      "ADLS Gen2",
      "Databricks",
      "Spark Declarative Pipelines",
      "Structured Streaming",
      "Delta Lake",
      "Unity Catalog",
      "Jinja2",
      "FastAPI",
      "Python",
    ],
    metrics: [
      { value: "2,000+", label: "historical rides unified with a live event stream" },
      { value: "7", label: "star-schema tables — one fact, six dimensions" },
      { value: "2", label: "ingestion paths (streaming + batch) in one lakehouse" },
      { value: "3 min", label: "event-time watermark bounding streaming joins" },
    ],
    businessProblem:
      "A ride-hailing operator generates a continuous flood of booking events that operations, finance, fleet management, and analytics all need — in minutes, not next-day batches. The data arrives in two incompatible shapes: live JSON events on a Kafka topic, and historical plus slowly-changing reference data as static files. The platform had to merge both into one governed dimensional model in near-real-time, without reprocessing history on every micro-batch, while preserving the history of reference-data changes (what was this city called at the time of the trip?).",
    dataset:
      "Live ride-booking events produced by a FastAPI web app into Azure Event Hub (Kafka protocol), plus a 2,000-row historical ride backfill and six reference mapping files (cities, vehicle types, makes, payment methods, ride statuses, cancellation reasons) standing in for an internal API.",
    pipelineDesign: [
      "A FastAPI web app publishes each booking as an event to an Azure Event Hub topic (Kafka protocol, 48h retention) — the real-time ingestion path.",
      "A metadata-driven Azure Data Factory pipeline (Lookup + ForEach + parameterized Copy) ingests all seven reference/bulk files into ADLS Gen2 with zero per-file hard-coding.",
      "Spark Declarative Pipelines build the medallion architecture on Databricks: Bronze ingests the raw Kafka stream, Silver unions the historical load with the live stream using append flows — the 2,000-row backfill is added once and never re-scanned.",
      "A watermarked stream join (3-minute event-time watermark on booking_timestamp) enriches the stream with six mapping tables via a reusable Jinja2 SQL templating framework, producing a single One Big Table.",
      "Gold decomposes the OBT into a star schema — one fact, six dimensions — using Auto CDC flows, with dim_location as SCD Type-2 preserving full city-attribute history.",
      "A scheduled Databricks Job chains the ingestion notebooks and the SDP pipeline on a recurring trigger, with Unity Catalog governing every table.",
    ],
    engineeringDecisions: [
      {
        decision: "Append-flow union instead of re-unioning history every micro-batch",
        rationale:
          "Two flows append into one streaming table: the bulk flow contributes the 2,000 historical records exactly once, the stream flow contributes each new event. Verified end-to-end: one new booking propagates exactly one record through Bronze → Silver → Gold, not the full 2,000.",
      },
      {
        decision: "Spark Declarative Pipelines over hand-written Structured Streaming",
        rationale:
          "Declarative dependencies, automatic checkpointing, incremental processing, and Auto CDC for SCD — far less boilerplate, and the engine manages ordering and state.",
      },
      {
        decision: "A Jinja2 join framework instead of hand-written Silver SQL",
        rationale:
          "The Silver join SQL is generated from a config list of tables, columns, and join conditions — dbt-style. Adding a lookup table is an additive config edit, not a risky rewrite of a large notebook.",
      },
      {
        decision: "SCD Type-2 only where history actually matters",
        rationale:
          "City attributes are the mutable reference data with analytical value in their history, so dim_location is Type-2 (effective-dated via __START_AT / __END_AT); the effectively-static dimensions stay Type-1.",
      },
      {
        decision: "One Big Table alongside the star schema",
        rationale:
          "Self-service / data-mesh consumers get the wide OBT to model their own marts; standard BI gets the governed star schema — both produced by a single pipeline.",
      },
    ],
    challenges: [
      "Unifying a one-time bulk load with an infinite stream without duplicate reloads — solved with append-flow once semantics.",
      "Bounding streaming-join state so late-arriving events aren't held in memory forever — solved with a 3-minute event-time watermark.",
      "SCD2 fan-out: joining the fact to a Type-2 dimension matched every historical version of a key — solved with the __END_AT IS NULL current-version filter.",
    ],
    dataQuality: [
      "An explicit 43-field schema enforces types on the parsed event stream; booking_timestamp is cast consistently on both flows so the union schema is compatible.",
      "Append-flow once semantics prevent duplicate reloads of the historical backfill.",
      "Incremental correctness verified: after booking a single new ride, exactly one record flowed Bronze → Silver → Gold — confirming streaming offsets and append-flow semantics.",
      "Unity Catalog governs all tables in a three-level namespace with volumes for streaming checkpoints.",
    ],
    scalability:
      "Event Hub's partition-aware Kafka protocol scales ingestion; Structured Streaming processes only new events per trigger; Delta Lake gives ACID and time travel; and the metadata-driven design means new source files and join tables are added through configuration, not code changes.",
    lessonsLearned: [
      "Streaming semantics are the hard part — exactly-once append flows, watermarks, and SCD2 effective-dating all have to be reasoned about together, and expressing them declaratively lets the engine do the bookkeeping.",
      "A managed choice at every layer (Event Hub over self-hosted Kafka, SDP over raw streaming) trades a little control for a large reduction in operational overhead — the right call when the goal is modeling, not infrastructure.",
    ],
    resumeBullets: [
      "Engineered an end-to-end real-time data platform on Azure and Databricks, ingesting live ride-booking events through Azure Event Hub (Kafka protocol) and a historical backfill of 2,000+ records, unified into a governed lakehouse.",
      "Built a metadata-driven Azure Data Factory pipeline using Lookup + ForEach + parameterized Copy to ingest seven source files into ADLS Gen2 with zero per-file hard-coding.",
      "Designed an append-flow union that merges a one-time historical load with a live Spark Structured Streaming source, processing only new events per run and avoiding full recomputation of history.",
      "Delivered a dimensional star schema of one fact and six dimensions via Auto CDC flows, including a correct SCD Type-2 dimension with effective-dating to preserve reference-data history.",
      "Applied watermarked stream-static/stream joins (3-minute event-time watermark) to bound streaming state and handle late-arriving data safely.",
    ],
    star: {
      situation:
        "A ride-hailing platform needed analytical tables refreshed in near-real-time, but the data arrived in two incompatible shapes: a live Kafka stream of bookings and a 2,000-row historical backfill plus static reference files.",
      task:
        "Unify both into one governed dimensional model without reprocessing the entire history on every micro-batch, and preserve the history of reference-data changes.",
      action:
        "Built a medallion lakehouse on Databricks with Spark Declarative Pipelines — an append-flow pattern to add the historical tail once and stream new events incrementally into a single staging table, a watermarked stream join to enrich with reference data, and Auto CDC flows to produce the star schema, including an SCD Type-2 city dimension.",
      result:
        "New bookings appear in the Gold star schema within the pipeline's trigger interval; a single new booking propagates exactly one record end-to-end rather than recomputing all 2,000.",
    },
    diagram: {
      title: "Streaming + batch unification on Azure & Databricks",
      nodes: [
        { id: "app", label: "Ride Events", sublabel: "FastAPI producer", kind: "source" },
        { id: "hub", label: "Event Hub", sublabel: "Kafka protocol", kind: "ingest" },
        { id: "sdp", label: "Databricks SDP", sublabel: "Medallion, append flows", kind: "process" },
        { id: "obt", label: "Silver OBT", sublabel: "Watermarked Jinja joins", kind: "store" },
        { id: "star", label: "Star Schema", sublabel: "Auto CDC · SCD2", kind: "serve" },
      ],
      edges: [
        ["app", "hub"],
        ["hub", "sdp"],
        ["sdp", "obt"],
        ["obt", "star"],
      ],
    },
    sqlExample: {
      title: "Querying an SCD Type-2 dimension without fan-out",
      code: `-- Joining a fact to a Type-2 dimension matches every historical
-- version of the key. The __END_AT IS NULL filter returns only the
-- current version — one row per fact, history still preserved.
SELECT fact.ride_id, fact.base_fare, dim.region
FROM   uber.bronze.fact fact
LEFT JOIN uber.bronze.dim_location dim
  ON fact.pickup_city_id = dim.pickup_city_id
 AND dim.\`__END_AT\` IS NULL;

-- The SCD2 dimension itself is maintained declaratively:
-- dp.create_auto_cdc_flow(target="dim_location",
--     source="dim_location_view", keys=["pickup_city_id"],
--     sequence_by="city_updated_at", stored_as_scd_type=2)`,
    },
    // TODO: add GitHub repository link
    githubUrl: undefined,
    liveUrl: undefined,
    docsUrl: undefined,
  },
  {
    slug: "spotify-azure-lakehouse",
    title: "Spotify Azure Data Engineering Platform",
    tagline:
      "A metadata-driven Azure lakehouse — one dynamic ADF pipeline for every table, Autoloader streaming into governed Delta, and declarative SCD2 with Lakeflow.",
    category: "Lakehouse & ELT",
    featured: true,
    stack: [
      "Azure Data Factory",
      "Azure Databricks",
      "Spark Structured Streaming",
      "Autoloader",
      "Delta Lake",
      "Unity Catalog",
      "Lakeflow / DLT",
      "ADLS Gen2",
      "Azure SQL",
      "Jinja2",
      "Logic Apps",
      "Databricks Asset Bundles",
    ],
    metrics: [
      { value: "5", label: "source tables ingested from Azure SQL" },
      { value: "1", label: "dynamic ADF pipeline serving every table" },
      { value: "3", label: "medallion layers — bronze, silver, gold" },
      { value: "SCD2", label: "history preserved on dimensions via AUTO CDC" },
    ],
    businessProblem:
      "A music-streaming business generates enormous volumes of listening events tied to users, artists, and tracks — living in an operational database optimised for the app, not analytics. Querying it directly is slow, risky, and blind to history: analysts can't hammer the production database, and they need answers the raw tables can't give, like \"what was this user's subscription tier at the time they streamed a track?\" The classic operational-to-analytical gap, compounded by one-off pipelines per table, silent overnight failures, and hand-rebuilt SQL views.",
    dataset:
      "Five source tables (users, artists, tracks, a date dimension, and a streaming-events fact) in Azure SQL Database, ingested into an ADLS Gen2 medallion lakehouse.",
    pipelineDesign: [
      "A single dynamic, parameterized ADF pipeline handles ingestion for all tables: a ForEach loop over a metadata array reads each table's config, a Lookup pulls the last CDC watermark from JSON, and a parameterized query copies only changed rows to bronze Parquet. Adding a table means editing a config file, not building a new pipeline.",
      "On-demand backfill: a from_date parameter injected into the query via conditional logic re-runs history from any date.",
      "Silver reads bronze Parquet with Spark Structured Streaming + Autoloader (cloudFiles, schema evolution), applies transformations through a reusable Python utility class, and writes idempotent Delta tables governed by Unity Catalog.",
      "A Jinja2 templating engine generates business views dynamically from metadata — parameterized multi-table joins rendered from config instead of hand-written SQL.",
      "Gold builds a star schema with SCD Type-2 dimensions and fact upserts using Lakeflow Declarative Pipelines (Delta Live Tables) and the AUTO CDC API, guarded by data-quality expectations.",
      "Failure alerting via an Azure Logic App (pipeline name + run ID emailed on failure); delivery versioned through Git branching and packaged with Databricks Asset Bundles across dev and prod.",
    ],
    engineeringDecisions: [
      {
        decision: "One loop-driven ADF pipeline instead of a pipeline per table",
        rationale:
          "A ForEach over a metadata array means every table reuses one pipeline — new sources are config edits, so engineering time stops scaling linearly with table count.",
      },
      {
        decision: "JSON watermarking instead of legacy watermark tables",
        rationale:
          "The last CDC value lives in a JSON file per table on the lake — the modern, file-native approach with no extra DB round-trips or state outside the lake.",
      },
      {
        decision: "Autoloader over plain batch reads",
        rationale:
          "Idempotency and schema evolution come free on top of Structured Streaming; plain batch reads would reprocess everything and need manual bookkeeping for new files.",
      },
      {
        decision: "Lakeflow / DLT AUTO CDC for SCD2 instead of hand-written MERGE",
        rationale:
          "Declarative AUTO CDC removes hundreds of lines of MERGE logic and adds expectations and lineage — a changed attribute expires the old row and inserts a new current one automatically.",
      },
      {
        decision: "Jinja2 for business views",
        rationale:
          "Stakeholders kept requesting slightly different joined views; one template rendering SELECT / FROM / LEFT JOIN clauses from a parameter array turned each request into a config edit.",
      },
    ],
    challenges: [
      "Designing the incremental loop so a zero-row run doesn't corrupt the watermark — an If-condition branches on rows read, only advancing the watermark when data actually landed, and deleting empty output files.",
      "Keeping streaming writes idempotent so Autoloader replays never duplicate silver rows.",
      "Making SCD2 answer 'as-of' questions correctly — a stream from last month must join to the dimension version that was current then.",
    ],
    dataQuality: [
      "DLT expectations (e.g. user_id IS NOT NULL) assert data-quality rules in gold with drop / warn / fail behaviour per configuration.",
      "De-duplication on primary keys and _rescued_data cleanup in the silver transformation layer.",
      "Empty result sets are detected and their files deleted, keeping the lake clean on zero-row incremental runs.",
      "Logic App alerting means a broken load is noticed in minutes, not when a stakeholder complains about a dashboard.",
    ],
    scalability:
      "Autoloader, Delta, and serverless Databricks compute scale with volume; the metadata-driven design scales with team demands — new tables and views come from config, and Asset Bundles promote the same code cleanly from dev to prod.",
    lessonsLearned: [
      "Metadata-driven design is the single highest-leverage pattern in data engineering — one loop-driven pipeline and one Jinja view generator replaced what would otherwise be a growing pile of near-identical artifacts.",
      "Honest production-readiness assessment matters: the build is strong on reusability and governance, and its documented next steps are unit tests, richer data-quality rules, and proper observability.",
    ],
    resumeBullets: [
      "Engineered an end-to-end Azure lakehouse ingesting five source tables from Azure SQL Database into an ADLS Gen2 medallion architecture (bronze/silver/gold) using Azure Data Factory, Databricks, and Delta Lake.",
      "Built a single metadata-driven ADF pipeline with a ForEach loop and parameterized datasets that performs incremental loads, on-demand backfill, and JSON-based watermarking for all tables — eliminating per-table pipeline development.",
      "Implemented Spark Structured Streaming with Databricks Autoloader (cloudFiles) and schema evolution to process bronze Parquet idempotently into governed Delta tables.",
      "Designed a star-schema dimensional model with Slowly Changing Dimensions (Type 2) and fact upserts using Lakeflow Declarative Pipelines / Delta Live Tables and the AUTO CDC API.",
      "Created a metadata-driven SQL view generator with the Jinja2 templating engine, rendering dynamic multi-table joins from a parameter array to serve ad-hoc business requests without hand-written SQL.",
      "Governed the lakehouse with Unity Catalog and automated failure alerting via an Azure Logic App; delivered with Git feature-branch CI/CD and Databricks Asset Bundles for dev/prod promotion.",
    ],
    star: {
      situation:
        "Five source tables needed ingesting from Azure SQL into a lakehouse, and the naive approach was one pipeline per table — with no history on dimensions and silent overnight failures.",
      task:
        "Build ingestion that handles incremental loads and backfill for every table without duplicating pipeline code, and preserve full dimension history without maintaining large MERGE statements.",
      action:
        "Designed a single ADF pipeline driven by a metadata array in a ForEach loop, with parameterized datasets, JSON watermarking, an If-condition branch for zero-row runs, and empty-file deletion; used Lakeflow / DLT AUTO CDC with a sequence-by column to build SCD Type-2 dimensions declaratively, plus data-quality expectations.",
      result:
        "Adding a new source became a config edit instead of a new build; a changed attribute expires the old row and inserts a new current one, so streams correctly join to the dimension version that was current at event time.",
    },
    diagram: {
      title: "Metadata-driven medallion lakehouse on Azure",
      nodes: [
        { id: "sql", label: "Azure SQL", sublabel: "OLTP source, 5 tables", kind: "source" },
        { id: "adf", label: "Data Factory", sublabel: "ForEach + watermarks", kind: "ingest" },
        { id: "adls", label: "ADLS Gen2", sublabel: "Bronze Parquet", kind: "store" },
        { id: "dbx", label: "Databricks", sublabel: "Autoloader → Delta", kind: "process" },
        { id: "gold", label: "DLT Gold", sublabel: "Star schema · SCD2", kind: "serve" },
      ],
      edges: [
        ["sql", "adf"],
        ["adf", "adls"],
        ["adls", "dbx"],
        ["dbx", "gold"],
      ],
    },
    sqlExample: {
      title: "Declarative SCD Type-2 with Lakeflow AUTO CDC",
      code: `import dlt

# 1) Staging streaming table from silver
@dlt.table
def dimuser_stg():
    return spark.readStream.table("spotify_cata.silver.dimuser")

# 2) Empty streaming target + AUTO CDC -> SCD Type 2.
#    A newer updated_at expires the prior version and inserts
#    a new current row — no hand-written MERGE.
dlt.create_streaming_table("dimuser")
dlt.create_auto_cdc_flow(
    target = "dimuser",
    source = "dimuser_stg",
    keys = ["user_id"],
    sequence_by = "updated_at",
    stored_as_scd_type = 2)`,
    },
    // TODO: add GitHub repository link
    githubUrl: undefined,
    liveUrl: undefined,
    docsUrl: undefined,
  },
  {
    slug: "walmart-lakehouse-platform",
    title: "Walmart Lakehouse Data Platform",
    tagline:
      "CDC-style ingestion, a metadata-driven dbt transformation layer, SCD-2 dimensional modeling, and Airflow orchestration on Databricks Delta Lake.",
    category: "Analytics Engineering",
    featured: true,
    stack: [
      "Databricks",
      "Delta Lake",
      "dbt Core",
      "Apache Airflow 3.2",
      "PostgreSQL",
      "AWS S3",
      "Docker",
      "Jinja",
      "SQL",
      "Python",
    ],
    metrics: [
      { value: "42.8K", label: "source rows across six operational tables" },
      { value: "10", label: "Airflow tasks with per-layer dbt lineage" },
      { value: "5", label: "SCD-2 dimensions built with dbt snapshots" },
      { value: "6", label: "source tables from PostgreSQL + S3" },
    ],
    businessProblem:
      "A retail operation generates transactional data across several systems — an operational PostgreSQL database holding customers, stores, products, employees, orders, and order line items, plus periodic flat-file drops landing in S3. Analysts can't answer questions like \"what is the average order size per customer\" or \"how did a product's price change over time\" without a modeled, historized layer: sources are fragmented, the source overwrites records in place (no change history), full reloads waste compute, hand-written joins break on every schema change, and nothing enforces data quality.",
    dataset:
      "Six operational tables totalling ~42.8K rows — orders (10,000), order_items (30,021), customers (2,000), products (500), employees (250), stores (25) — in PostgreSQL, plus flat files (e.g. customer reviews) on AWS S3.",
    pipelineDesign: [
      "Databricks' managed ingestion pipeline reads each PostgreSQL table by cursor column (updated_timestamp) plus primary key and upserts into bronze Delta tables — CDC-style, idempotent, incremental. S3 flat files land via an external location with an automated IAM stack.",
      "All transformation is dbt Core with the Databricks adapter — SQL compiled by dbt, compute by Databricks, no hand-written Spark anywhere.",
      "Silver-technical: six incremental dbt models (one per table) add processed_at, standardise, and upsert on the unique key; dbt tests (not_null, unique, price > 0) gate the layer before anything downstream runs.",
      "Silver-business: a metadata-driven One Big Table — a Jinja config list + loop that emits the SELECT and LEFT JOINs, so new tables or columns are onboarded by editing configuration rather than rewriting SQL.",
      "Gold: ephemeral staging models slice the OBT into de-duplicated per-entity sets; five dbt snapshots (timestamp strategy) turn them into SCD-2 dimensions with dbt_valid_from/to history; fact_orders keeps natural keys and measures at the order-item grain.",
      "A single 10-task Apache Airflow 3.2 DAG (running in Docker) orchestrates end-to-end: it triggers the Databricks ingestion job via the SDK — blocking until the run reaches a terminal state — then executes dbt layer-by-layer with --select scoping so lineage and failures are visible per stage.",
    ],
    engineeringDecisions: [
      {
        decision: "dbt for all transformations, never hand-written Spark",
        rationale:
          "Warehouse-portable SQL with built-in tests, lineage, and snapshots — the codebase stays reviewable and the modeling logic isn't locked to one engine.",
      },
      {
        decision: "Cursor-based incremental ingestion (CDC-style)",
        rationale:
          "A cursor column plus primary key drives incremental upserts without enabling log-based CDC on the source database — idempotent and cheap on steady-state runs.",
      },
      {
        decision: "Metadata-driven One Big Table before dimensions",
        rationale:
          "Centralising the joins once in a Jinja-templated OBT lets the gold layer slice dimensions from it; adding a table or column is a config edit, not a rewrite of a brittle join-everything query.",
      },
      {
        decision: "SCD-2 via dbt snapshots",
        rationale:
          "Hundreds of lines of merge logic reduced to YAML config with full history preserved — any dimension's state at any past date can be reconstructed.",
      },
      {
        decision: "Airflow orchestrates, never processes",
        rationale:
          "Airflow triggers Databricks via the SDK and sequences dbt; heavy compute stays in Spark. Per-layer tasks with --select scoping mean a failure pinpoints its stage instead of hiding inside one opaque dbt run.",
      },
    ],
    challenges: [
      "Making an async Databricks job behave synchronously in Airflow — the trigger task polls the run state and only exits on a terminal state, so downstream dbt tasks never start before ingestion finishes.",
      "Getting the fact grain right: the fact is at the order-item grain, and because the employee dimension joins on store_id, a single order can fan out across employees — the true primary key is the composite of all natural keys.",
      "Keeping dbt's schema layout clean across layers — solved with a custom schema macro overriding dbt's default naming so models land in clean silver_t / silver_b / gold schemas.",
    ],
    dataQuality: [
      "dbt generic tests — not_null and unique on keys, non-negative price — gate each medallion layer before downstream layers run.",
      "A singular key-completeness test asserts no key column in the OBT is null.",
      "SCD-2 snapshots give every dimension change an effective window (dbt_valid_from/to), making history auditable.",
      "Airflow's per-layer test tasks (silver_technical_tests, silver_business_tests) surface quality failures at the exact stage they occur.",
    ],
    scalability:
      "Incremental cursor loads move only changed rows at steady state; Delta Lake handles upserts and time travel; and the metadata-driven OBT means onboarding a new source table is a config block plus a snapshot file — hours, not days of pipeline work.",
    lessonsLearned: [
      "Separation of concerns is an architecture feature: Airflow schedules, Databricks computes, dbt models — each tool doing only what it's best at made the system easy to reason about.",
      "Per-layer orchestration with dbt --select is worth the extra DAG code: when something breaks, the failing Airflow task names the layer, not just 'dbt failed'.",
    ],
    resumeBullets: [
      "Built an end-to-end lakehouse pipeline on Databricks Delta Lake implementing a Bronze–Silver–Gold medallion architecture across six source tables (~42.8K rows).",
      "Engineered incremental, cursor-based (CDC-style) ingestion from PostgreSQL into Delta tables with idempotent upserts, eliminating full-reload reprocessing.",
      "Developed a metadata-driven One-Big-Table in dbt using Jinja templating, so new tables and columns are onboarded via configuration instead of SQL rewrites.",
      "Modeled a star schema with Slowly Changing Dimension Type 2 history using dbt snapshots across five dimensions plus an order-item-grain fact table.",
      "Implemented automated data-quality tests (not-null / unique key constraints, non-negative price, key-completeness) gating each medallion layer in the pipeline.",
      "Orchestrated the platform with a 10-task Apache Airflow 3.2 DAG that triggers Databricks jobs via the Databricks SDK and blocks on run state until completion; containerized the environment with Docker.",
    ],
    star: {
      situation:
        "Retail data was fragmented across an operational PostgreSQL database and flat files on S3, with no change history — when a customer's city or a product's price changed, the old value was overwritten and lost.",
      task:
        "Deliver a modeled, historized, query-friendly star schema over both sources with enforced data quality and end-to-end orchestration, without hand-writing Spark.",
      action:
        "Built CDC-style cursor ingestion into Databricks Delta, wrote the entire transformation layer in dbt Core — six incremental technical models, a Jinja-templated metadata-driven One Big Table, five SCD-2 snapshot dimensions and an order-item-grain fact — and orchestrated it with a 10-task Airflow DAG triggering Databricks via the SDK and running dbt layer-by-layer.",
      result:
        "Analysts query a governed star schema instead of raw operational tables, any dimension's state at any past date can be reconstructed via SCD-2 history, and quality tests gate every layer before downstream models run.",
    },
    diagram: {
      title: "dbt + Airflow lakehouse on Databricks",
      nodes: [
        { id: "src", label: "PostgreSQL + S3", sublabel: "6 tables · flat files", kind: "source" },
        { id: "cdc", label: "Databricks CDC", sublabel: "Cursor upserts → Delta", kind: "ingest" },
        { id: "dbt", label: "dbt Silver", sublabel: "Incremental + OBT + tests", kind: "process" },
        { id: "snap", label: "dbt Snapshots", sublabel: "5 SCD-2 dimensions", kind: "store" },
        { id: "star", label: "Star Schema", sublabel: "Airflow-orchestrated", kind: "serve" },
      ],
      edges: [
        ["src", "cdc"],
        ["cdc", "dbt"],
        ["dbt", "snap"],
        ["snap", "star"],
      ],
    },
    sqlExample: {
      title: "SCD-2 as configuration — a dbt snapshot (timestamp strategy)",
      code: `{% snapshot dim_customers_snapshot %}
{{ config(
    target_schema = 'gold',
    unique_key    = 'customer_id',
    strategy      = 'timestamp',
    updated_at    = 'customer_updated_timestamp'
) }}

-- Ephemeral gold staging model slices this entity from the OBT.
-- dbt maintains dbt_valid_from / dbt_valid_to automatically:
-- a changed row closes the old version and opens a new one.
SELECT * FROM {{ ref('stg_customers' ) }}

{% endsnapshot %}

-- Point-in-time query: the customer's city as of the order date
SELECT o.order_id, c.city
FROM {{ ref('fact_orders') }} o
JOIN {{ ref('dim_customers') }} c
  ON  o.customer_id = c.customer_id
 AND o.order_date >= c.dbt_valid_from
 AND o.order_date <  COALESCE(c.dbt_valid_to, '9999-12-31');`,
    },
    // TODO: add GitHub repository link
    githubUrl: undefined,
    liveUrl: undefined,
    docsUrl: undefined,
  },
];

export const projectCategories: string[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
