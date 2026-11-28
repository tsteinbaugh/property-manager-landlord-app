-- AlterTable
ALTER TABLE "Tenant" ADD COLUMN     "deathContact" TEXT,
ADD COLUMN     "emergencyContactAddress" TEXT,
ADD COLUMN     "emergencyContactIsDeathContact" BOOLEAN,
ADD COLUMN     "mailingAddress" TEXT,
ADD COLUMN     "petCaretaker" TEXT;
