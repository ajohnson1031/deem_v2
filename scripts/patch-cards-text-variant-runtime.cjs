#!/usr/bin/env node
const fs = require("node:fs");
const path = "mobile/src/scenarios/CardsScenario/CardsScenario.tsx";
let source = fs.readFileSync(path, "utf8");
source = source.replaceAll('variant="display"', 'variant="headingMedium"');
fs.writeFileSync(path, source);
console.log("Replaced unsupported CardsScenario Text variant=display with variant=headingMedium.");
