import { Inject, Injectable, Logger } from "@nestjs/common";
import { AccountService } from "../account/account.service.js";
import { StatisticsService } from "../statistics/statistics.service.js";
import { PagedUserInfoDto, UserInfoDto } from "../../dto/user.dto.js";
import { IUserService } from "../../interfaces/user-service.interface.js";
import { UsersRepository } from "../../../infrastructure/repositories/user.repository.js";

@Injectable()
export class UserService implements IUserService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly accountService: AccountService,
    private readonly statisticsService: StatisticsService,
  ) {}

  async getUsers(): Promise<PagedUserInfoDto> {
    const items = (await this.repository.getUsers()).map((e) => ({
      id: e.id,
      name: e.name,
    }));
    const totalCount = await this.repository.countUsers();

    return { items, totalCount };
  }

  async getUserByName(name: string): Promise<UserInfoDto | null> {
    const user = await this.repository.getUserByName(name);

    if (user === null) return null;

    const accounts = await this.accountService.getAccountsByUserId(user.id);
    const statistics = await this.statisticsService.getStatisticsByUserId(
      user.id,
    );

    return {
      id: user.id,
      name: user.name,
      monthlyStats: statistics,
      accounts,
      available: true,
    };
  }
}
