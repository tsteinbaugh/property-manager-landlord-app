-- CreateEnum
CREATE TYPE "ChargeQuestionKind" AS ENUM ('RENT', 'REPAIR', 'SETTLEMENT');

-- CreateTable
CREATE TABLE "ChargeQuestion" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "kind" "ChargeQuestionKind" NOT NULL,
    "ref" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "askedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "answer" TEXT,
    "answeredAt" TIMESTAMP(3),

    CONSTRAINT "ChargeQuestion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ChargeQuestion_leaseId_idx" ON "ChargeQuestion"("leaseId");

-- AddForeignKey
ALTER TABLE "ChargeQuestion" ADD CONSTRAINT "ChargeQuestion_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
