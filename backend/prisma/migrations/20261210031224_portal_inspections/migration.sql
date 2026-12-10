-- AlterTable
ALTER TABLE "Inspection" ADD COLUMN     "replyByTenantId" TEXT,
ADD COLUMN     "responseByTenantId" TEXT,
ADD COLUMN     "returnedByTenantId" TEXT,
ADD COLUMN     "tenantPortalAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "InspectionItem" ADD COLUMN     "tenantId" TEXT;

-- AlterTable
ALTER TABLE "InspectionReview" ADD COLUMN     "tenantId" TEXT;
