-- AlterTable
ALTER TABLE "Inspection" ADD COLUMN     "signedDocumentKey" TEXT,
ADD COLUMN     "signedFileName" TEXT,
ADD COLUMN     "signedUploadedAt" TIMESTAMP(3);
