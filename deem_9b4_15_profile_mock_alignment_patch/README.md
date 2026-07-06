# Deem 9B4.15 Profile mock alignment patch

This patch aligns the Profile screen with the approved mock:

- centered identity/avatar header
- verified status badge
- settings-style rows
- Developer section with Admin Tools
- Sign Out at the bottom
- Admin remains hidden/secondary, not bottom nav

## Apply

From the repo root:

```bash
unzip -o deem_9b4_15_profile_mock_alignment_patch.zip
node scripts/patch-9b4-15-profile-mock-alignment.mjs
npm run test -w mobile
npm run lint -w mobile
npm run design:qa -w mobile
npm run design:qa:strict -w mobile
```

## Commit

```bash
git checkout -b feat/9b4-15-profile-mock-alignment
git add \
  "mobile/app/(app)/profile.tsx" \
  mobile/src/screens/profile/profile.model.ts \
  mobile/src/scenarios/ProfileScenario
git commit -m "feat: 9B4.15 align profile screen to mock"
```
