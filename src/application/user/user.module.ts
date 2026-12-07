import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UsersRepository } from '../../domain/repositories/user.repository.js';
import { AccountModule } from '../account/account.module.js';
import { StatisticsRepository } from '../../domain/repositories/statistics.repository.js';
import { StatisticsModule } from '../statistics/statistics.module.js';

@Module({
  imports: [AccountModule, StatisticsModule],
  providers: [UserService, UsersRepository],
  exports: [UserService]
})
export class UserModule {}
