-- AlterTable
ALTER TABLE "NoticeAttempt" ADD COLUMN     "photoKeys" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "tenantId" TEXT;

-- The CARES Act answer moves into the property's questions (Property.facts).
UPDATE "Property" SET "facts" = jsonb_set(COALESCE("facts", '{}'::jsonb), '{caresActCovered}', to_jsonb("caresActCovered")) WHERE "caresActCovered" IS NOT NULL AND NOT (COALESCE("facts", '{}'::jsonb) ? 'caresActCovered');

-- AlterTable
ALTER TABLE "Property" DROP COLUMN "caresActCovered";

-- AlterTable
ALTER TABLE "Tenant" ADD COLUMN     "primaryLanguage" TEXT,
ADD COLUMN     "primaryLanguageOther" TEXT;
