-- AlterTable
ALTER TABLE "Property" ADD COLUMN     "caresActCovered" TEXT;

-- CreateTable
CREATE TABLE "LegalIssue" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "term" TEXT,
    "termKey" TEXT,
    "description" TEXT,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "closedHow" TEXT,
    "closedNote" TEXT,
    "closedAt" TIMESTAMP(3),
    "repeatOfId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LegalIssue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LegalNotice" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "form" TEXT NOT NULL,
    "formVersion" TEXT NOT NULL,
    "answers" JSONB NOT NULL DEFAULT '{}',
    "plannedOn" DATE NOT NULL,
    "moveOutOn" DATE NOT NULL,
    "printedAt" TIMESTAMP(3),
    "lockedAt" TIMESTAMP(3),
    "servedOn" DATE,
    "serviceMethod" TEXT,
    "mailedOn" DATE,
    "cancelledAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LegalNotice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LegalNoticeIssue" (
    "id" TEXT NOT NULL,
    "noticeId" TEXT NOT NULL,
    "issueId" TEXT NOT NULL,
    "ground" TEXT NOT NULL,

    CONSTRAINT "LegalNoticeIssue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NoticeAttempt" (
    "id" TEXT NOT NULL,
    "noticeId" TEXT NOT NULL,
    "at" TIMESTAMP(3) NOT NULL,
    "outcome" TEXT NOT NULL,
    "person" TEXT,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NoticeAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LegalIssue_userId_idx" ON "LegalIssue"("userId");

-- CreateIndex
CREATE INDEX "LegalIssue_leaseId_idx" ON "LegalIssue"("leaseId");

-- CreateIndex
CREATE INDEX "LegalNotice_userId_idx" ON "LegalNotice"("userId");

-- CreateIndex
CREATE INDEX "LegalNotice_leaseId_idx" ON "LegalNotice"("leaseId");

-- CreateIndex
CREATE INDEX "LegalNoticeIssue_issueId_idx" ON "LegalNoticeIssue"("issueId");

-- CreateIndex
CREATE UNIQUE INDEX "LegalNoticeIssue_noticeId_issueId_key" ON "LegalNoticeIssue"("noticeId", "issueId");

-- CreateIndex
CREATE INDEX "NoticeAttempt_noticeId_idx" ON "NoticeAttempt"("noticeId");

-- AddForeignKey
ALTER TABLE "LegalIssue" ADD CONSTRAINT "LegalIssue_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalIssue" ADD CONSTRAINT "LegalIssue_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalNotice" ADD CONSTRAINT "LegalNotice_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalNoticeIssue" ADD CONSTRAINT "LegalNoticeIssue_noticeId_fkey" FOREIGN KEY ("noticeId") REFERENCES "LegalNotice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalNoticeIssue" ADD CONSTRAINT "LegalNoticeIssue_issueId_fkey" FOREIGN KEY ("issueId") REFERENCES "LegalIssue"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NoticeAttempt" ADD CONSTRAINT "NoticeAttempt_noticeId_fkey" FOREIGN KEY ("noticeId") REFERENCES "LegalNotice"("id") ON DELETE CASCADE ON UPDATE CASCADE;
