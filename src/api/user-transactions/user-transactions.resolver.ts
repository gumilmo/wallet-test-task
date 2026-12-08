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
import { TransactionsService } from "../../application/modules/transactions/transactions.service.js";
import { UserService } from "../../application/modules/user/user.service.js";
import { Throttle } from "@nestjs/throttler";

@Resolver()
export class UserTransactionsResolver {
  constructor(
    private readonly userService: UserService,
    private readonly transactionService: TransactionsService,
  ) {}

  @Query(() => PagedUserInfoDto)
  async users(): Promise<PagedUserInfoDto> {
    return await this.userService.getUsers();
  }

  @Throttle({ short: { limit: 2, ttl: 1000 } })
  @Query(() => UserInfoDto)
  async user(
    @Args("filter") filter: GetUserInfoDto,
  ): Promise<UserInfoDto | null> {
    return await this.userService.getUserByName(filter.name);
  }

  @Throttle({ short: { limit: 2, ttl: 1000 } })
  @Query(() => TransactionInfoDto)
  async transaction(
    @Args("id") id: number,
  ): Promise<TransactionInfoDto | null> {
    return await this.transactionService.getById(id);
  }

  @Throttle({ short: { limit: 2, ttl: 1000 } })
  @Mutation(() => TransactionInfoDto)
  async deposit(
    @Args("createDeposit") createDeposit: CreateDepositTransactionDto,
  ) {
    const transactionId =
      await this.transactionService.createDepositTransaction(createDeposit);

    return await this.transactionService.getById(transactionId);
  }

  @Throttle({ short: { limit: 2, ttl: 1000 } })
  @Mutation(() => TransactionInfoDto)
  async charge(
    @Args("createCharge") createCharage: CreateChargeTransactionDto,
  ) {
    const transactionId =
      await this.transactionService.createChargeTransaction(createCharage);

    return await this.transactionService.getById(transactionId);
  }

  @Throttle({ short: { limit: 2, ttl: 1000 } })
  @Mutation(() => TransactionInfoDto)
  async send(@Args("createSend") createSend: CreateSendTransactionDto) {
    const transactionId =
      await this.transactionService.createSendTransaction(createSend);

    return await this.transactionService.getById(transactionId);
  }
}
