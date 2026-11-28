-- AlterTable
ALTER TABLE "Lease" ADD COLUMN     "rentDueDay" INTEGER;

-- CreateTable
CREATE TABLE "LeaseFee" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "amount" DECIMAL(10,2),
    "amountNote" TEXT,
    "frequency" TEXT NOT NULL,
    "required" BOOLEAN NOT NULL,
    "refundable" BOOLEAN,
    "due" TEXT NOT NULL,
    "dueNote" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LeaseFee_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LeaseFee_leaseId_idx" ON "LeaseFee"("leaseId");

-- AddForeignKey
ALTER TABLE "LeaseFee" ADD CONSTRAINT "LeaseFee_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
