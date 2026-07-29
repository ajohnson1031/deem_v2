// src/queues/kycQueue.ts
import { Queue } from "bullmq";
import { getBullMqConnection } from "./connection.js";

export const KYC_QUEUE_NAME = "kyc";

export const kycQueue = new Queue(KYC_QUEUE_NAME, {
  connection: getBullMqConnection(),
});
