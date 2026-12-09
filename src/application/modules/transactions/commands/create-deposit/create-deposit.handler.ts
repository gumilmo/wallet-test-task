import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { TransactionsService } from "../../transactions.service.js";
import { CreateDepositTransactionCommand } from "./create-deposit.command.js";
import { InternalServerErrorException } from "@nestjs/common";

@CommandHandler(CreateDepositTransactionCommand)
export class CreateDepositTransactionCommandHandler implements ICommandHandler<CreateDepositTransactionCommand> {
  constructor(private readonly transactionService: TransactionsService) {}

  async execute(command: CreateDepositTransactionCommand) {
	try {
	  const transactionId = await this.transactionService.createDepositTransaction(command.data);
	  const result = await this.transactionService.getById(transactionId);

	  if (result === null) throw new Error('After creating transaction cant get Id of it');
	
	  return result;
	} catch (e) {
	  throw new InternalServerErrorException('Unable to create transaction');
	}
  }
}
