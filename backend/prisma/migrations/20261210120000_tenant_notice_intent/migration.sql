-- A tenant's notice is intent the landlord accepts or declines (Taylor, 2026-12-10); "revoked", not "withdrawn".
CREATE TYPE "TenantNoticeResponse" AS ENUM ('ACCEPTED', 'DECLINED');
ALTER TABLE "TenantNotice" RENAME COLUMN "withdrawnAt" TO "revokedAt";
ALTER TABLE "TenantNotice" ADD COLUMN "response" "TenantNoticeResponse",
ADD COLUMN "respondedAt" TIMESTAMP(3),
ADD COLUMN "agreedMoveOutOn" TEXT,
ADD COLUMN "landlordMessage" TEXT;
