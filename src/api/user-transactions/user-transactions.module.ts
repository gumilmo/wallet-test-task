import { Module } from '@nestjs/common';
import { UserTransactionsResolver } from './user-transactions.resolver.js';
import { UserModule } from '../../application/user/user.module.js';

@Module({
  providers: [UserTransactionsResolver],
  imports: [UserModule]
})
export class UserTransactionsModule {}
