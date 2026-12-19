-- CreateTable
CREATE TABLE "BenefitsQuestion" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "leaseId" TEXT NOT NULL,
    "issueId" TEXT NOT NULL,
    "sentNoticeId" TEXT,
    "askedOn" DATE NOT NULL,
    "answerBy" DATE NOT NULL,
    "answers" JSONB NOT NULL DEFAULT '{}',
    "mediation" JSONB NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BenefitsQuestion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "BenefitsQuestion_leaseId_idx" ON "BenefitsQuestion"("leaseId");

-- AddForeignKey
ALTER TABLE "BenefitsQuestion" ADD CONSTRAINT "BenefitsQuestion_leaseId_fkey" FOREIGN KEY ("leaseId") REFERENCES "Lease"("id") ON DELETE CASCADE ON UPDATE CASCADE;
