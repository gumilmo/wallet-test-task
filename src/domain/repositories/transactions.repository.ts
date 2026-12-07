import { Injectable } from "@nestjs/common";
import { ITransactionsRepository } from "../../contracts/interfaces/repositories/transactions-repository.interface.js";
import { TransactionModel } from "../generated/prisma/models.js";
import { PrismaClient, TransactionStatus } from "../generated/prisma/client.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";

@Injectable()
export class TransactionsRepository implements ITransactionsRepository<TransactionModel> {
  constructor(private readonly prisma: PrismaService) {}
  
  async getTransactionById(id: number) {
	console.log(id)
	try {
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
	} catch (e) {
	  throw new Error('Error occured while trying to get transaction from db');
	}
  }
  
  async insertTransation(data: { amount: number; accountFromId?: number; accountToId?: number; }): Promise<TransactionModel> {
	try {
	  const result = await this.prisma.transaction.create({
        data: {
		  amount: data.amount,
		  accountFromId: data.accountFromId,
		  accountToId: data.accountToId,
		  createdAt: new Date(),
		  status: TransactionStatus.INPROCESS
		}
      });

	  return result;
	} catch (e) {

	  throw new Error('Error occuredd while trying to create transaction entity ' + JSON.stringify(e));
	}
  }
}
