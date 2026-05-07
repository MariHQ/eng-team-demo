---
title: Metrics service — backfill
description: Reprocess a window of metrics events.
sidebar_position: 2
---

# Metrics service — backfill

Use this when the metrics service drops or mis-attributes a window of events.

## Pre-flight

- Confirm the gap with `query --service metrics --range '<start>..<end>' --bucket 1m`.
- Ping `#data-platform` so they expect doubled write traffic.
- Make sure no live experiment depends on the affected window.

## Procedure

1. Pause the live ingest stream:
   ```sh
   metrics-ctl ingest pause --reason "backfill <ticket>"
   ```
2. Replay events from the raw event store:
   ```sh
   metrics-ctl backfill --from <start> --to <end> --concurrency 8
   ```
3. Resume live ingest:
   ```sh
   metrics-ctl ingest resume
   ```

The backfill runs at roughly 50,000 events/sec, so a 24-hour window takes ~30 minutes.

## What can go wrong

- **Duplicate writes**: the metrics service is idempotent on `(event_id, ts)`. Duplicates from a re-run are silently dropped — no cleanup needed.
- **Schema drift**: if the raw events predate the last schema migration, the backfill will fail loudly. Run `metrics-ctl schema check --range '<start>..<end>'` first.
