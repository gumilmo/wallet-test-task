import { ObjectType, Field, Int, InputType } from '@nestjs/graphql';
import { BaseItemDto } from './base-item.dto.js';
import { PagedResultDto } from './paged-result.dto.js';
import { AccountDto } from './account.dto.js';
import { StatisticsDto } from './statistics.dto.js';
import { TransactionDto } from './transactions.dto.js';

@InputType()
export class GetUserInfoDto extends BaseItemDto<number> {
  @Field()
  declare name: string;
}

@ObjectType()
export class PagedUserInfoDto extends PagedResultDto<Pick<UserInfoDto, 'id' | 'name'>> {
  @Field(() => [UserInfoDto])
  declare items: Pick<UserInfoDto, 'id' | 'name'>[];

  @Field(() => Int)
  declare totalCount: number;
}

@ObjectType()
export class UserInfoDto extends BaseItemDto<number> {
  @Field(() => Int)
  declare id: number;
  
  @Field()
  declare name: string;

  @Field(() => [AccountDto])
  accounts: AccountDto[];

  @Field(() => [StatisticsDto])
  monthlyStats: StatisticsDto[]

  @Field(() => Boolean)
  available: boolean;

  @Field(() => [TransactionDto])
  transactions: TransactionDto[]
}
