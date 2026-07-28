-- AlterTable
ALTER TABLE "GiftCard" ADD COLUMN IF NOT EXISTS "balanceCents" INTEGER,
ADD COLUMN IF NOT EXISTS "balanceCheckedAt" TIMESTAMP(3);

-- Backfill: existing active duplicates (same user+brand+last4) predate
-- duplicate detection. Keep the oldest of each group active; soft-disable
-- the rest so the new unique index below can be created.
WITH ranked AS (
  SELECT "id",
    ROW_NUMBER() OVER (
      PARTITION BY "userId", "brand", "last4"
      ORDER BY "createdAt" ASC
    ) AS rn
  FROM "GiftCard"
  WHERE "brand" IS NOT NULL AND "last4" IS NOT NULL AND "status" = 'ACTIVE'
)
UPDATE "GiftCard"
SET "status" = 'DISABLED'
WHERE "id" IN (SELECT "id" FROM ranked WHERE rn > 1);

-- Duplicate-card detection: only enforced when both brand and last4 are
-- known, and only against still-active cards, so a user can't add the same
-- brand+last4 gift card twice while it's active. Expressed as a partial
-- index (not a Prisma @@unique) since Prisma can't model "unique only when
-- these columns are non-null and status = 'ACTIVE'".
CREATE UNIQUE INDEX IF NOT EXISTS "GiftCard_userId_brand_last4_active_key"
ON "GiftCard" ("userId", "brand", "last4")
WHERE "brand" IS NOT NULL AND "last4" IS NOT NULL AND "status" = 'ACTIVE';
