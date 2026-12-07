import { Injectable } from '@nestjs/common';
import { ITransactionService } from '../../contracts/interfaces/services/transaction-service.interface.js';
import { TransactionInfoDto, CreateDepositTransactionDto, CreateChargeTransactionDto, CreateSendTransactionDto, TransactionStatus, TransactionType } from '../../contracts/dto/transactions.dto.js';
import { TransactionId } from '../../contracts/types.js';
import { TransactionsRepository } from '../../domain/repositories/transactions.repository.js';

type TransactionEntity = Awaited<ReturnType<TransactionsRepository['getTransactionById']>>;

@Injectable()
export class TransactionsService implements ITransactionService {
  constructor(private readonly repositroy: TransactionsRepository) {}
  
  async getById(id: number): Promise<TransactionInfoDto | null> {
    try {
	  const transaction = await this.repositroy.getTransactionById(id);

	  if (transaction === null) return null;

	  const result: TransactionInfoDto = this.mapEntityToDto(transaction);

	  return result;
	} catch (e) {
	  console.error(e);
	  throw new Error('Unable to get transaction ' + id);
	}
  }

  createDepositTransaction(data: CreateDepositTransactionDto): Promise<TransactionId> {
    throw new Error('Method not implemented.');
  }

  createChargeTransaction(data: CreateChargeTransactionDto): Promise<TransactionId> {
    throw new Error('Method not implemented.');
  }

  createSendTransaction(data: CreateSendTransactionDto): Promise<TransactionId> {
    throw new Error('Method not implemented.');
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
