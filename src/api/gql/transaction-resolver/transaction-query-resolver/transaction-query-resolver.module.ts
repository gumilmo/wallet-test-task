import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { TransactionQueryResolver } from "./transaction-query.resolver.js";
import { GqlThrottlerGuard } from "../../../../common/utils/gql-throttler.guard.js";
import { TransactionsModule } from "../../../../application/modules/transactions/transactions.module.js";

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
