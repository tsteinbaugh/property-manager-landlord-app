-- How a tenant paid, as a fixed list (2026-12-15).
ALTER TABLE "Income" ADD COLUMN "paidBy" TEXT;
ALTER TABLE "Deposit" ADD COLUMN "paidBy" TEXT,
ADD COLUMN "method" TEXT;

-- Fill it in only where the old text is clear. "check" stays text: it doesn't
-- say whether the check was personal or a cashier's.
UPDATE "Income" SET "paidBy" = 'CASH', "method" = NULL WHERE lower(trim("method")) = 'cash';
UPDATE "Income" SET "paidBy" = 'MONEY_ORDER', "method" = NULL WHERE lower(trim("method")) = 'money order';
UPDATE "Income" SET "paidBy" = 'ELECTRONIC' WHERE lower(trim("method")) IN ('zelle', 'venmo', 'bank transfer', 'ach', 'paypal', 'cash app');
