import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import { TransactionsRepository } from '../../domain/repositories/transactions.repository.js';
import { TransactionQueueRepository } from '../../domain/repositories/transaction-queue.repository.js';

@Module({
  providers: [TransactionsService, TransactionsRepository, TransactionQueueRepository],
  exports: [TransactionsService]
})
export class TransactionsModule {}
