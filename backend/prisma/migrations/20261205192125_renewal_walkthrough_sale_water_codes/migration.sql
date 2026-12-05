-- AlterEnum
ALTER TYPE "DepositStatus" ADD VALUE 'TRANSFERRED';

-- AlterEnum
ALTER TYPE "InspectionKind" ADD VALUE 'RENEWAL';

-- DropIndex
DROP INDEX "PropertyDocument_propertyId_kind_key";

-- AlterTable
ALTER TABLE "Income" ADD COLUMN     "maintenanceRequestId" TEXT;

-- AlterTable
ALTER TABLE "LeaseMoveOut" ADD COLUMN     "leaseHasEarlyClause" BOOLEAN;

-- AlterTable
ALTER TABLE "LeaseSettlement" ADD COLUMN     "interestInputs" JSONB NOT NULL DEFAULT '{}',
ADD COLUMN     "newTenantMovedInOn" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "LeaseTenantDocument" ADD COLUMN     "propertyDocumentId" TEXT,
ADD COLUMN     "writtenAnswers" JSONB,
ADD COLUMN     "writtenAt" TIMESTAMP(3),
ADD COLUMN     "writtenDocumentKey" TEXT;

-- AlterTable
ALTER TABLE "MaintenanceRequest" ADD COLUMN     "chargeAmount" DECIMAL(10,2),
ADD COLUMN     "chargeLeaseId" TEXT,
ADD COLUMN     "chargedOn" TIMESTAMP(3),
ADD COLUMN     "inspectionItemId" TEXT,
ADD COLUMN     "waterFeatureId" TEXT;

-- AlterTable
ALTER TABLE "MaintenanceSchedule" ADD COLUMN     "waterFeatureId" TEXT;

-- AlterTable
ALTER TABLE "PropertyDocument" ADD COLUMN     "replacedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "LeaseSale" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "soldOn" TIMESTAMP(3),
    "rentThrough" TIMESTAMP(3),
    "buyerName" TEXT,
    "buyerAddress" TEXT,
    "buyerContact" TEXT,
    "depositsTransferred" BOOLEAN,
    "depositsTransferredOn" TIMESTAMP(3),
    "tenantNotified" BOOLEAN,
    "tenantNotifiedOn" TIMESTAMP(3),
    "tenantNotifiedHow" TEXT,
    "notes" TEXT,
    "fileName" TEXT,
    "documentKey" TEXT,
    "uploadedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LeaseSale_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterFeature" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "kind" TEXT,
    "name" TEXT,
    "location" TEXT,
    "sizeGallons" INTEGER,
    "sanitizer" TEXT,
    "equipment" TEXT,
    "fenced" BOOLEAN,
    "cover" TEXT,
    "lastServicedDate" TIMESTAMP(3),
    "lastWaterTestDate" TIMESTAMP(3),
    "openedDate" TIMESTAMP(3),
    "closedDate" TIMESTAMP(3),
    "notes" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "retiredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WaterFeature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PropertyEntryCode" (
    "id" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "codeEncrypted" TEXT NOT NULL,
    "changedOn" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PropertyEntryCode_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LeaseSale_leaseId_key" ON "LeaseSale"("leaseId");

-- CreateIndex
CREATE INDEX "WaterFeature_userId_idx" ON "WaterFeature"("userId");

-- CreateIndex
CREATE INDEX "WaterFeature_entityId_idx" ON "WaterFeature"("entityId");

-- CreateIndex
CREATE INDEX "WaterFeature_propertyId_idx" ON "WaterFeature"("propertyId");

-- CreateIndex
CREATE INDEX "PropertyEntryCode_propertyId_label_idx" ON "PropertyEntryCode"("propertyId", "label");

-- CreateIndex
CREATE INDEX "MaintenanceRequest_waterFeatureId_idx" ON "MaintenanceRequest"("waterFeatureId");

-- CreateIndex
CREATE INDEX "MaintenanceRequest_chargeLeaseId_idx" ON "MaintenanceRequest"("chargeLeaseId");

-- CreateIndex
CREATE INDEX "MaintenanceSchedule_waterFeatureId_idx" ON "MaintenanceSchedule"("waterFeatureId");

-- CreateIndex
CREATE INDEX "PropertyDocument_propertyId_kind_idx" ON "PropertyDocument"("propertyId", "kind");

-- AddForeignKey
ALTER TABLE "LeaseTenantDocument" ADD CONSTRAINT "LeaseTenantDocument_propertyDocumentId_fkey" FOREIGN KEY ("propertyDocumentId") REFERENCES "PropertyDocument"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Income" ADD CONSTRAINT "Income_maintenanceRequestId_fkey" FOREIGN KEY ("maintenanceRequestId") REFERENCES "MaintenanceRequest"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceRequest" ADD CONSTRAINT "MaintenanceRequest_waterFeatureId_fkey" FOREIGN KEY ("waterFeatureId") REFERENCES "WaterFeature"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceRequest" ADD CONSTRAINT "MaintenanceRequest_chargeLeaseId_fkey" FOREIGN KEY ("chargeLeaseId") REFERENCES "Lease"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceRequest" ADD CONSTRAINT "MaintenanceRequest_inspectionItemId_fkey" FOREIGN KEY ("inspectionItemId") REFERENCES "InspectionItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceSchedule" ADD CONSTRAINT "MaintenanceSchedule_waterFeatureId_fkey" FOREIGN KEY ("waterFeatureId") REFERENCES "WaterFeature"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaseSale" ADD CONSTRAINT "LeaseSale_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaterFeature" ADD CONSTRAINT "WaterFeature_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "Entity"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaterFeature" ADD CONSTRAINT "WaterFeature_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyEntryCode" ADD CONSTRAINT "PropertyEntryCode_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;
