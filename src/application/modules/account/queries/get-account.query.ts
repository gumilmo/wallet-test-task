import { Query } from "@nestjs/cqrs";
import { AccountDto } from "../../../dto/account.dto.js";

export class GetAccountsQuery extends Query<AccountDto[]> {
  constructor(
	public readonly userId: number
  ) { super(); }
}
