import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { CreateChargeTransactionDto, CreateDepositTransactionDto, CreateSendTransactionDto, TransactionInfoDto } from "../../../../application/dto/transactions.dto.js";
import { Throttle } from "@nestjs/throttler";
import { CreateDepositTransactionCommand } from "../../../../application/modules/transactions/commands/create-deposit/create-deposit.command.js";
import { CreateChargeTransactionCommand } from "../../../../application/modules/transactions/commands/create-charge/create-charge.command.js";
import { CreateSendTransactionCommand } from "../../../../application/modules/transactions/commands/create-send/create-send.command.js";

@Resolver(() => TransactionInfoDto)
export class TransactionMutationResolver {
  constructor(private readonly commandBus: CommandBus) {}

  @Throttle({ short: { limit: 5, ttl: 1000 } })
  @Mutation(() => TransactionInfoDto)
  async deposit(@Args("createDeposit") createDeposit: CreateDepositTransactionDto) {
	return await this.commandBus.execute(new CreateDepositTransactionCommand(createDeposit));
  }

  @Throttle({ short: { limit: 5, ttl: 1000 } })
  @Mutation(() => TransactionInfoDto)
  async charge(@Args("createCharge") createCharage: CreateChargeTransactionDto) {
	return await this.commandBus.execute(new CreateChargeTransactionCommand(createCharage));
  }

  @Throttle({ short: { limit: 5, ttl: 1000 } })
  @Mutation(() => TransactionInfoDto)
  async send(@Args("createSend") createSend: CreateSendTransactionDto) {
	return await this.commandBus.execute(new CreateSendTransactionCommand(createSend));
  }
}
