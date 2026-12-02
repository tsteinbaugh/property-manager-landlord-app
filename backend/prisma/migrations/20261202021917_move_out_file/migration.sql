-- AlterTable
ALTER TABLE "LeaseMoveOut" ADD COLUMN     "documentKey" TEXT,
ADD COLUMN     "fileName" TEXT,
ADD COLUMN     "uploadedAt" TIMESTAMP(3);
