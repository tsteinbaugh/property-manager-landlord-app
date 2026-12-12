-- CreateTable
CREATE TABLE "SentNotice" (
    "id" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "text" JSONB NOT NULL,
    "fields" JSONB NOT NULL DEFAULT '{}',
    "pdfKey" TEXT,
    "sentAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SentNotice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NoticeDelivery" (
    "id" TEXT NOT NULL,
    "sentNoticeId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "emailTo" TEXT,
    "emailCounts" BOOLEAN NOT NULL DEFAULT false,
    "why" TEXT,
    "deliveryId" TEXT,
    "paperMethod" TEXT,
    "paperOn" TIMESTAMP(3),
    "paperNote" TEXT,
    "paperAt" TIMESTAMP(3),
    "openedAt" TIMESTAMP(3),

    CONSTRAINT "NoticeDelivery_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SentNotice_leaseId_idx" ON "SentNotice"("leaseId");

-- CreateIndex
CREATE INDEX "NoticeDelivery_sentNoticeId_idx" ON "NoticeDelivery"("sentNoticeId");

-- CreateIndex
CREATE INDEX "NoticeDelivery_tenantId_idx" ON "NoticeDelivery"("tenantId");

-- AddForeignKey
ALTER TABLE "SentNotice" ADD CONSTRAINT "SentNotice_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NoticeDelivery" ADD CONSTRAINT "NoticeDelivery_sentNoticeId_fkey" FOREIGN KEY ("sentNoticeId") REFERENCES "SentNotice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NoticeDelivery" ADD CONSTRAINT "NoticeDelivery_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
