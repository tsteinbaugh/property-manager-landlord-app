-- "Your version" of a provided clause (2026-11-29).
ALTER TABLE "Clause" ADD COLUMN "replacesTemplateId" TEXT,
ADD COLUMN "inUse" BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE "LeaseClause" ADD COLUMN "standsInFor" TEXT;

CREATE UNIQUE INDEX "Clause_userId_replacesTemplateId_key" ON "Clause"("userId", "replacesTemplateId");
