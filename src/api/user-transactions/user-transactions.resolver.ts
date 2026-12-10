import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import {
  GetUserInfoDto,
  PagedUserInfoDto,
  UserInfoDto,
} from "../../application/dto/user.dto.js";
import {
  CreateChargeTransactionDto,
  CreateDepositTransactionDto,
  CreateSendTransactionDto,
  TransactionInfoDto,
} from "../../application/dto/transactions.dto.js";
import { Throttle } from "@nestjs/throttler";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { GetUsersQuery } from "../../application/modules/user/queries/get-users/get-users.query.js";
import { GetUserQuery } from "../../application/modules/user/queries/get-user/get-user.query.js";
import { GetTransactionQuery } from "../../application/modules/transactions/queries/get-transaction.query.js";
import { CreateDepositTransactionCommand } from "../../application/modules/transactions/commands/create-deposit/create-deposit.command.js";
import { CreateChargeTransactionCommand } from "../../application/modules/transactions/commands/create-charge/create-charge.command.js";
import { CreateSendTransactionCommand } from "../../application/modules/transactions/commands/create-send/create-send.command.js";
import { AccountDto } from "../../application/dto/account.dto.js";

// TODO в идеале декомпозировать. Для прототипа норм
@Resolver()
export class UserTransactionsResolver {
  constructor(
	private readonly queryBus: QueryBus,
	private readonly commandBus: CommandBus
  ) {}

  // @Throttle({ short: { limit: 2, ttl: 1000 } })
  // @Query(() => PagedUserInfoDto)
  // async users(): Promise<PagedUserInfoDto> {
  //   return await this.queryBus.execute(new GetUsersQuery());
  // }

  // @Throttle({ short: { limit: 3, ttl: 1000 } })
  // @Query(() => UserInfoDto)
  // async user(
  //   @Args("filter") filter: GetUserInfoDto,
  // ): Promise<UserInfoDto | null> {
  //   return await this.queryBus.execute(new GetUserQuery(filter.name));
  // }

  // @ResolveField(() => AccountDto)
  // async accounts(@Parent() user: UserInfoDto) {
  // 	console.log(user.id);
  // 	return [];
  // }

  // @Throttle({ short: { limit: 2, ttl: 1000 } })
  // @Query(() => TransactionInfoDto)
  // async transaction(
  //   @Args("id") id: number,
  // ): Promise<TransactionInfoDto | null> {
  //   return await this.queryBus.execute(new GetTransactionQuery(id));
  // }

  // @Throttle({ short: { limit: 2, ttl: 1000 } })
  // @Mutation(() => TransactionInfoDto)
  // async deposit(
  //   @Args("createDeposit") createDeposit: CreateDepositTransactionDto,
  // ) {
  // 	return await this.commandBus.execute(new CreateDepositTransactionCommand(createDeposit));
  // }

  // @Throttle({ short: { limit: 2, ttl: 1000 } })
  // @Mutation(() => TransactionInfoDto)
  // async charge(
  //   @Args("createCharge") createCharage: CreateChargeTransactionDto,
  // ) {
  // 	return await this.commandBus.execute(new CreateChargeTransactionCommand(createCharage));
  // }

  // @Throttle({ short: { limit: 2, ttl: 1000 } })
  // @Mutation(() => TransactionInfoDto)
  // async send(@Args("createSend") createSend: CreateSendTransactionDto) {
  // 	return await this.commandBus.execute(new CreateSendTransactionCommand(createSend));
  // }
}
