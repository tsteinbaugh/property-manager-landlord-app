-- AlterTable
ALTER TABLE "Delivery" ADD COLUMN     "checkedAt" TIMESTAMP(3),
ADD COLUMN     "eventAt" TIMESTAMP(3),
ADD COLUMN     "kind" TEXT,
ADD COLUMN     "lastEvent" TEXT,
ADD COLUMN     "leaseId" TEXT,
ADD COLUMN     "tenantId" TEXT;

-- CreateIndex
CREATE INDEX "Delivery_tenantId_idx" ON "Delivery"("tenantId");

-- CreateIndex
CREATE INDEX "Delivery_leaseId_idx" ON "Delivery"("leaseId");
