import { Injectable, Logger } from "@nestjs/common";
import { ITransactionsRepository } from "../../contracts/interfaces/repositories/transactions-repository.interface.js";
import { TransactionModel } from "../generated/prisma/models.js";
import { TransactionStatus, TransactionType } from "../generated/prisma/client.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";

@Injectable()
export class TransactionsRepository implements ITransactionsRepository<TransactionModel> {
  constructor(private readonly prisma: PrismaService) {}
  
  async getTransactionById(id: number) {
	const result = await this.prisma.transaction.findFirst({
	  where: { id },
	  include: {
		parentTransaction: {
		  where: { parentId: id },
		  select: { child: true }
		}
	  }
	});

	return result;
  }

  
  async insertTransaction(data: {
	amount: number;
	type: TransactionType
	accountFromId?: number;
	accountToId?: number;
  }): Promise<TransactionModel> {
	const result = await this.prisma.transaction.create({
	  data: {
		amount: data.amount,
		accountFromId: data.accountFromId,
		accountToId: data.accountToId,
		createdAt: new Date(),
		status: TransactionStatus.NEW,
		transactionType: data.type
	  }
	});

	return result;
  }
}
