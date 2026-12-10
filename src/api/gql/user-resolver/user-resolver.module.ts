import { Module } from "@nestjs/common";
import { UserModule } from "../../../application/modules/user/user.module.js";
import { APP_GUARD } from "@nestjs/core";
import { GqlThrottlerGuard } from "../../../common/utils/gql-throttler.guard.js";
import { UserResolver } from "./user.resolver.js";
import { AccountModule } from "../../../application/modules/account/account.module.js";
import { StatisticsModule } from "../../../application/modules/statistics/statistics.module.js";

@Module({
  imports: [
	UserModule,
	AccountModule,
	StatisticsModule
  ],
  providers: [
	UserResolver,
    {
      provide: APP_GUARD,
      useClass: GqlThrottlerGuard,
    },
  ]
})
export class UserResolverModule {}
