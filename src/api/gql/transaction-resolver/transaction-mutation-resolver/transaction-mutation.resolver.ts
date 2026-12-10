import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { QueryBus } from "@nestjs/cqrs";
import { TransactionInfoDto } from "../../../../application/dto/transactions.dto.js";
import { Throttle } from "@nestjs/throttler";
import { GetTransactionQuery } from "../../../../application/modules/transactions/queries/get-transaction.query.js";

@Resolver()
export class TransactionCommandResolver {
  constructor(private readonly queryBus: QueryBus) {}

  @Throttle({ short: { limit: 3, ttl: 1000 } })
  @Mutation(() => TransactionInfoDto)
  async transaction(@Args("id") id: number): Promise<TransactionInfoDto | null> {
    return await this.queryBus.execute(new GetTransactionQuery(id));
  }
}
