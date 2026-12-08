import { Module } from "@nestjs/common";
import { UserTransactionsResolver } from "./user-transactions.resolver.js";
import { UserModule } from "../../application/modules/user/user.module.js";
import { TransactionsModule } from "../../application/modules/transactions/transactions.module.js";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard } from "@nestjs/throttler";
import { GqlThrottlerGuard } from "../../common/utils/gql-throttler.guard.js";

@Module({
  imports: [UserModule, TransactionsModule],
  providers: [
    UserTransactionsResolver,
    {
      provide: APP_GUARD,
      useClass: GqlThrottlerGuard,
    },
  ],
})
export class UserTransactionsModule {}
