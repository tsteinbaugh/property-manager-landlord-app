-- AlterTable
ALTER TABLE "PaymentReceipt" ADD COLUMN     "voidReason" TEXT,
ADD COLUMN     "voidSentTo" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "voidedAt" TIMESTAMP(3);
