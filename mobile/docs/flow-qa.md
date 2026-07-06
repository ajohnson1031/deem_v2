# Deem Flow QA

This checklist verifies the current app flow after the 9B4 mock-alignment pass.

## Primary happy path

- [ ] Home renders and scrolls.
- [ ] Home primary CTA reaches Add Card.
- [ ] Add Card renders scan/manual modes and scrolls.
- [ ] Add Card creates/checks card and routes to Quote Confirm with:
  - `giftCardId`
  - `prefillCents`
- [ ] Quote Confirm renders:
  - card summary
  - amount entry
  - quote details
  - payout destination
- [ ] Quote Confirm can link bank when needed.
- [ ] Quote Confirm can create conversion and route to Conversion Detail.
- [ ] Conversion Detail renders:
  - status hero
  - conversion summary
  - payout status
  - processing steps
  - grouped updates
- [ ] Conversion Detail can route to Bank Link if action is needed.
- [ ] Conversion Detail can route to Receipt when terminal/complete.
- [ ] Receipt renders:
  - XRP received hero
  - conversion details
  - receipt metadata
  - timeline summary
  - share/status/start-another actions.

## Secondary user paths

- [ ] Cards tab renders and scrolls.
- [ ] Cards can route to Add Card.
- [ ] Wallet tab renders and scrolls.
- [ ] Wallet can route to Activity.
- [ ] Activity tab renders and scrolls.
- [ ] Activity cards route to Conversion Detail.
- [ ] Profile tab renders and scrolls.
- [ ] Profile developer section routes to hidden Admin Search.

## Hidden admin paths

Admin should remain secondary and hidden from bottom navigation.

- [ ] Admin Search is reachable from Profile developer tools.
- [ ] Admin Search renders developer-only hero.
- [ ] Admin Search can route to Admin Detail.
- [ ] Admin Detail renders conversion snapshot, amounts, linked records, quote metadata, and event preview.
- [ ] Admin Detail can route to Admin Events.
- [ ] Admin Events renders category filters, summary, and raw event cards.
- [ ] Admin Events can route back to Admin Detail.

## Automated route contract check

Run:

```bash
npm run flow:qa -w mobile
```

Then run the normal QA suite:

```bash
npm run test -w mobile
npm run lint -w mobile
npm run design:qa -w mobile
npm run design:qa:strict -w mobile
```
