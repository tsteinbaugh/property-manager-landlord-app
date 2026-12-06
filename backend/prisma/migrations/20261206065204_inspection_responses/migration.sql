-- CreateEnum
CREATE TYPE "InspectionParty" AS ENUM ('LANDLORD', 'TENANT');

-- CreateEnum
CREATE TYPE "InspectionVerdict" AS ENUM ('ACCURATE', 'DISPUTED');

-- AlterTable
ALTER TABLE "Inspection" ADD COLUMN     "filledBy" "InspectionParty" NOT NULL DEFAULT 'LANDLORD',
ADD COLUMN     "givenForReviewOn" TIMESTAMP(3),
ADD COLUMN     "replyComments" TEXT,
ADD COLUMN     "replySubmittedAt" TIMESTAMP(3),
ADD COLUMN     "responseComments" TEXT,
ADD COLUMN     "responseSubmittedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "InspectionItem" ADD COLUMN     "addedBy" "InspectionParty";

-- AlterTable
ALTER TABLE "InspectionMedia" ADD COLUMN     "reviewId" TEXT;

-- CreateTable
CREATE TABLE "InspectionReview" (
    "id" TEXT NOT NULL,
    "inspectionId" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "party" "InspectionParty" NOT NULL,
    "verdict" "InspectionVerdict" NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InspectionReview_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "InspectionReview_inspectionId_idx" ON "InspectionReview"("inspectionId");

-- CreateIndex
CREATE UNIQUE INDEX "InspectionReview_itemId_party_key" ON "InspectionReview"("itemId", "party");

-- CreateIndex
CREATE INDEX "InspectionMedia_reviewId_idx" ON "InspectionMedia"("reviewId");

-- AddForeignKey
ALTER TABLE "InspectionReview" ADD CONSTRAINT "InspectionReview_inspectionId_fkey" FOREIGN KEY ("inspectionId") REFERENCES "Inspection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InspectionReview" ADD CONSTRAINT "InspectionReview_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "InspectionItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InspectionMedia" ADD CONSTRAINT "InspectionMedia_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "InspectionReview"("id") ON DELETE CASCADE ON UPDATE CASCADE;
