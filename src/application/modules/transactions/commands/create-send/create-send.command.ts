import { Command } from "@nestjs/cqrs";
import { CreateSendTransactionDto, TransactionInfoDto } from "../../../../dto/transactions.dto.js";

export class CreateSendTransactionCommand extends Command<TransactionInfoDto> {
  constructor(public readonly data: CreateSendTransactionDto) { super(); }
}
