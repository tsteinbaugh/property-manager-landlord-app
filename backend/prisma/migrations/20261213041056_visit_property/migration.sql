-- DropForeignKey
ALTER TABLE "Visit" DROP CONSTRAINT "Visit_leaseId_fkey";

-- AlterTable
-- Each existing visit's property is its lease's.
ALTER TABLE "Visit" ADD COLUMN     "propertyId" TEXT,
ALTER COLUMN "leaseId" DROP NOT NULL;
UPDATE "Visit" v SET "propertyId" = l."propertyId" FROM "Lease" l WHERE l."id" = v."leaseId";
ALTER TABLE "Visit" ALTER COLUMN "propertyId" SET NOT NULL;

-- CreateIndex
CREATE INDEX "Visit_propertyId_idx" ON "Visit"("propertyId");

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE SET NULL ON UPDATE CASCADE;
