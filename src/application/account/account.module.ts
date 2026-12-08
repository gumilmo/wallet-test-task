import { Module } from '@nestjs/common';
import { AccountService } from './account.service.js';
import { AccountRepository } from '../../domain/repositories/account.repository.js';
import { AccountCacheRepository } from '../../domain/repositories/account-cache.repository.js';

@Module({
  providers: [AccountService, AccountRepository, AccountCacheRepository],
  exports: [AccountService]
})
export class AccountModule {}
