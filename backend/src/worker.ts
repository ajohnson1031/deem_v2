import "./bootstrap/env.ts";
import { getEnv } from "./config/env.js";
import { assertRuntimeEnv } from "./config/validateRuntimeEnv.js";
import { buildProviderRegistry } from "./providers/registry.js";
import { startConversionWorker } from "./workers/conversionWorker.js";
import { startKycWorker } from "./workers/kycWorker.js";
import { startWatchdogWorker } from "./workers/watchdogWorker.js";
import { startWithdrawalWorker } from "./workers/withdrawalWorker.js";

const env = getEnv();
assertRuntimeEnv(env);

const providers = buildProviderRegistry(env);

startConversionWorker(providers);
startWithdrawalWorker(providers);
startKycWorker(providers);
startWatchdogWorker();

console.log("✅ workers started");
