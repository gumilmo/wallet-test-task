import { Command } from "@nestjs/cqrs";
import { CreateChargeTransactionDto, TransactionInfoDto } from "../../../../dto/transactions.dto.js";

export class CreateChargeTransactionCommand extends Command<TransactionInfoDto> {
  constructor(public readonly data: CreateChargeTransactionDto) { super(); }
}
