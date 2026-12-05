/*
  Warnings:

  - You are about to drop the column `expenseId` on the `SettlementCharge` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "SettlementCharge" DROP CONSTRAINT "SettlementCharge_expenseId_fkey";

-- AlterTable
ALTER TABLE "Expense" ADD COLUMN     "maintenanceRequestId" TEXT;

-- AlterTable
ALTER TABLE "SettlementCharge" DROP COLUMN "expenseId";

-- CreateTable
CREATE TABLE "MaintenanceRequestDocument" (
    "id" TEXT NOT NULL,
    "maintenanceRequestId" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "documentKey" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MaintenanceRequestDocument_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MaintenanceRequestDocument_maintenanceRequestId_idx" ON "MaintenanceRequestDocument"("maintenanceRequestId");

-- AddForeignKey
ALTER TABLE "Expense" ADD CONSTRAINT "Expense_maintenanceRequestId_fkey" FOREIGN KEY ("maintenanceRequestId") REFERENCES "MaintenanceRequest"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceRequestDocument" ADD CONSTRAINT "MaintenanceRequestDocument_maintenanceRequestId_fkey" FOREIGN KEY ("maintenanceRequestId") REFERENCES "MaintenanceRequest"("id") ON DELETE CASCADE ON UPDATE CASCADE;
