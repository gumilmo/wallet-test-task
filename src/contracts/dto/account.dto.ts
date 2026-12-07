import { Field, Int, ObjectType } from "@nestjs/graphql";

export type Currency = 'USD' | 'EUR' | 'GBR';

@ObjectType()
export class AccountDto {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  userId: number;

  @Field()
  currency: Currency
}
