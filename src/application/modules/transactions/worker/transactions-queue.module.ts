import { Module } from "@nestjs/common";
import { BullModule } from "@nestjs/bullmq";
import { TransactionQueueRepository } from "../../../../infrastructure/repositories/transaction-queue.repository.js";
import { TransactionQueueWorker } from "./transactions-queue.worker.js";
import { TransactionsRepository } from "../../../../infrastructure/repositories/transactions.repository.js";
import { TransactionsQueueHandler } from "./transactions-queue.handler.js";

@Module({
  imports: [
    BullModule.registerQueue({
      name: "transactions",
    }),
  ],
  providers: [
    TransactionQueueRepository,
    TransactionQueueWorker,
    TransactionsQueueHandler,
  ],
})
export class TransactionsQueueModule {}
