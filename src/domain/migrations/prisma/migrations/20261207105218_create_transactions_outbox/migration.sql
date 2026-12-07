-- CreateEnum
CREATE TYPE "TransactionQueueStatus" AS ENUM ('INQUEUE', 'INPROCESS', 'FAILED');

-- AlterEnum
ALTER TYPE "transaction_status" ADD VALUE 'INPROCESS';

-- AlterTable
ALTER TABLE "transactions" ALTER COLUMN "status" SET DEFAULT 'INPROCESS';

-- CreateTable
CREATE TABLE "transactions_queue" (
    "id" SERIAL NOT NULL,
    "transaction_id" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL,
    "status" "TransactionQueueStatus" NOT NULL DEFAULT 'INQUEUE',
    "error_message" TEXT,

    CONSTRAINT "transactions_queue_pkey" PRIMARY KEY ("id")
);
