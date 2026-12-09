import { Module } from "@nestjs/common";
import { UserTransactionsResolver } from "./user-transactions.resolver.js";
import { UserModule } from "../../application/modules/user/user.module.js";
import { TransactionsModule } from "../../application/modules/transactions/transactions.module.js";
import { APP_GUARD } from "@nestjs/core";
import { GqlThrottlerGuard } from "../../common/utils/gql-throttler.guard.js";
import { AccountResolver } from "../../application/dto/account.dto.js";

@Module({
  imports: [
	UserModule,
	TransactionsModule
  ],
  providers: [
	AccountResolver,
    UserTransactionsResolver,
    {
      provide: APP_GUARD,
      useClass: GqlThrottlerGuard,
    },
  ],
})
export class UserTransactionsModule {}
