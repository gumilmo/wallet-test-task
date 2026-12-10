import { Module } from "@nestjs/common";
import { TrasnsactionQueryResolverModule } from "./transaction-query-resolver/transaction-query-resolver.module.js";
import { AccountModule } from "../../../application/modules/account/account.module.js";

@Module({
  imports: [
	TrasnsactionQueryResolverModule
  ],
  providers: [],
})
export class TransactionResolverModule {}
