ALTER TABLE "Lease" ADD COLUMN "removedClauseKeys" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Lease" ADD COLUMN "clauseChangeNotes" JSONB NOT NULL DEFAULT '[]';
ALTER TABLE "LeaseClause" ADD COLUMN "changeNote" TEXT;
