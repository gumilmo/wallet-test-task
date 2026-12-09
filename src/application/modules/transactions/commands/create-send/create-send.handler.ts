import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { TransactionsService } from "../../transactions.service.js";
import { CreateSendTransactionCommand } from "./create-send.command.js";
import { InternalServerErrorException } from "@nestjs/common";

@CommandHandler(CreateSendTransactionCommand)
export class CreateSendTransactionCommandHandler implements ICommandHandler<CreateSendTransactionCommand> {
  constructor(private readonly transactionService: TransactionsService) {}

  async execute(command: CreateSendTransactionCommand) {
	try {
	  const transactionId = await this.transactionService.createSendTransaction(command.data);
	  const result = await this.transactionService.getById(transactionId);

	  if (result === null) throw new Error('After creating transaction cant get Id of it');
	
	  return result;
	} catch (e) {
	  throw new InternalServerErrorException('Unable to create transaction');
	}
  }
}
