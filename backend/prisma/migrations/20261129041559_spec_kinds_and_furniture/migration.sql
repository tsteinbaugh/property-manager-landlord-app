-- AlterTable
ALTER TABLE "Appliance" ADD COLUMN     "description" TEXT,
ADD COLUMN     "kind" TEXT,
ADD COLUMN     "leaseTerm" TEXT;

-- CreateTable
CREATE TABLE "FurnitureItem" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "description" TEXT,
    "location" TEXT,
    "quantity" INTEGER,
    "notes" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "retiredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FurnitureItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "FurnitureItem_userId_idx" ON "FurnitureItem"("userId");

-- CreateIndex
CREATE INDEX "FurnitureItem_entityId_idx" ON "FurnitureItem"("entityId");

-- CreateIndex
CREATE INDEX "FurnitureItem_propertyId_idx" ON "FurnitureItem"("propertyId");

-- AddForeignKey
ALTER TABLE "FurnitureItem" ADD CONSTRAINT "FurnitureItem_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "Entity"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FurnitureItem" ADD CONSTRAINT "FurnitureItem_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
