// src/modules/users/routes.ts
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../db/prisma.js";

export const usersRoutes: FastifyPluginAsync = async (app) => {
  app.patch("/me", async (req: any, reply) => {
    const body = z
      .object({
        firstName: z.string().trim().min(1),
        lastName: z.string().trim().min(1),
        email: z.string().trim().email().optional(),
      })
      .parse(req.body);

    let user;

    try {
      user = await prisma.user.update({
        where: { id: req.user.id },
        data: {
          firstName: body.firstName,
          lastName: body.lastName,
          ...(body.email ? { email: body.email } : {}),
        },
      });
    } catch (e: any) {
      if (e?.code === "P2002") {
        return reply.code(409).send({ error: "EMAIL_ALREADY_IN_USE" });
      }

      throw e;
    }

    return reply.send({
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  });
};
