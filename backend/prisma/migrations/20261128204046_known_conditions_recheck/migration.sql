-- AlterTable
ALTER TABLE "Lease" ADD COLUMN     "confirmedConditions" JSONB NOT NULL DEFAULT '{}';

-- AlterTable
ALTER TABLE "Property" ADD COLUMN     "factDates" JSONB NOT NULL DEFAULT '{}';
