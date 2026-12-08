-- AlterTable
ALTER TABLE "Clause" ADD COLUMN     "format" JSONB;

-- AlterTable
ALTER TABLE "LeaseClause" ADD COLUMN     "frozenFormat" JSONB;
