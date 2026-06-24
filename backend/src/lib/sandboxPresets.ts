import type { AppEnv } from "../config/env.js";
import type { SandboxConfig } from "./sandbox.js";

export type SandboxPresetName = AppEnv["SANDBOX_PRESET"];

type SandboxPresetConfig = Omit<SandboxConfig, "seed">;

export const SANDBOX_PRESETS: Record<Exclude<SandboxPresetName, "custom">, SandboxPresetConfig> = {
  happy_path: {
    delayMinMs: 50,
    delayMaxMs: 150,
    failRateGiftCardCapture: 0,
    failRateCryptoBuy: 0,
    failRateCryptoSell: 0,
    failRatePayout: 0,
    failRateKyc: 0,
    buySlippageBpsMax: 0,
  },
  slow_processing: {
    delayMinMs: 1000,
    delayMaxMs: 5000,
    failRateGiftCardCapture: 0,
    failRateCryptoBuy: 0,
    failRateCryptoSell: 0,
    failRatePayout: 0,
    failRateKyc: 0,
    buySlippageBpsMax: 10,
  },
  kyc_failure: {
    delayMinMs: 100,
    delayMaxMs: 400,
    failRateGiftCardCapture: 0,
    failRateCryptoBuy: 0,
    failRateCryptoSell: 0,
    failRatePayout: 0,
    failRateKyc: 1,
    buySlippageBpsMax: 0,
  },
  payout_failure: {
    delayMinMs: 100,
    delayMaxMs: 400,
    failRateGiftCardCapture: 0,
    failRateCryptoBuy: 0,
    failRateCryptoSell: 0,
    failRatePayout: 1,
    failRateKyc: 0,
    buySlippageBpsMax: 0,
  },
  provider_outage: {
    delayMinMs: 250,
    delayMaxMs: 1200,
    failRateGiftCardCapture: 0.5,
    failRateCryptoBuy: 0.5,
    failRateCryptoSell: 0.5,
    failRatePayout: 0.5,
    failRateKyc: 0.1,
    buySlippageBpsMax: 50,
  },
  chaos: {
    delayMinMs: 250,
    delayMaxMs: 3000,
    failRateGiftCardCapture: 0.25,
    failRateCryptoBuy: 0.25,
    failRateCryptoSell: 0.25,
    failRatePayout: 0.25,
    failRateKyc: 0.25,
    buySlippageBpsMax: 100,
  },
};

export function getSandboxPresetConfig(preset: SandboxPresetName): SandboxPresetConfig | null {
  if (preset === "custom") return null;

  return SANDBOX_PRESETS[preset];
}
