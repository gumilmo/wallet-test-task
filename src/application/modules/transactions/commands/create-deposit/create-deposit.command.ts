import { Command } from "@nestjs/cqrs";
import { CreateDepositTransactionDto, TransactionInfoDto } from "../../../../dto/transactions.dto.js";

export class CreateDepositTransactionCommand extends Command<TransactionInfoDto> {
  constructor(public readonly data: CreateDepositTransactionDto) { super(); }
}
