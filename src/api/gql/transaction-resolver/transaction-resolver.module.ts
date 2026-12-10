import { Module } from "@nestjs/common";
import { TrasnsactionMutationResolverModule } from "./transaction-mutation-resolver/transaction-mutation-resolver.module.js";
import { TrasnsactionQueryResolverModule } from "./transaction-query-resolver/transaction-query-resolver.module.js";

@Module({
  imports: [
	TrasnsactionMutationResolverModule,
	TrasnsactionQueryResolverModule,
  ],
  providers: [],
})
export class TransactionResolverModule {}
