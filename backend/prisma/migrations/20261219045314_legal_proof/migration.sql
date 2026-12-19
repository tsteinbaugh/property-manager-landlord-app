-- CreateTable
CREATE TABLE "LegalProof" (
    "id" TEXT NOT NULL,
    "issueId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "happenedOn" DATE,
    "happenedTime" TEXT,
    "description" TEXT,
    "people" TEXT,
    "tenantIds" JSONB NOT NULL DEFAULT '[]',
    "files" JSONB NOT NULL DEFAULT '[]',
    "sentNoticeId" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LegalProof_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LegalProof_issueId_idx" ON "LegalProof"("issueId");

-- AddForeignKey
ALTER TABLE "LegalProof" ADD CONSTRAINT "LegalProof_issueId_fkey" FOREIGN KEY ("issueId") REFERENCES "LegalIssue"("id") ON DELETE CASCADE ON UPDATE CASCADE;
