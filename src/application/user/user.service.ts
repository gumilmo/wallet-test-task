import { Injectable, Logger } from '@nestjs/common';
import { IUserService } from '../../contracts/interfaces/services/user-service.interface.js';
import { PagedUserInfoDto, UserInfoDto } from '../../contracts/dto/user.dto.js';
import { UsersRepository } from '../../domain/repositories/user.repository.js';
import { AccountService } from '../account/account.service.js';
import { StatisticsService } from '../statistics/statistics.service.js';

@Injectable()
export class UserService implements IUserService {
  constructor(
	private readonly repository: UsersRepository,
	private readonly accountService: AccountService,
	private readonly statisticsService: StatisticsService
  ) {}

  private readonly logger = new Logger(UserService.name);
  
  async getUsers(): Promise<PagedUserInfoDto> {
	const items = (await this.repository.getUsers()).map(e => ({ id: e.id, name: e.name}));
	const totalCount = await this.repository.countUsers();
	  
	return { items, totalCount }
  }

  async getUserByName(name: string): Promise<UserInfoDto | null> {
	const user = await this.repository.getUserByName(name);

	if (user === null) return null;

	const accounts = await this.accountService.getAccountsByUserId(user.id);
	const statistics = await this.statisticsService.getStatisticsByUserId(user.id);

	return {
	  id: user.id,
	  name: user.name,
	  monthlyStats: statistics,
	  accounts,
	  available: true,
	  transactions: []
	}
  }
}
