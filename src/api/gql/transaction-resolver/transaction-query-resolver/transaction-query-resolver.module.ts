import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { GqlThrottlerGuard } from "../../../../common/utils/gql-throttler.guard.js";
import { TransactionsModule } from "../../../../application/modules/transactions/transactions.module.js";
import { TransactionQueryResolver } from "./transaction-query.resolver.js";

@Module({
  imports: [TransactionsModule],
  providers: [
	TransactionQueryResolver,
    {
      provide: APP_GUARD,
      useClass: GqlThrottlerGuard,
    },
  ]
})
export class TrasnsactionQueryResolverModule {}
