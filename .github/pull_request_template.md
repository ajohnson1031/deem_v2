## Summary

<!-- What changed? Keep this brief and concrete. -->

## SSOT impact

Check all that apply:

- [ ] No mobile SSOT screens changed
- [ ] Mobile SSOT screen copy/layout changed intentionally
- [ ] Navigation or routing changed intentionally
- [ ] Storybook scenario coverage changed
- [ ] Model/unit-test contract changed
- [ ] QA scripts or CI changed

## Mobile SSOT checklist

For mobile changes, confirm:

- [ ] I ran `npm run ssot:qa -w mobile`
- [ ] Bottom nav remains `Home · Cards · Wallet · Activity · Profile`
- [ ] Add Card is still a stack/CTA flow, not a bottom tab
- [ ] Withdraw is still a Wallet stack flow, not a bottom tab
- [ ] Admin Tools is still under `Profile → Developer`, not a bottom tab
- [ ] Home still shows Recent Conversion and Conversion in Progress, not full activity history
- [ ] Cards still uses `My Cards` with compact card inventory and upper-right add icon
- [ ] Activity still owns full history with `All / Completed / Pending / Failed`
- [ ] Receipt still uses simplified `From / To / Date / Transaction ID`
- [ ] Any intentional SSOT copy/layout changes are reflected in tests, flow QA, design QA, and docs

## QA

Paste the relevant output or write `CI will run`.

```bash
npm run ssot:qa -w mobile
```

## Screenshots / notes

<!-- Add screenshots, Storybook references, or reviewer notes if visual behavior changed. -->
