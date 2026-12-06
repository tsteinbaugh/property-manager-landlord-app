-- AlterEnum
ALTER TYPE "InspectionKind" ADD VALUE 'TENANT_FORM';

-- AlterTable
ALTER TABLE "InspectionMedia" ADD COLUMN     "takenAt" TEXT;
