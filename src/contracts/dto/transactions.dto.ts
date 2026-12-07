import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class TransactionDto {
  @Field()
  amount: number;

  @Field()
  createdAt: Date;
}
