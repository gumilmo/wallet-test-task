import { Injectable, Logger } from "@nestjs/common";
import { ITransactionQueueRepository, TransactionQueueStatus } from "../../contracts/interfaces/repositories/transactions-queue-repository.interface.js";
import { TransactionsQueueModel } from "../generated/prisma/models.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";
import {
  TransactionQueueStatus as TransactionQueueDbStatus,
  TransactionStatus
} from "../generated/prisma/enums.js";

@Injectable()
export class TransactionQueueRepository implements ITransactionQueueRepository<TransactionsQueueModel> {
  constructor(private readonly prisma: PrismaService) {}

  private readonly logger = new Logger(TransactionQueueRepository.name);
  
  async insertToQueue(transactionId: number): Promise<TransactionsQueueModel | null> {
	try {
	  const transaction = await this.prisma.transaction.findFirst({
		where: { id: transactionId, status: TransactionStatus.INPROCESS }
	  });

	  if (transaction === null) return null;

	  const result = await this.prisma.transactionsQueue.create({
		data: {
		  transactionId: transaction.id,
		  createdAt: new Date(),
		  status: TransactionQueueDbStatus.INQUEUE
		}
	  });
	  
	  return result;
	} catch (e) {
	  this.logger.error(`Insert to queue failed: ${e instanceof Error ? e.message : String(e)}`);
	  
	  throw new Error('Unable to instert transaction to queue in db ' + transactionId);
	}
  }

  async updateQueueStatus(data: {
	id: number;
	status: TransactionQueueStatus;
	errorMessage?: string;
  }): Promise<void> {
	try {

	} catch (e) {

	}
  }
  
  async processFromQueue(queueItemId: number): Promise<void> {
  	throw new Error("Method not implemented.");
  }
}
