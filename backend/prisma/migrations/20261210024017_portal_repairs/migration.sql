-- AlterTable
ALTER TABLE "MaintenanceRequest" ADD COLUMN     "entryAllowed" BOOLEAN,
ADD COLUMN     "entryTimes" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "portalAccessId" TEXT,
ADD COLUMN     "urgency" TEXT;

-- AlterTable
ALTER TABLE "MaintenanceRequestDocument" ADD COLUMN     "fromTenant" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "MaintenanceRequest_portalAccessId_idx" ON "MaintenanceRequest"("portalAccessId");

-- AddForeignKey
ALTER TABLE "MaintenanceRequest" ADD CONSTRAINT "MaintenanceRequest_portalAccessId_fkey" FOREIGN KEY ("portalAccessId") REFERENCES "PortalAccess"("id") ON DELETE SET NULL ON UPDATE CASCADE;
