import { Module } from "@nestjs/common";
import { TransactionsService } from "./transactions.service.js";
import { AccountModule } from "../account/account.module.js";
import { TransactionsRepository } from "../../../infrastructure/repositories/transactions.repository.js";
import { TransactionQueueRepository } from "../../../infrastructure/repositories/transaction-queue.repository.js";
import { BullModule } from "@nestjs/bullmq";
import { TransactionsQueueModule } from "./worker/transactions-queue.module.js";

@Module({
  imports: [
    TransactionsQueueModule,
    AccountModule,
    BullModule.registerQueue({
      name: "transactions_queue",
    }),
  ],
  providers: [
    TransactionsService,
    TransactionsRepository,
    TransactionQueueRepository,
  ],
  exports: [TransactionsService],
})
export class TransactionsModule {}
