-- AlterTable
ALTER TABLE "BankAccount" ADD COLUMN "isPrimary" BOOLEAN NOT NULL DEFAULT false;

-- Backfill: mark each user's oldest active bank account as primary, so
-- existing linked accounts don't all start with no primary at all.
UPDATE "BankAccount" b
SET "isPrimary" = true
WHERE b."id" = (
  SELECT b2."id"
  FROM "BankAccount" b2
  WHERE b2."userId" = b."userId" AND b2."status" = 'ACTIVE'
  ORDER BY b2."createdAt" ASC
  LIMIT 1
)
AND b."status" = 'ACTIVE';
