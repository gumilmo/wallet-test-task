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
