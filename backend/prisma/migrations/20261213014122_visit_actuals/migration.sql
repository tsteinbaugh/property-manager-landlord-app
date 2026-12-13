-- AlterTable
ALTER TABLE "Visit" ADD COLUMN     "actualEnd" TEXT,
ADD COLUMN     "actualStart" TEXT,
ADD COLUMN     "present" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "presentOthers" TEXT;
