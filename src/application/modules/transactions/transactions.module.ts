import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import { AccountModule } from '../account/account.module.js';
import { TransactionsRepository } from '../../../infrastructure/repositories/transactions.repository.js';
import { TransactionQueueRepository } from '../../../infrastructure/repositories/transaction-queue.repository.js';

@Module({
  imports: [AccountModule],
  providers: [
	TransactionsService,
	TransactionsRepository,
	TransactionQueueRepository,
  ],
  exports: [TransactionsService]
})
export class TransactionsModule {}
