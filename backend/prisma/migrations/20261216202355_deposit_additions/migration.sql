-- AlterTable
ALTER TABLE "Deposit" ADD COLUMN     "amountReceived" DECIMAL(10,2);

-- AlterTable
ALTER TABLE "PaymentReceipt" ADD COLUMN     "depositAdditionId" TEXT;

-- CreateTable
CREATE TABLE "DepositAddition" (
    "id" TEXT NOT NULL,
    "depositId" TEXT NOT NULL,
    "addendumId" TEXT,
    "amount" DECIMAL(10,2) NOT NULL,
    "receivedOn" TIMESTAMP(3) NOT NULL,
    "paidBy" TEXT NOT NULL,
    "method" TEXT,
    "voidedAt" TIMESTAMP(3),
    "voidReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DepositAddition_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DepositAddition_depositId_idx" ON "DepositAddition"("depositId");

-- AddForeignKey
ALTER TABLE "DepositAddition" ADD CONSTRAINT "DepositAddition_depositId_fkey" FOREIGN KEY ("depositId") REFERENCES "Deposit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DepositAddition" ADD CONSTRAINT "DepositAddition_addendumId_fkey" FOREIGN KEY ("addendumId") REFERENCES "LeaseAddendum"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentReceipt" ADD CONSTRAINT "PaymentReceipt_depositAdditionId_fkey" FOREIGN KEY ("depositAdditionId") REFERENCES "DepositAddition"("id") ON DELETE SET NULL ON UPDATE CASCADE;
