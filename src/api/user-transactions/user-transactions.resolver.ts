import { Args, Query, Resolver } from '@nestjs/graphql';
import { GetUserInfoDto, PagedUserInfoDto, UserInfoDto } from '../../contracts/dto/user.dto.js';
import { UserService } from '../../application/user/user.service.js';

@Resolver()
export class UserTransactionsResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => PagedUserInfoDto)
  async users(): Promise<PagedUserInfoDto> {
	return await this.userService.getUsers();
  }
  
  @Query(() => UserInfoDto)
  async user(@Args('filter') filter: GetUserInfoDto): Promise<UserInfoDto | null> {
    return await this.userService.getUserByName(filter.name);
  }
}
