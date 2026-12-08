import { Injectable, Inject } from '@nestjs/common';
import { ITransactionService } from '../../contracts/interfaces/services/transaction-service.interface.js';
import {
  TransactionInfoDto,
  CreateDepositTransactionDto,
  CreateChargeTransactionDto,
  CreateSendTransactionDto,
  TransactionStatus
} from '../../contracts/dto/transactions.dto.js';
import { TransactionId } from '../../contracts/types.js';
import { TransactionsRepository } from '../../domain/repositories/transactions.repository.js';
import { TransactionType } from '../../domain/generated/prisma/enums.js';
import { TransactionQueueRepository } from '../../domain/repositories/transaction-queue.repository.js';
import { AccountService } from '../account/account.service.js';

type TransactionEntity = Awaited<ReturnType<TransactionsRepository['getTransactionById']>>;

@Injectable()
export class TransactionsService implements ITransactionService {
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
	  type: TransactionType.INCOMING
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
	  type: TransactionType.OUTCOMING
	});

	await this.queueRepository.insertToQueue(transaction.id);

	const userId = await this.accountService.getUserIdByAccountId(data.userAccountId);
	await this.accountService.removeFromCacheByUserId(userId!);

	return transaction.id;
  }

  async createSendTransaction(data: CreateSendTransactionDto): Promise<TransactionId> {
	const transaction = await this.repositroy.insertTransaction({
	  amount: data.amount,
	  accountFromId: data.fromAccountId,
	  accountToId: data.toAccountId,
	  type: TransactionType.BETWEEN_USERS
	});

	await this.queueRepository.insertToQueue(transaction.id);
	
	const firstUserId = await this.accountService.getUserIdByAccountId(data.fromAccountId);
	const secondUserId = await this.accountService.getUserIdByAccountId(data.toAccountId);
	await this.accountService.removeFromCacheByUserId(firstUserId);
	await this.accountService.removeFromCacheByUserId(secondUserId);

	return transaction.id;
  }

  private mapEntityToDto(entity: TransactionEntity): TransactionInfoDto {
	return {
      id: entity!.id,
      amount: entity!.amount.toNumber(),
      accountFromId: entity!.accountFromId,
      accountToId: entity!.accountToId,
      status: entity!.status as TransactionStatus,
      createdAt: entity!.createdAt,
      transactionType: entity!.transactionType as TransactionType,
	  children: entity!.parentTransaction?.map(p => p.child).map(c => this.mapEntityToDto(c as TransactionEntity))
	}
  }
}
