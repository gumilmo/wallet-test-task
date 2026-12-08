import { Module } from '@nestjs/common';
import { UserTransactionsResolver } from './user-transactions.resolver.js';
import { UserModule } from '../../application/modules/user/user.module.js';
import { TransactionsModule } from '../../application/modules/transactions/transactions.module.js';

@Module({
  imports: [UserModule, TransactionsModule],
  providers: [UserTransactionsResolver],
})
export class UserTransactionsModule {}
