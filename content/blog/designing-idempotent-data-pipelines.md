---
title: "Designing Idempotent Data Pipelines: The Habit That Saves Your Weekend"
description: "Why every pipeline I build assumes it will be re-run — and the concrete patterns (merge keys, incremental windows, SCD Type 2) that make replays safe."
date: "2026-07-01"
category: "Data Engineering"
tags: ["DBT", "Idempotency", "Pipeline Design", "SCD Type 2"]
draft: false
---

Every data pipeline gets re-run. A backfill, a late-arriving file, an orchestrator retry after a transient failure — sooner or later, the same data flows through twice. The question is whether your pipeline was designed for that day.

## What idempotency actually means for pipelines

A pipeline is idempotent when running it twice with the same input produces the same state as running it once. Not "roughly the same" — the same row counts, the same aggregates, the same history.

I learned to treat this as a hard requirement while building a real-time ride-sharing platform on Azure. When events can be replayed from Event Hubs, double-counting a trip isn't an edge case; it's the default failure mode.

## Three patterns that do the heavy lifting

### 1. Merge on a business key, never append blindly

```sql
{{ config(
    materialized='incremental',
    unique_key='ride_id',
    incremental_strategy='merge'
) }}

SELECT ride_id, driver_id, fare_amount, updated_at
FROM {{ ref('stg_rides') }}

{% if is_incremental() %}
  WHERE updated_at > (SELECT MAX(updated_at) FROM {{ this }})
{% endif %}
```

The `merge` strategy means a replayed batch updates existing rows instead of duplicating them. The incremental window means you only pay for what changed.

### 2. Make history explicit with SCD Type 2

Overwriting a dimension row destroys information. SCD Type 2 keeps every version with an effective window, so a replay can only ever *close* or *insert* windows — never corrupt the past.

### 3. Let the orchestrator retry fearlessly

If steps are idempotent, retries are free. That changes how you configure orchestration: aggressive retries, no human in the loop, alerts only when the *final* attempt fails.

## The payoff

On that Azure project, designing for replays from day one meant backfills were a non-event: re-run the pipeline, watch the merge keys do their work, verify counts. No weekend lost to deduplication scripts.

Idempotency isn't an advanced technique. It's a habit — and it's the difference between a pipeline you operate and a pipeline that operates you.
