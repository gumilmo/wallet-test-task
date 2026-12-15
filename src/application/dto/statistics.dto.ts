import { Field, Int, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class StatisticsDto {
  @Field()
  month: string;

  @Field()
  income: string;

  @Field()
  expense: string;

  @Field()
  count: number;
}
