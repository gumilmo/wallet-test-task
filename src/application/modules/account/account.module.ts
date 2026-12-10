import { Module } from "@nestjs/common";
import { AccountService } from "./account.service.js";
import { AccountRepository } from "../../../infrastructure/repositories/account.repository.js";
import { AccountCacheRepository } from "../../../infrastructure/repositories/account-cache.repository.js";
import { GetAccountsHandler } from "./queries/get-account.handler.js";

@Module({
  providers: [
	AccountService,
	AccountRepository,
	AccountCacheRepository,
	GetAccountsHandler
  ],
  exports: [
	AccountService,
	GetAccountsHandler
  ],
})
export class AccountModule {}
