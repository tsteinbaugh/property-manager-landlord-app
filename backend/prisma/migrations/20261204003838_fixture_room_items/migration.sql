-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "FixtureType" ADD VALUE 'DOOR';
ALTER TYPE "FixtureType" ADD VALUE 'WINDOW';
ALTER TYPE "FixtureType" ADD VALUE 'WINDOW_COVERING';
ALTER TYPE "FixtureType" ADD VALUE 'LIGHT_FIXTURE';
ALTER TYPE "FixtureType" ADD VALUE 'OUTLET_SWITCH';
ALTER TYPE "FixtureType" ADD VALUE 'CABINET';
ALTER TYPE "FixtureType" ADD VALUE 'CLOSET';
ALTER TYPE "FixtureType" ADD VALUE 'SCREEN';
ALTER TYPE "FixtureType" ADD VALUE 'CEILING_FAN';
ALTER TYPE "FixtureType" ADD VALUE 'OTHER';

-- AlterTable
ALTER TABLE "Fixture" ADD COLUMN     "description" TEXT;
