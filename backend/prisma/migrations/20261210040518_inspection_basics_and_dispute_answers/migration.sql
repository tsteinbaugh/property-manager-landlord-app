-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "InspectionCondition" ADD VALUE 'WORKING';
ALTER TYPE "InspectionCondition" ADD VALUE 'NOT_WORKING';
ALTER TYPE "InspectionCondition" ADD VALUE 'NONE';

-- AlterTable
ALTER TABLE "InspectionReview" ADD COLUMN     "agreedCondition" "InspectionCondition";
