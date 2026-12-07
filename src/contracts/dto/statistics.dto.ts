import { Field, Int, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class StatisticsDto {
  @Field()
  month: string;

  @Field()
  income: number;

  @Field()
  expense: number;

  @Field()
  count: number;
}
