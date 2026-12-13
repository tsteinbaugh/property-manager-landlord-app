-- CreateTable
CREATE TABLE "Visit" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "details" TEXT,
    "date" DATE NOT NULL,
    "startTime" TEXT,
    "endTime" TEXT,
    "who" TEXT,
    "tenantShouldBeHome" BOOLEAN NOT NULL DEFAULT false,
    "homeReason" TEXT,
    "maintenanceRequestId" TEXT,
    "inspectionId" TEXT,
    "emergency" BOOLEAN NOT NULL DEFAULT false,
    "emergencyWhat" TEXT,
    "permissionAskedAt" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'SCHEDULED',
    "outcomeWho" TEXT,
    "outcomeNote" TEXT,
    "refusedByTenantId" TEXT,
    "outcomeAt" TIMESTAMP(3),
    "cancelledAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Visit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VisitResponse" (
    "id" TEXT NOT NULL,
    "visitId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "note" TEXT,
    "fromPaper" BOOLEAN NOT NULL DEFAULT false,
    "documentKey" TEXT,
    "answeredAt" TIMESTAMP(3),
    "at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VisitResponse_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Visit_leaseId_idx" ON "Visit"("leaseId");

-- CreateIndex
CREATE INDEX "Visit_userId_idx" ON "Visit"("userId");

-- CreateIndex
CREATE INDEX "Visit_maintenanceRequestId_idx" ON "Visit"("maintenanceRequestId");

-- CreateIndex
CREATE INDEX "VisitResponse_visitId_idx" ON "VisitResponse"("visitId");

-- CreateIndex
CREATE INDEX "VisitResponse_tenantId_idx" ON "VisitResponse"("tenantId");

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_maintenanceRequestId_fkey" FOREIGN KEY ("maintenanceRequestId") REFERENCES "MaintenanceRequest"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_inspectionId_fkey" FOREIGN KEY ("inspectionId") REFERENCES "Inspection"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VisitResponse" ADD CONSTRAINT "VisitResponse_visitId_fkey" FOREIGN KEY ("visitId") REFERENCES "Visit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VisitResponse" ADD CONSTRAINT "VisitResponse_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
