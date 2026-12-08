import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import { TransactionsRepository } from '../../domain/repositories/transactions.repository.js';
import { TransactionQueueRepository } from '../../domain/repositories/transaction-queue.repository.js';
import { AccountModule } from '../account/account.module.js';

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
