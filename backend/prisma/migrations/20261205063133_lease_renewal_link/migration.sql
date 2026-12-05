-- AlterTable
ALTER TABLE "Lease" ADD COLUMN     "renewsLeaseId" TEXT;

-- CreateIndex
CREATE INDEX "Lease_renewsLeaseId_idx" ON "Lease"("renewsLeaseId");

-- AddForeignKey
ALTER TABLE "Lease" ADD CONSTRAINT "Lease_renewsLeaseId_fkey" FOREIGN KEY ("renewsLeaseId") REFERENCES "Lease"("id") ON DELETE SET NULL ON UPDATE CASCADE;
