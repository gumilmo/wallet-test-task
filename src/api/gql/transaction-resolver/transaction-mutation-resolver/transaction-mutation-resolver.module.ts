import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { GqlThrottlerGuard } from "../../../../common/utils/gql-throttler.guard.js";
import { TransactionsModule } from "../../../../application/modules/transactions/transactions.module.js";
import { TransactionMutationResolver } from "./transaction-mutation.resolver.js";

@Module({
  imports: [TransactionsModule],
  providers: [
	TransactionMutationResolver,
    {
      provide: APP_GUARD,
      useClass: GqlThrottlerGuard,
    },
  ]
})
export class TrasnsactionMutationResolverModule {}
