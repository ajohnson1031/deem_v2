// src/modules/rates/routes.ts
import type { FastifyPluginAsync } from "fastify";

import { MOCK_XRP_USD_RATE } from "../../lib/rates.js";

export const ratesRoutes: FastifyPluginAsync = async (app) => {
  app.get("/", async (_req, reply) => {
    return reply.send({ xrpUsdRate: MOCK_XRP_USD_RATE });
  });
};
