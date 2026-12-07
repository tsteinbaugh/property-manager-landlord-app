-- AlterTable
ALTER TABLE "LeaseTenant" ADD COLUMN     "addedByAddendumId" TEXT,
ADD COLUMN     "addedOn" TIMESTAMP(3),
ADD COLUMN     "leftByAddendumId" TEXT,
ADD COLUMN     "leftOn" TIMESTAMP(3),
ADD COLUMN     "released" BOOLEAN;
