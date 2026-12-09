import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { TransactionsService } from "../../transactions.service.js";
import { CreateChargeTransactionCommand } from "./create-charge.command.js";
import { InternalServerErrorException } from "@nestjs/common";

@CommandHandler(CreateChargeTransactionCommand)
export class CreateChargeTransactionCommandHandler implements ICommandHandler<CreateChargeTransactionCommand> {
  constructor(private readonly transactionService: TransactionsService) {}

  async execute(command: CreateChargeTransactionCommand) {
	try {
	  const transactionId = await this.transactionService.createChargeTransaction(command.data);
	  const result = await this.transactionService.getById(transactionId);

	  if (result === null) throw new Error('After creating transaction cant get Id of it');
	
	  return result;
	} catch (e) {
	  throw new InternalServerErrorException('Unable to create transaction');
	}
  }
}
