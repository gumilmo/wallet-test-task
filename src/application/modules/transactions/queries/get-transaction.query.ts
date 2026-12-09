import { Query } from "@nestjs/cqrs";
import { TransactionInfoDto } from "../../../dto/transactions.dto.js";

export class GetTransactionQuery extends Query<TransactionInfoDto | null> {
  constructor(public readonly id: number) { super(); }
}
