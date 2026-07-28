// src/queues/withdrawalQueue.ts
import { Queue } from "bullmq";
import { getBullMqConnection } from "./connection.js";

export const WITHDRAWAL_QUEUE_NAME = "withdrawal";

export const withdrawalQueue = new Queue(WITHDRAWAL_QUEUE_NAME, {
  connection: getBullMqConnection(),
});
