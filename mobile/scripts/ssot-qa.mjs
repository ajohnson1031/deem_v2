#!/usr/bin/env node
import { spawn } from "node:child_process";

const steps = [
  {
    label: "Unit tests",
    command: "npm",
    args: ["run", "test"],
  },
  {
    label: "Lint",
    command: "npm",
    args: ["run", "lint"],
  },
  {
    label: "Flow QA",
    command: "npm",
    args: ["run", "flow:qa"],
  },
  {
    label: "Design QA",
    command: "npm",
    args: ["run", "design:qa"],
  },
  {
    label: "Design QA strict",
    command: "npm",
    args: ["run", "design:qa:strict"],
  },
];

function runStep(step) {
  return new Promise((resolve) => {
    const startedAt = Date.now();

    console.log("");
    console.log(`▶ ${step.label}`);
    console.log(`  ${step.command} ${step.args.join(" ")}`);

    const child = spawn(step.command, step.args, {
      stdio: "inherit",
      shell: process.platform === "win32",
    });

    child.on("close", (code) => {
      const durationSeconds = ((Date.now() - startedAt) / 1000).toFixed(1);

      if (code === 0) {
        console.log(`✓ ${step.label} passed in ${durationSeconds}s`);
        resolve({ ...step, code, durationSeconds });
        return;
      }

      console.error(`✕ ${step.label} failed in ${durationSeconds}s`);
      resolve({ ...step, code, durationSeconds });
    });
  });
}

console.log("Deem SSOT QA");
console.log("============");
console.log("Running the full mobile SSOT gate.");

const results = [];

for (const step of steps) {
  const result = await runStep(step);
  results.push(result);

  if (result.code !== 0) {
    console.error("");
    console.error("SSOT QA failed.");
    console.error(`First failing step: ${result.label}`);
    process.exit(result.code ?? 1);
  }
}

console.log("");
console.log("SSOT QA Summary");
console.log("===============");

for (const result of results) {
  console.log(`✓ ${result.label} (${result.durationSeconds}s)`);
}

console.log("");
console.log("SSOT QA passed.");
