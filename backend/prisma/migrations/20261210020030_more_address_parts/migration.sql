-- AlterTable
ALTER TABLE "Entity" ADD COLUMN     "mailingCity" TEXT,
ADD COLUMN     "mailingState" TEXT,
ADD COLUMN     "mailingStreet" TEXT,
ADD COLUMN     "mailingUnit" TEXT,
ADD COLUMN     "mailingZip" TEXT,
ADD COLUMN     "registeredAgentCity" TEXT,
ADD COLUMN     "registeredAgentState" TEXT,
ADD COLUMN     "registeredAgentStreet" TEXT,
ADD COLUMN     "registeredAgentUnit" TEXT,
ADD COLUMN     "registeredAgentZip" TEXT;

-- AlterTable
ALTER TABLE "LeaseSale" ADD COLUMN     "buyerCity" TEXT,
ADD COLUMN     "buyerState" TEXT,
ADD COLUMN     "buyerStreet" TEXT,
ADD COLUMN     "buyerUnit" TEXT,
ADD COLUMN     "buyerZip" TEXT;

-- AlterTable
ALTER TABLE "SettlementDelivery" ADD COLUMN     "addressCity" TEXT,
ADD COLUMN     "addressState" TEXT,
ADD COLUMN     "addressStreet" TEXT,
ADD COLUMN     "addressUnit" TEXT,
ADD COLUMN     "addressZip" TEXT;

-- AlterTable
ALTER TABLE "Tenant" ADD COLUMN     "emergencyContactCity" TEXT,
ADD COLUMN     "emergencyContactState" TEXT,
ADD COLUMN     "emergencyContactStreet" TEXT,
ADD COLUMN     "emergencyContactUnit" TEXT,
ADD COLUMN     "emergencyContactZip" TEXT;
