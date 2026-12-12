-- AlterTable
ALTER TABLE "Property" ADD COLUMN     "hoaDuesDueDate" TIMESTAMP(3),
ADD COLUMN     "hoaDuesFrequency" TEXT,
ADD COLUMN     "insuranceRenewalDate" TIMESTAMP(3),
ADD COLUMN     "propertyTaxDueDate" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "TenantDocument" ADD COLUMN     "expiresOn" TIMESTAMP(3);
