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
  balance: string;

  @Field(() => [TransactionDto])
  transactions: TransactionDto[];
}
