/*
  Warnings:

  - You are about to alter the column `amount` on the `transactions` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(10,2)`.

*/
-- CreateEnum
CREATE TYPE "transaction_type" AS ENUM ('INCOMING', 'OUTCOMING', 'BETWEEN_USERS');

-- AlterTable
ALTER TABLE "transactions" ADD COLUMN     "transaction_type" "transaction_type",
ALTER COLUMN "amount" SET DATA TYPE DECIMAL(10,2);

-- AddForeignKey
ALTER TABLE "transactions_parents" ADD CONSTRAINT "transactions_parents_child_id_fkey" FOREIGN KEY ("child_id") REFERENCES "transactions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions_parents" ADD CONSTRAINT "transactions_parents_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "transactions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Fill data
UPDATE transactions
SET transaction_type = (CASE
	WHEN account_from IS NOT NULL AND account_to IS NULL THEN 'OUTCOMING'
	WHEN account_to IS NOT NULL AND account_from IS NULL THEN 'INCOMING'
	ELSE 'BETWEEN_USERS'
	END
)::transaction_type;

-- Add check to amount
ALTER TABLE transactions
ADD CONSTRAINT amount CHECK (amount > 3) NOT VALID;
