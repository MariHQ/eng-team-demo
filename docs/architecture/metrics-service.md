---
title: Metrics service
sidebar_position: 2
---

# Metrics service

A write-heavy time-series store backed by Postgres and a custom rollup pipeline.

## Why Postgres

Two reasons we picked Postgres over a purpose-built TSDB:

1. **The write volume fits**. Our peak is ~80k inserts/sec; Postgres on a single r6i.4xlarge handles 130k+ comfortably. We don't need horizontal sharding for at least another year.
2. **Joinability**. Most queries against the metrics service join against the orgs/users tables in the same database. A separate TSDB would add a network hop on every read.

We will revisit when one of:
- Sustained writes cross 100k/sec
- Read latency P99 exceeds 50ms

## Failure modes

- **Disk full**: alerted at 75% via Datadog. Rollups age out hourly buckets to daily after 30 days, daily to weekly after 12 months.
- **Replication lag**: standby is in a different AZ. We page if lag exceeds 30s sustained.
