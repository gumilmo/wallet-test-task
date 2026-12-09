import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { GetTransactionQuery } from "./get-transaction.query.js";
import { TransactionsService } from "../transactions.service.js";

@QueryHandler(GetTransactionQuery)
export class GetTransactionHandler implements IQueryHandler<GetTransactionQuery> {
  constructor(private readonly transactionService: TransactionsService) {}

  async execute(query: GetTransactionQuery) {
	return await this.transactionService.getById(query.id);
  }
}
