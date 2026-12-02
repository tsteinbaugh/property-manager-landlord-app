-- AlterTable
ALTER TABLE "Income" ADD COLUMN     "settlementId" TEXT;

-- CreateTable
CREATE TABLE "LeaseSettlement" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "depositInterest" DECIMAL(10,2),
    "statementSentOn" TIMESTAMP(3),
    "statementMethod" TEXT,
    "refundPaidOn" TIMESTAMP(3),
    "refundMethod" TEXT,
    "refundNote" TEXT,
    "notes" TEXT,
    "closedAs" TEXT,
    "closedAt" TIMESTAMP(3),
    "closedFigures" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LeaseSettlement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SettlementCharge" (
    "id" TEXT NOT NULL,
    "settlementId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SettlementCharge_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LeaseSettlement_leaseId_key" ON "LeaseSettlement"("leaseId");

-- CreateIndex
CREATE INDEX "SettlementCharge_settlementId_idx" ON "SettlementCharge"("settlementId");

-- AddForeignKey
ALTER TABLE "Income" ADD CONSTRAINT "Income_settlementId_fkey" FOREIGN KEY ("settlementId") REFERENCES "LeaseSettlement"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaseSettlement" ADD CONSTRAINT "LeaseSettlement_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SettlementCharge" ADD CONSTRAINT "SettlementCharge_settlementId_fkey" FOREIGN KEY ("settlementId") REFERENCES "LeaseSettlement"("id") ON DELETE CASCADE ON UPDATE CASCADE;
