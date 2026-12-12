-- AlterTable
ALTER TABLE "Lease" ADD COLUMN     "rentRemindersOff" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Tenant" ADD COLUMN     "rentRemindersOff" BOOLEAN NOT NULL DEFAULT false;
