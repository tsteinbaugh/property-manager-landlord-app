-- CreateTable
CREATE TABLE "LegalFiling" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "issueIds" JSONB NOT NULL DEFAULT '[]',
    "answers" JSONB NOT NULL DEFAULT '{}',
    "filedOn" DATE,
    "caseNumber" TEXT,
    "division" TEXT,
    "returnAt" TIMESTAMP(3),
    "feePaid" DECIMAL(10,2),
    "cancelledAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LegalFiling_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LegalFiling_leaseId_idx" ON "LegalFiling"("leaseId");

-- AddForeignKey
ALTER TABLE "LegalFiling" ADD CONSTRAINT "LegalFiling_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
