# MVP Freeze Checklist

Use this checklist before calling the MVP branch frozen.

## Backend

- [ ] `yarn workspace backend test` passes
- [ ] `yarn workspace backend lint` has no errors
- [ ] Docker/Postgres starts cleanly
- [ ] Redis starts cleanly
- [ ] Backend starts with runtime env validation
- [ ] Worker starts cleanly
- [ ] `yarn workspace backend seed:demo` succeeds
- [ ] Demo conversion IDs are searchable in admin

## Mobile

- [ ] `yarn workspace mobile test` passes
- [ ] `yarn workspace mobile lint` has no errors
- [ ] Sign in works
- [ ] Quote confirmation works
- [ ] Conversion status works
- [ ] Grouped timeline renders
- [ ] Bank pause/resume flow works
- [ ] Receipt screen works
- [ ] Activity feed works
- [ ] Admin search works
- [ ] Admin detail works
- [ ] Admin event log works

## Demo Scenarios

- [ ] `demo_conv_completed`
- [ ] `demo_conv_paused_for_bank`
- [ ] `demo_conv_failed_payout`
- [ ] `demo_conv_failed_crypto_buy`
- [ ] `demo_conv_processing`

## Provider Scenarios

- [ ] `MOCK_PROVIDER_SCENARIO=success`
- [ ] `MOCK_PROVIDER_SCENARIO=payout_fail`
- [ ] `MOCK_PROVIDER_SCENARIO=crypto_buy_fail`
- [ ] `SANDBOX_PRESET=happy_path`
- [ ] `SANDBOX_PRESET=provider_outage`

## Final Notes

For MVP, focus on stability and explainability.

Do not add new user-facing features until:

- seed data is reliable
- admin search/detail/event log is reliable
- conversion flow is demoable end-to-end
- docs match behavior
