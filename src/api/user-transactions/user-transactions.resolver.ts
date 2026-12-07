import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GetUserInfoDto, PagedUserInfoDto, UserInfoDto } from '../../contracts/dto/user.dto.js';
import { UserService } from '../../application/user/user.service.js';
import { TransactionInfoDto } from '../../contracts/dto/transactions.dto.js';
import { TransactionsService } from '../../application/transactions/transactions.service.js';

@Resolver()
export class UserTransactionsResolver {
  constructor(
	private readonly userService: UserService,
	private readonly transactionService: TransactionsService
  ) {}

  @Query(() => PagedUserInfoDto)
  async users(): Promise<PagedUserInfoDto> {
	return await this.userService.getUsers();
  }
  
  @Query(() => UserInfoDto)
  async user(@Args('filter') filter: GetUserInfoDto): Promise<UserInfoDto | null> {
    return await this.userService.getUserByName(filter.name);
  }

  @Query(() => TransactionInfoDto)
  async transaction(@Args('id') id: number): Promise<TransactionInfoDto | null> {
	return await this.transactionService.getById(id);
  }

  @Mutation(() => TransactionInfoDto)
  async deposit() {}

  @Mutation(() => TransactionInfoDto)
  async charge() {}

  @Mutation(() => TransactionInfoDto)
  async send() {}
}
