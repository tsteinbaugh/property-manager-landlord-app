-- CreateEnum
CREATE TYPE "BasicsStatus" AS ENUM ('WORKING', 'NOT_WORKING', 'NOT_APPLICABLE');

-- AlterEnum
BEGIN;
CREATE TYPE "InspectionCondition_new" AS ENUM ('GOOD', 'FAIR', 'POOR', 'MISSING', 'DAMAGED');
ALTER TABLE "InspectionItem" ALTER COLUMN "condition" TYPE "InspectionCondition_new" USING ("condition"::text::"InspectionCondition_new");
ALTER TABLE "InspectionReview" ALTER COLUMN "agreedCondition" TYPE "InspectionCondition_new" USING ("agreedCondition"::text::"InspectionCondition_new");
ALTER TYPE "InspectionCondition" RENAME TO "InspectionCondition_old";
ALTER TYPE "InspectionCondition_new" RENAME TO "InspectionCondition";
DROP TYPE "public"."InspectionCondition_old";
COMMIT;

-- AlterTable
ALTER TABLE "Lease" ADD COLUMN     "basicsFormOff" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "MaintenanceRequest" ADD COLUMN     "basicsAnswerId" TEXT;

-- CreateTable
CREATE TABLE "MoveInBasicsForm" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "givenOn" DATE,
    "returnedOn" DATE,
    "returnedByTenantId" TEXT,
    "tenantPortalAt" TIMESTAMP(3),
    "tenantComments" TEXT,
    "landlordNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MoveInBasicsForm_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MoveInBasicsAnswer" (
    "id" TEXT NOT NULL,
    "formId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "status" "BasicsStatus" NOT NULL,
    "note" TEXT,
    "tenantId" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MoveInBasicsAnswer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MoveInBasicsForm_leaseId_key" ON "MoveInBasicsForm"("leaseId");

-- CreateIndex
CREATE UNIQUE INDEX "MoveInBasicsAnswer_formId_key_key" ON "MoveInBasicsAnswer"("formId", "key");

-- AddForeignKey
ALTER TABLE "MaintenanceRequest" ADD CONSTRAINT "MaintenanceRequest_basicsAnswerId_fkey" FOREIGN KEY ("basicsAnswerId") REFERENCES "MoveInBasicsAnswer"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MoveInBasicsForm" ADD CONSTRAINT "MoveInBasicsForm_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MoveInBasicsAnswer" ADD CONSTRAINT "MoveInBasicsAnswer_formId_fkey" FOREIGN KEY ("formId") REFERENCES "MoveInBasicsForm"("id") ON DELETE CASCADE ON UPDATE CASCADE;

