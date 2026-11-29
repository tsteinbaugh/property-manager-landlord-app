-- CreateEnum
CREATE TYPE "LeaseStage" AS ENUM ('DRAFT', 'OUT_FOR_SIGNING', 'SIGNED');

-- AlterTable
ALTER TABLE "Lease" ADD COLUMN     "generatedDocumentKey" TEXT,
ADD COLUMN     "lockedAt" TIMESTAMP(3),
ADD COLUMN     "signedAt" TIMESTAMP(3),
ADD COLUMN     "stage" "LeaseStage" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "LeaseClause" ADD COLUMN     "frozenText" TEXT;

-- A PDF the app generated was kept in documentKey; it moves to its own slot so
-- documentKey holds only an uploaded signed copy (2026-11-29).
UPDATE "Lease" SET "generatedDocumentKey" = "documentKey", "documentKey" = NULL WHERE "documentKey" LIKE '%/generated-%';
