import { Field, Int, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class StatisticsDto {
  @Field()
  month: string;

  @Field(() => Int)
  income: number;

  @Field(() => Int)
  expense: number;

  @Field(() => Int)
  count: number;
}
