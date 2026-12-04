-- AlterTable
ALTER TABLE "LeaseMoveOut" ADD COLUMN     "addendumId" TEXT;

-- AlterTable
ALTER TABLE "SettlementCharge" ADD COLUMN     "addendumId" TEXT;

-- CreateTable
CREATE TABLE "LeaseAddendum" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "kind" TEXT NOT NULL,
    "terms" JSONB NOT NULL DEFAULT '{}',
    "stage" "LeaseStage" NOT NULL DEFAULT 'DRAFT',
    "frozen" JSONB,
    "lockedAt" TIMESTAMP(3),
    "signedAt" TIMESTAMP(3),
    "generatedDocumentKey" TEXT,
    "generatedDocumentAt" TIMESTAMP(3),
    "documentKey" TEXT,
    "documentFileName" TEXT,
    "documentUploadedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LeaseAddendum_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LeaseAddendum_leaseId_idx" ON "LeaseAddendum"("leaseId");

-- CreateIndex
CREATE UNIQUE INDEX "LeaseAddendum_leaseId_number_key" ON "LeaseAddendum"("leaseId", "number");

-- AddForeignKey
ALTER TABLE "LeaseMoveOut" ADD CONSTRAINT "LeaseMoveOut_addendumId_fkey" FOREIGN KEY ("addendumId") REFERENCES "LeaseAddendum"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SettlementCharge" ADD CONSTRAINT "SettlementCharge_addendumId_fkey" FOREIGN KEY ("addendumId") REFERENCES "LeaseAddendum"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaseAddendum" ADD CONSTRAINT "LeaseAddendum_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
