import { Injectable } from '@nestjs/common';
import { ITransactionService } from '../../contracts/interfaces/services/transaction-service.interface.js';
import {
  TransactionInfoDto,
  CreateDepositTransactionDto,
  CreateChargeTransactionDto,
  CreateSendTransactionDto,
  TransactionStatus,
  TransactionType
} from '../../contracts/dto/transactions.dto.js';
import { TransactionId } from '../../contracts/types.js';
import { TransactionsRepository } from '../../domain/repositories/transactions.repository.js';

type TransactionEntity = Awaited<ReturnType<TransactionsRepository['getTransactionById']>>;

@Injectable()
export class TransactionsService implements ITransactionService {
  constructor(
	private readonly repositroy: TransactionsRepository
  ) {}
  
  async getById(id: number): Promise<TransactionInfoDto | null> {
    try {
	  const transaction = await this.repositroy.getTransactionById(id);

	  if (transaction === null) return null;

	  const result: TransactionInfoDto = this.mapEntityToDto(transaction);

	  return result;
	} catch (e) {
	  throw new Error('Unable to get transaction ' + id);
	}
  }

  async createDepositTransaction(data: CreateDepositTransactionDto): Promise<TransactionId> {
    try {
	  const transaction = await this.repositroy.insertTransaction({ amount: data.amount, accountToId: data.userAccountId });
	  
	  return transaction.id;
	} catch (e) {
	  
	  throw new Error('Unable to create deposit transaction');
	}
  }

  async createChargeTransaction(data: CreateChargeTransactionDto): Promise<TransactionId> {
    try {
	  const transaction = await this.repositroy.insertTransaction({ amount: data.amount, accountFromId: data.userAccountId });

	  return transaction.id;
	} catch (e) {
	  throw new Error('Unable to create deposit transaction');
	}
  }

  async createSendTransaction(data: CreateSendTransactionDto): Promise<TransactionId> {
    try {
	  const transaction = await this.repositroy.insertTransaction({
		amount: data.amount,
		accountFromId: data.fromAccountId,
		accountToId: data.toAccountId
	  });

	  return transaction.id;
	} catch (e) {
	  throw new Error('Unable to create deposit transaction');
	}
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
