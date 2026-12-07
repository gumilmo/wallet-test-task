import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import { TransactionsRepository } from '../../domain/repositories/transactions.repository.js';

@Module({
  providers: [TransactionsService, TransactionsRepository],
  exports: [TransactionsService]
})
export class TransactionsModule {}
