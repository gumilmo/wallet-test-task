import { Injectable, Logger } from "@nestjs/common";
import { ITransactionsRepository } from "../../contracts/interfaces/repositories/transactions-repository.interface.js";
import { TransactionModel } from "../generated/prisma/models.js";
import { TransactionStatus } from "../generated/prisma/client.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";

@Injectable()
export class TransactionsRepository implements ITransactionsRepository<TransactionModel> {
  constructor(private readonly prisma: PrismaService) {}

  private readonly logger = new Logger(TransactionsRepository.name);
  
  async getTransactionById(id: number) {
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
	  this.logger.error(`Get transaction by id failed: ${e instanceof Error ? e.message : String(e)}`);
	  
	  throw new Error('Error occured while trying to get transaction from db');
	}
  }
  
  async insertTransaction(data: { amount: number; accountFromId?: number; accountToId?: number; }): Promise<TransactionModel> {
	try {
	  const result = await this.prisma.transaction.create({
        data: {
		  id: undefined,
		  amount: data.amount,
		  accountFromId: data.accountFromId,
		  accountToId: data.accountToId,
		  createdAt: new Date(),
		  status: TransactionStatus.INPROCESS
		}
      });

	  return result;
	} catch (e) {
	  this.logger.error(`Insert transaction failed: ${e instanceof Error ? e.message : String(e)}`);
	  
	  throw new Error('Error occuredd while trying to create transaction entity ' + JSON.stringify(e));
	}
  }
}
