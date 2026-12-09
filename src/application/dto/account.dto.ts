import { Field, Float, Int, ObjectType, Parent, ResolveField, Resolver } from "@nestjs/graphql";
import { TransactionDto } from "./transactions.dto.js";

export type Currency = "USD" | "EUR" | "GBR";

@ObjectType()
export class AccountDto {
  @Field()
  id: number;

  @Field()
  userId: number;

  @Field()
  currency: Currency;

  @Field(() => Float)
  balance: number;

  @Field(() => [TransactionDto])
  transactions: TransactionDto[];
}

@Resolver(() => AccountDto)
export class AccountResolver {

  @ResolveField(() => Float)
  balance(@Parent() account: AccountDto): number {
    const num = Number(account.balance ?? 0);
    return Math.round((num + Number.EPSILON) * 100) / 100;
  }
}
