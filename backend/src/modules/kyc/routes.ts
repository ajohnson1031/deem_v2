// src/modules/kyc/routes.ts
//
// Deliberately narrow — GET / only ever returns {status, rejectionReason}.
// This is not a general-purpose "/me" endpoint, just enough for the mobile
// Withdraw gate to check freshness and for the verify-identity screen to
// poll during PENDING.
import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { prisma } from "../../db/prisma.js";
import { newId } from "../../lib/ids.js";
import { kycQueue } from "../../queues/kycQueue.js";
import { getKycDisplayStatus } from "./logic.js";

export const kycRoutes: FastifyPluginAsync = async (app) => {
  app.post("/", async (req: any, reply) => {
    const body = z
      .object({
        legalName: z.string().min(1),
        dateOfBirth: z.string().min(1),
        addressLine: z.string().min(1),
        ssnLast4: z.string().length(4),
        idFrontRef: z.string().optional(),
        idBackRef: z.string().optional(),
      })
      .parse(req.body);

    const submission = await prisma.kycSubmission.upsert({
      where: { userId: req.user.id },
      create: {
        id: newId(),
        user: { connect: { id: req.user.id } },
        legalName: body.legalName,
        dateOfBirth: body.dateOfBirth,
        addressLine: body.addressLine,
        ssnLast4: body.ssnLast4,
        idFrontRef: body.idFrontRef ?? "mock_id_front",
        idBackRef: body.idBackRef ?? "mock_id_back",
        status: "PENDING",
      },
      update: {
        legalName: body.legalName,
        dateOfBirth: body.dateOfBirth,
        addressLine: body.addressLine,
        ssnLast4: body.ssnLast4,
        idFrontRef: body.idFrontRef ?? "mock_id_front",
        idBackRef: body.idBackRef ?? "mock_id_back",
        status: "PENDING",
        rejectionReason: null,
      },
    });

    await prisma.user.update({
      where: { id: req.user.id },
      data: { kycStatus: "PENDING" },
    });

    await kycQueue.add(
      "process",
      { userId: req.user.id },
      {
        jobId: req.user.id,
        attempts: 3,
        backoff: { type: "exponential", delay: 1000 },
        removeOnComplete: 1000,
        removeOnFail: 1000,
      },
    );

    const ui = getKycDisplayStatus(submission.status, submission.rejectionReason);

    return reply.code(201).send({
      status: submission.status,
      rejectionReason: submission.rejectionReason,
      ...ui,
    });
  });

  app.get("/", async (req: any, reply) => {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        kycStatus: true,
        kycSubmission: { select: { rejectionReason: true } },
      },
    });

    const status = user?.kycStatus ?? "NOT_STARTED";
    const rejectionReason = user?.kycSubmission?.rejectionReason ?? null;
    const ui = getKycDisplayStatus(status, rejectionReason);

    return reply.send({ status, rejectionReason, ...ui });
  });
};
