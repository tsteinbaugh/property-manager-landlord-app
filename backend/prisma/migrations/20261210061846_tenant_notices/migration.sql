-- CreateTable
CREATE TABLE "TenantNotice" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "givenOn" TEXT NOT NULL,
    "moveOutOn" TEXT NOT NULL,
    "noRenewal" BOOLEAN NOT NULL DEFAULT false,
    "earliestEnd" TEXT,
    "shown" JSONB,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "withdrawnAt" TIMESTAMP(3),
    "writtenOn" TEXT,

    CONSTRAINT "TenantNotice_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TenantNotice_leaseId_idx" ON "TenantNotice"("leaseId");

-- AddForeignKey
ALTER TABLE "TenantNotice" ADD CONSTRAINT "TenantNotice_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
