-- AlterTable
ALTER TABLE "SettlementCharge" ADD COLUMN     "inspectionItemId" TEXT;

-- AddForeignKey
ALTER TABLE "SettlementCharge" ADD CONSTRAINT "SettlementCharge_inspectionItemId_fkey" FOREIGN KEY ("inspectionItemId") REFERENCES "InspectionItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;
