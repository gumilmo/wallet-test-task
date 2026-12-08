-- 2026-12-08 Добавил сброс автоинкремента по id, чтобы нормально работала вставка
SELECT setval(
  pg_get_serial_sequence('transactions', 'id'),
  COALESCE((SELECT MAX(id) FROM transactions), 0) + 1,
  false
);

-- CreateTable
CREATE TABLE "transactions_parents" (
    "id" SERIAL NOT NULL,
    "child_id" INTEGER NOT NULL,
    "parent_id" INTEGER NOT NULL,

    CONSTRAINT "transactions_parents_pkey" PRIMARY KEY ("id")
);

-- Transfer data
INSERT INTO transactions_parents (child_id, parent_id)
SELECT id, parent_id FROM transactions WHERE parent_id IS NOT NULL;
