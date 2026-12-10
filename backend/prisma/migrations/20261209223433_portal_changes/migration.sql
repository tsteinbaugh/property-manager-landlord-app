-- CreateTable
CREATE TABLE "PortalChange" (
    "id" TEXT NOT NULL,
    "accessId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "changes" JSONB NOT NULL DEFAULT '{}',
    "status" TEXT NOT NULL,
    "decidedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PortalChange_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PortalChange_tenantId_createdAt_idx" ON "PortalChange"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "PortalChange_accessId_idx" ON "PortalChange"("accessId");

-- AddForeignKey
ALTER TABLE "PortalChange" ADD CONSTRAINT "PortalChange_accessId_fkey" FOREIGN KEY ("accessId") REFERENCES "PortalAccess"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PortalChange" ADD CONSTRAINT "PortalChange_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
