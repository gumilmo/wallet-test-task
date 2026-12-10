import { QueryBus, CommandBus } from "@nestjs/cqrs";
import { Args, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { GetUserInfoDto, PagedUserInfoDto, UserInfoDto } from "../../../application/dto/user.dto.js";
import { GetUsersQuery } from "../../../application/modules/user/queries/get-users/get-users.query.js";
import { Throttle } from "@nestjs/throttler";
import { AccountDto } from "../../../application/dto/account.dto.js";
import { GetUserQuery } from "../../../application/modules/user/queries/get-user/get-user.query.js";
import { GetAccountsQuery } from "../../../application/modules/account/queries/get-account.query.js";
import { StatisticsDto } from "../../../application/dto/statistics.dto.js";
import { GetMonthStatisticsQuery } from "../../../application/modules/statistics/queries/get-statistics.query.js";

@Resolver(() => UserInfoDto)
export class UserResolver {
  constructor(private readonly queryBus: QueryBus) {}

  @Throttle({ short: { limit: 5, ttl: 1000 } })
  @Query(() => PagedUserInfoDto)
  async users(): Promise<PagedUserInfoDto> {
    return await this.queryBus.execute(new GetUsersQuery());
  }

  @Throttle({ short: { limit: 5, ttl: 1000 } })
  @Query(() => UserInfoDto)
  async user(@Args("filter") filter: GetUserInfoDto): Promise<UserInfoDto | null> {
	return await this.queryBus.execute(new GetUserQuery(filter.name));
  }
  
  @ResolveField(() => AccountDto)
  async accounts(@Parent() user: UserInfoDto): Promise<AccountDto[]> {
	return await this.queryBus.execute(new GetAccountsQuery(user.id));
  }

  @ResolveField(() => StatisticsDto)
  async monthlyStats(@Parent() user: UserInfoDto): Promise<StatisticsDto[]> {
	return await this.queryBus.execute(new GetMonthStatisticsQuery(user.id));
  }
}
