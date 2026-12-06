-- DropForeignKey
ALTER TABLE "transactions" DROP CONSTRAINT IF EXISTS "transactions_parent_id_fkey";

-- AlterTable
ALTER TABLE "transactions" DROP COLUMN IF EXISTS "parent_id";

-- AlterTable
ALTER TABLE "transactions" DROP COLUMN IF EXISTS "parent_id";
