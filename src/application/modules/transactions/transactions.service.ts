import { Injectable, Logger } from "@nestjs/common";
import { AccountService } from "../account/account.service.js";
import { ITransactionService } from "../../interfaces/transaction-service.interface.js";
import {
  TransactionsRepository,
  TransactionEntity,
} from "../../../infrastructure/repositories/transactions.repository.js";
import { TransactionQueueRepository } from "../../../infrastructure/repositories/transaction-queue.repository.js";
import {
  CreateChargeTransactionDto,
  CreateDepositTransactionDto,
  CreateSendTransactionDto,
  TransactionInfoDto,
  TransactionStatus,
} from "../../dto/transactions.dto.js";
import { TransactionId } from "../../../common/types.js";
import {
  TransactionStatus as TransactionDbStatus,
  TransactionType,
} from "../../../domain/generated/prisma/enums.js";
import { OnEvent } from "@nestjs/event-emitter";

@Injectable()
export class TransactionsService implements ITransactionService {
  private readonly logger = new Logger(TransactionsService.name);

  constructor(
    private readonly accountService: AccountService,
    private readonly repositroy: TransactionsRepository,
    private readonly queueRepository: TransactionQueueRepository,
  ) {}

  async getById(id: number): Promise<TransactionInfoDto | null> {
    const transaction = await this.repositroy.getTransactionById(id);

    if (transaction === null) return null;

    const result: TransactionInfoDto = this.mapEntityToDto(transaction);

    return result;
  }

  async createDepositTransaction(data: CreateDepositTransactionDto): Promise<TransactionId> {
    const transaction = await this.repositroy.insertTransaction({
      amount: data.amount,
      accountToId: data.userAccountId,
      type: TransactionType.INCOMING,
    });

    await this.queueRepository.insertToQueue(transaction.id);

    const userId = await this.accountService.getUserIdByAccountId(data.userAccountId);
    await this.accountService.removeFromCacheByUserId(userId!);

    return transaction.id;
  }

  async createChargeTransaction(data: CreateChargeTransactionDto): Promise<TransactionId> {
    const transaction = await this.repositroy.insertTransaction({
      amount: data.amount,
      accountFromId: data.userAccountId,
      type: TransactionType.OUTCOMING,
    });

    await this.queueRepository.insertToQueue(transaction.id);

    const userId = await this.accountService.getUserIdByAccountId(
      data.userAccountId,
    );
    await this.accountService.removeFromCacheByUserId(userId!);

    return transaction.id;
  }

  async createSendTransaction(data: CreateSendTransactionDto): Promise<TransactionId> {
    const transaction = await this.repositroy.insertTransaction({
      amount: data.amount,
      accountFromId: data.fromAccountId,
      accountToId: data.toAccountId,
      type: TransactionType.BETWEEN_USERS,
    });

    await this.queueRepository.insertToQueue(transaction.id);

    const firstUserId = await this.accountService.getUserIdByAccountId(
      data.fromAccountId,
    );
    const secondUserId = await this.accountService.getUserIdByAccountId(
      data.toAccountId,
    );
    await this.accountService.removeFromCacheByUserId(firstUserId);
    await this.accountService.removeFromCacheByUserId(secondUserId);

    return transaction.id;
  }

  // TODO retry count
  @OnEvent("complete-transactions")
  async completeTransaction(payload: { transactionId: number }): Promise<void> {
    try {
      await this.repositroy.setStatus(payload.transactionId,TransactionDbStatus.COMPLETED);

	  // Всю реальную бизнес логику по работе с транзакцией пишем здесь
	  // взаимодействие с микросервисами и т.д.
	  // для эмуляции просто вывожу сообщение в логгер

      this.logger.log(
        `Transaction ${payload.transactionId} successfully complele`,
      );
    } catch (e) {
      const err = e as Error;

      this.logger.error(
        `Error occured while trying to complete transaction ${payload.transactionId}` +
          `${err.message} ${err.stack}` +
          `It will be going to queue`,
      );

      await this.queueRepository.insertToQueue(payload.transactionId);
    }
  }

  private mapEntityToDto(entity: TransactionEntity): TransactionInfoDto {
    return {
      id: entity!.id,
      amount: Number(entity!.amount.toFixed(2)),
      accountFromId: entity!.accountFromId,
      accountToId: entity!.accountToId,
      status: entity!.status as TransactionStatus,
      createdAt: entity!.createdAt,
      transactionType: entity!.transactionType as TransactionType,
      children: entity!.parentTransaction
        ?.map((p) => p.child)
        .map((c) => this.mapEntityToDto(c as TransactionEntity)),
    };
  }
}
