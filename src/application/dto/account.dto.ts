import { Field, Int, ObjectType } from "@nestjs/graphql";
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

  @Field()
  balance: number;

  @Field(() => [TransactionDto])
  transactions: TransactionDto[];
}
