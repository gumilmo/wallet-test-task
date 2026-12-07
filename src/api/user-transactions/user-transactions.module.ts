import { Module } from '@nestjs/common';
import { UserTransactionsResolver } from './user-transactions.resolver.js';
import { UserModule } from '../../application/user/user.module.js';
import { TransactionsModule } from '../../application/transactions/transactions.module.js';

@Module({
  imports: [UserModule, TransactionsModule],
  providers: [UserTransactionsResolver],
})
export class UserTransactionsModule {}
