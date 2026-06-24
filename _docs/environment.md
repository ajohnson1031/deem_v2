# Environment Setup

## Required Services

Local development requires:

```txt
PostgreSQL
Redis
```

Usually these run through Docker.

## Backend env

Minimum expected values:

```bash
DATABASE_URL=postgresql://...
REDIS_URL=redis://localhost:6379
JWT_SECRET=replace_me_with_a_long_secret
ADMIN_API_KEY=replace_me
```

Provider mode values:

```bash
GIFTCARD_PROVIDER=mock
CRYPTO_PROVIDER=mock
PAYOUT_PROVIDER=mock
KYC_PROVIDER=mock
```

Allowed provider modes:

```txt
mock
sandbox
```

## Mock Scenario Toggle

For deterministic mock failures:

```bash
MOCK_PROVIDER_SCENARIO=success
```

Allowed values:

```txt
success
kyc_fail
giftcard_capture_fail
crypto_buy_fail
crypto_sell_fail
payout_fail
```

## Sandbox Presets

For sandbox providers:

```bash
SANDBOX_PRESET=custom
```

Allowed values:

```txt
custom
happy_path
slow_processing
kyc_failure
payout_failure
provider_outage
chaos
```

## Runtime Validation

Backend startup validates the runtime environment.

Errors stop startup.

Warnings allow startup but should be reviewed.

Validation covers:

- database URL shape
- Redis URL shape
- weak JWT secret
- default admin key
- sandbox/provider mismatch warnings
- sandbox delay ordering
