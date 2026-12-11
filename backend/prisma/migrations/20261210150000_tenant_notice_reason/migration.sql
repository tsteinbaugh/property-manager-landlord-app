-- A tenant's notice: why, who is moving out, the other tenants' answers and what the landlord's answer filled in (2026-12-10).
ALTER TABLE "TenantNotice" ADD COLUMN "reason" TEXT;
ALTER TABLE "TenantNotice" ADD COLUMN "legalRight" TEXT;
ALTER TABLE "TenantNotice" ADD COLUMN "everyone" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "TenantNotice" ADD COLUMN "private" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "TenantNotice" ADD COLUMN "replies" JSONB;
ALTER TABLE "TenantNotice" ADD COLUMN "acceptedAs" TEXT;
ALTER TABLE "TenantNotice" ADD COLUMN "filled" TEXT;
ALTER TABLE "TenantNotice" ADD COLUMN "addendumId" TEXT;
