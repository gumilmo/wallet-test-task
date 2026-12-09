import { Module } from "@nestjs/common";
import { TransactionsService } from "./transactions.service.js";
import { AccountModule } from "../account/account.module.js";
import { TransactionsRepository } from "../../../infrastructure/repositories/transactions.repository.js";
import { TransactionQueueRepository } from "../../../infrastructure/repositories/transaction-queue.repository.js";
import { BullModule } from "@nestjs/bullmq";
import { TransactionsQueueModule } from "./worker/transactions-queue.module.js";
import { GetTransactionHandler } from "./queries/get-transaction.handler.js";
import { CreateDepositTransactionCommandHandler } from "./commands/create-deposit/create-deposit.handler.js";
import { CreateChargeTransactionCommandHandler } from "./commands/create-charge/create-charge.handler.js";
import { CreateSendTransactionCommandHandler } from "./commands/create-send/create-send.handler.js";

@Module({
  imports: [
    TransactionsQueueModule,
    AccountModule,
    BullModule.registerQueue({
      name: "transactions_queue",
    }),
  ],
  providers: [
	GetTransactionHandler,
	CreateDepositTransactionCommandHandler,
	CreateChargeTransactionCommandHandler,
	CreateSendTransactionCommandHandler,
    TransactionsService,
    TransactionsRepository,
    TransactionQueueRepository,
  ],
  exports: [
	GetTransactionHandler,
	CreateDepositTransactionCommandHandler,
	CreateChargeTransactionCommandHandler,
	CreateSendTransactionCommandHandler
  ],
})
export class TransactionsModule {}
