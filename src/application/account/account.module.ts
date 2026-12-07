import { Module } from '@nestjs/common';
import { AccountService } from './account.service.js';
import { AccountRepository } from '../../domain/repositories/account.repository.js';

@Module({
  providers: [AccountService, AccountRepository],
  exports: [AccountService]
})
export class AccountModule {}
