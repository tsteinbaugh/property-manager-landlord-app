-- AlterEnum
ALTER TYPE "DepositStatus" ADD VALUE 'APPLIED';

-- AlterEnum
ALTER TYPE "DepositType" ADD VALUE 'LAST_MONTH';

-- AlterTable
ALTER TABLE "Deposit" ADD COLUMN     "appliesToPeriod" TIMESTAMP(3);
