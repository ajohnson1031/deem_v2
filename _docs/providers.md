# Provider System

The provider layer isolates external service behavior from the conversion worker.

## Provider Registry

Location:

```txt
backend/src/providers/registry.ts
```

The registry wires provider implementations based on env:

```txt
giftCard
crypto
payout
kyc
```

Each can run in:

```txt
mock
sandbox
```

## Shared Provider Result

Provider calls use a normalized result shape:

```ts
type ProviderResult<TExtra> =
  | ({ ok: true; providerRef?: string } & TExtra)
  | { ok: false; reason: string };
```

## Provider Call Events

Worker provider calls are normalized into `PROVIDER_CALL` events.

Example success:

```json
{
  "provider": "crypto",
  "op": "buy_xrp",
  "result": "ok",
  "providerRef": "mock_buy_conv_123"
}
```

Example failure:

```json
{
  "provider": "payout",
  "op": "ach_payout",
  "result": "fail",
  "reason": "MOCK_PAYOUT_FAILED"
}
```

## Mock Providers

Mock providers are deterministic and good for fast local development.

Use:

```bash
MOCK_PROVIDER_SCENARIO=payout_fail
```

to force a specific failure.

## Sandbox Providers

Sandbox providers simulate more realistic behavior:

- delay
- probabilistic failure
- crypto slippage

Use presets for easier QA:

```bash
SANDBOX_PRESET=provider_outage
```
