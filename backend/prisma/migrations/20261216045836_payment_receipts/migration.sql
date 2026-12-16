-- CreateTable
CREATE TABLE "PaymentReceipt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "incomeId" TEXT,
    "depositId" TEXT,
    "number" INTEGER NOT NULL,
    "how" TEXT NOT NULL,
    "text" JSONB NOT NULL,
    "payment" JSONB NOT NULL,
    "pdfKey" TEXT,
    "sentTo" JSONB NOT NULL DEFAULT '[]',
    "signedKey" TEXT,
    "signedFileName" TEXT,
    "signedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PaymentReceipt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PaymentReceipt_leaseId_idx" ON "PaymentReceipt"("leaseId");

-- CreateIndex
CREATE INDEX "PaymentReceipt_incomeId_idx" ON "PaymentReceipt"("incomeId");

-- CreateIndex
CREATE INDEX "PaymentReceipt_depositId_idx" ON "PaymentReceipt"("depositId");

-- CreateIndex
CREATE UNIQUE INDEX "PaymentReceipt_userId_number_key" ON "PaymentReceipt"("userId", "number");

-- AddForeignKey
ALTER TABLE "PaymentReceipt" ADD CONSTRAINT "PaymentReceipt_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentReceipt" ADD CONSTRAINT "PaymentReceipt_incomeId_fkey" FOREIGN KEY ("incomeId") REFERENCES "Income"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentReceipt" ADD CONSTRAINT "PaymentReceipt_depositId_fkey" FOREIGN KEY ("depositId") REFERENCES "Deposit"("id") ON DELETE SET NULL ON UPDATE CASCADE;
