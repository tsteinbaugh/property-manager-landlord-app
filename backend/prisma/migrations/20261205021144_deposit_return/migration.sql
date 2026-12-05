-- AlterTable
ALTER TABLE "LeaseSettlement" ADD COLUMN     "depositDemandedOn" TIMESTAMP(3),
ADD COLUMN     "forwardingAddressReceivedOn" TIMESTAMP(3),
ADD COLUMN     "noticeSentOn" TIMESTAMP(3),
ADD COLUMN     "refundPayableTo" TEXT,
ADD COLUMN     "statementPdfAt" TIMESTAMP(3),
ADD COLUMN     "statementPdfKey" TEXT;

-- AlterTable
ALTER TABLE "SettlementCharge" ADD COLUMN     "expenseId" TEXT,
ADD COLUMN     "maintenanceRequestId" TEXT;

-- CreateTable
CREATE TABLE "SettlementDelivery" (
    "id" TEXT NOT NULL,
    "settlementId" TEXT NOT NULL,
    "tenantId" TEXT,
    "recipientName" TEXT NOT NULL,
    "what" TEXT NOT NULL DEFAULT 'STATEMENT',
    "method" TEXT NOT NULL,
    "address" TEXT,
    "email" TEXT,
    "sentOn" TIMESTAMP(3),
    "mailService" TEXT,
    "trackingNumber" TEXT,
    "handedTo" TEXT,
    "cameBackOn" TIMESTAMP(3),
    "notes" TEXT,
    "receiptPdfKey" TEXT,
    "receiptPdfAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SettlementDelivery_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SettlementDeliveryFile" (
    "id" TEXT NOT NULL,
    "deliveryId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "documentKey" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SettlementDeliveryFile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SettlementDelivery_settlementId_idx" ON "SettlementDelivery"("settlementId");

-- CreateIndex
CREATE INDEX "SettlementDeliveryFile_deliveryId_idx" ON "SettlementDeliveryFile"("deliveryId");

-- AddForeignKey
ALTER TABLE "SettlementDelivery" ADD CONSTRAINT "SettlementDelivery_settlementId_fkey" FOREIGN KEY ("settlementId") REFERENCES "LeaseSettlement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SettlementDelivery" ADD CONSTRAINT "SettlementDelivery_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SettlementDeliveryFile" ADD CONSTRAINT "SettlementDeliveryFile_deliveryId_fkey" FOREIGN KEY ("deliveryId") REFERENCES "SettlementDelivery"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SettlementCharge" ADD CONSTRAINT "SettlementCharge_expenseId_fkey" FOREIGN KEY ("expenseId") REFERENCES "Expense"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SettlementCharge" ADD CONSTRAINT "SettlementCharge_maintenanceRequestId_fkey" FOREIGN KEY ("maintenanceRequestId") REFERENCES "MaintenanceRequest"("id") ON DELETE SET NULL ON UPDATE CASCADE;
