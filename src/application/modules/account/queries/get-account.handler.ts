import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { GetAccountsQuery } from "./get-account.query.js";
import { AccountService } from "../account.service.js";

@QueryHandler(GetAccountsQuery)
export class GetAccountsHandler implements IQueryHandler<GetAccountsQuery> {
  constructor(private readonly accountService: AccountService) {}

  async execute(query: GetAccountsQuery) {
	return await this.accountService.getAccountsByUserId(query.userId);
  }
}
