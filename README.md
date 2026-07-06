# Deem 9B4.58.2 Flow QA Admin Tools Scenario Awareness

This patch fixes a Flow QA false positive after the Admin Tools route was extracted into `AdminToolsScenario`.

Before:

- `flow-qa.mjs` expected visible SSOT copy like `Admin Tools` directly in `app/(app)/admin/conversions/index.tsx`.

After:

- Flow QA checks Admin Tools route + scenario source together.
- Route still must include the Admin Search navigation.
- Scenario must include the visible SSOT copy:
  - Admin Tools
  - Search Conversions
  - Event Log
  - Reconciliation
  - System Health

## Apply

From repo root:

```bash
unzip -o deem_9b4_58_2_flow_qa_admin_tools_scenario_awareness_files.zip
npm run ssot:qa -w mobile
```

## Commit

```bash
git checkout -b fix/9b4-58-2-flow-qa-admin-tools-scenario-awareness
git add mobile/scripts/flow-qa.mjs
git commit -m "fix: 9B4.58.2 make flow QA aware of admin tools scenario"
```
