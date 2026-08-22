---
title: Auth gateway — certificate rotation
description: 180-day cadence, Terraform-driven.
sidebar_position: 1
---

# Auth gateway — mTLS certificate rotation

The auth gateway uses **mutual TLS** for all service-to-service traffic. Certificates rotate on a **180-day cadence**, orchestrated by Terraform.

## Procedure

1. Open a PR against `infra/terraform/modules/auth-gateway` bumping the cert version.
2. `terraform apply -target=module.auth_gateway.cert` from the platform runner.
3. Verify the new fingerprint in the `auth-gateway-canary` Datadog dashboard.
4. Promote with the `gateway-rollout` GitHub Actions workflow (manual approval).
5. Watch error rates for 30 minutes. If P95 latency stays under 80ms and 5xx rate stays under 0.1%, mark the rotation complete in `#oncall`.

## Rollback

If the canary alarms within the first 5 minutes, revert via:

```sh
gh workflow run gateway-rollback.yml --ref main -f cert_version=<previous>
```

Rollback takes about 15 minutes end to end.

## Why we do this

Long-lived certs were the root cause of [INC-2025-08-12](https://example.com/inc/2025-08-12). After that incident we set the rotation cadence to be shorter than the longest-lived running pod (we max pod TTL at 100 days).
