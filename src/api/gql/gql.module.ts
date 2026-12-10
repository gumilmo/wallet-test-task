import { Module } from "@nestjs/common";
import { UserResolverModule } from "./user-resolver/user-resolver.module.js";
import { TransactionResolverModule } from "./transaction-resolver/transaction-resolver.module.js";

@Module({
  imports: [
	UserResolverModule,
	TransactionResolverModule
  ],
  providers: [],
})
export class GqlModule {}
