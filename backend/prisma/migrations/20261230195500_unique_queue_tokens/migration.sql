BEGIN;
-- Keep the first issued number. Give later duplicates a distinct, stable number
-- without changing ticket IDs or losing queue history.
LOCK TABLE "Ticket" IN SHARE ROW EXCLUSIVE MODE;
WITH ranked AS (
  SELECT "id", row_number() OVER (
    PARTITION BY "queueId", "ticketNumber" ORDER BY "createdAt", "id"
  ) AS occurrence
  FROM "Ticket"
)
UPDATE "Ticket" AS ticket
SET "ticketNumber" = 'T-' || ticket."id"
FROM ranked
WHERE ticket."id" = ranked."id" AND ranked.occurrence > 1;

CREATE UNIQUE INDEX "Ticket_queueId_ticketNumber_key"
ON "Ticket" ("queueId", "ticketNumber");
COMMIT;
