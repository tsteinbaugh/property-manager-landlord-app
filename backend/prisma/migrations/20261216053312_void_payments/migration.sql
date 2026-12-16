-- AlterTable
ALTER TABLE "Income" ADD COLUMN     "voidReason" TEXT,
ADD COLUMN     "voidedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "VoidedDeposit" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "record" JSONB NOT NULL,
    "receiptIds" JSONB NOT NULL DEFAULT '[]',
    "reason" TEXT NOT NULL,
    "voidedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VoidedDeposit_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "VoidedDeposit_leaseId_idx" ON "VoidedDeposit"("leaseId");

-- AddForeignKey
ALTER TABLE "VoidedDeposit" ADD CONSTRAINT "VoidedDeposit_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
