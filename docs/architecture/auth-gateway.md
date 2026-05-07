---
title: Auth gateway
sidebar_position: 1
---

# Auth gateway

The auth gateway is the single ingress for service-to-service traffic. Every internal RPC terminates mTLS here before reaching its target.

## Surface

```
external traffic ──▶ ALB ──▶ auth-gateway ──▶ {metrics, search, billing, ...}
                              │
                              └─ rejects requests with invalid client certs
```

## Why a gateway and not sidecars

We considered Linkerd / Envoy sidecars during the v2 migration. The decision to centralize was driven by:

- **Cert rotation simplicity**: one rotation surface vs. N pods
- **Audit clarity**: every cross-service call appears in one access log
- **Ops familiarity**: the team already runs ALB-shaped infra; sidecars would have been a new operational concept

The trade-off is a single point of failure. We mitigate with two AZs + a second gateway pool that takes over via Route53 health-check failover.

## Capacity

- 14k RPS sustained, 22k RPS peak (measured 2026-04)
- Adding a third pool is a config change in `terraform/modules/auth-gateway/replicas.tf`
