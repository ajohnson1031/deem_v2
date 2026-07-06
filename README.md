# Deem 9B4.51.1 Design QA SSOT False Positive Cleanup

This patch fixes noisy SSOT contract checks from 9B4.51.

The warnings were caused by contract tokens that were too broad or too literal:

- Home expected `Add card`; app uses `Add Card`
- Cards treated any `Refresh` reference as visible drift
- Add Card required exact `Enter details manually` copy even though the screen already has Manual Entry + reticle coverage
- Quote treated internal names like `loadingConvert` as visible `Convert` drift
- Link Bank treated internal `linkToken` state as visible copy drift

This keeps the SSOT checks useful while avoiding failures on implementation/internal state names.

## Apply

From repo root:

```bash
unzip -o deem_9b4_51_1_design_qa_ssot_false_positive_cleanup_files.zip
npm run test -w mobile
npm run lint -w mobile
npm run flow:qa -w mobile
npm run design:qa -w mobile
npm run design:qa:strict -w mobile
```

## Commit

```bash
git checkout -b fix/9b4-51-1-design-qa-ssot-false-positive-cleanup
git add mobile/scripts/design-qa.mjs
git commit -m "fix: 9B4.51.1 reduce SSOT design QA false positives"
```
