-- CreateTable
CREATE TABLE "LeaseTenantDocument" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "givenOn" TIMESTAMP(3),
    "notApplicable" BOOLEAN NOT NULL DEFAULT false,
    "fileName" TEXT,
    "documentKey" TEXT,
    "uploadedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LeaseTenantDocument_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LeaseTenantDocument_leaseId_documentId_key" ON "LeaseTenantDocument"("leaseId", "documentId");

-- AddForeignKey
ALTER TABLE "LeaseTenantDocument" ADD CONSTRAINT "LeaseTenantDocument_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
