-- CreateTable
CREATE TABLE "EmailNoticeAnswer" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "agreed" BOOLEAN NOT NULL,
    "source" TEXT NOT NULL,
    "email" TEXT,
    "shown" JSONB,
    "confirmedAt" TIMESTAMP(3),
    "documentKey" TEXT,
    "documentFileName" TEXT,
    "createdById" TEXT,
    "at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EmailNoticeAnswer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "EmailNoticeAnswer_leaseId_tenantId_idx" ON "EmailNoticeAnswer"("leaseId", "tenantId");

-- AddForeignKey
ALTER TABLE "EmailNoticeAnswer" ADD CONSTRAINT "EmailNoticeAnswer_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailNoticeAnswer" ADD CONSTRAINT "EmailNoticeAnswer_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
