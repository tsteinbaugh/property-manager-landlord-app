-- AlterTable
ALTER TABLE "Tenant" ADD COLUMN     "currentState" TEXT,
ADD COLUMN     "depositReturnDetails" TEXT,
ADD COLUMN     "depositReturnMethod" TEXT,
ADD COLUMN     "forwardingAddress" TEXT;

-- CreateTable
CREATE TABLE "LeaseMoveOut" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "reason" TEXT,
    "noticeGivenOn" TIMESTAMP(3),
    "tenancyEndsOn" TIMESTAMP(3),
    "movedOutOn" TIMESTAMP(3),
    "keysReturned" BOOLEAN,
    "keysReturnedOn" TIMESTAMP(3),
    "belongingsLeft" BOOLEAN,
    "rentOwedAfterMoveOut" BOOLEAN,
    "rentChargedThrough" TIMESTAMP(3),
    "rentChargedThroughNote" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LeaseMoveOut_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LeaseMoveOut_leaseId_key" ON "LeaseMoveOut"("leaseId");

-- AddForeignKey
ALTER TABLE "LeaseMoveOut" ADD CONSTRAINT "LeaseMoveOut_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
