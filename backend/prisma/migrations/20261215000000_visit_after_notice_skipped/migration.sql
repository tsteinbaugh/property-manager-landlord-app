-- "Don't send" on an emergency entry's notice (Taylor, 2026-12-14).
ALTER TABLE "Visit" ADD COLUMN "afterNoticeSkippedAt" TIMESTAMP(3);
