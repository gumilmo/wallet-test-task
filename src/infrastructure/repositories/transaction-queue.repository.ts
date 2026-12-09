import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";
import {
  TransactionQueueStatus as TransactionQueueDbStatus,
  TransactionStatus,
} from "../../domain/generated/prisma/enums.js";
import {
  ITransactionQueueRepository,
} from "../../domain/repositories/transactions-queue-repository.interface.js";
import { TransactionsQueueModel } from "../../domain/generated/prisma/models.js";
import { getReplicaName } from "../../common/helpers/replica-name.js";

@Injectable()
export class TransactionQueueRepository implements ITransactionQueueRepository<TransactionsQueueModel> {
  //TODO так делать не правильно, как минимум потому что в рамках одной реплики
  // могут быть несколько воркеров. Вынести по нормальному в configservice или добавить через контракт репозитория
  private readonly serviceName = getReplicaName;

  constructor(private readonly prisma: PrismaService) {}

  async getById(id: number): Promise<TransactionsQueueModel | null> {
    const result = await this.prisma.transactionsQueue.findFirst({
      where: { id },
    });

    return result;
  }

  async getTransactionsToProcess(take: number): Promise<number[]> {
    const result = (
      await this.prisma.transactionsQueue.findMany({
        where: { status: TransactionQueueDbStatus.INQUEUE, processedBy: this.serviceName },
        select: { id: true },
        take: take,
      })
    ).map((tq) => tq.id);

    return result;
  }

  async insertToQueue(transactionId: number): Promise<TransactionsQueueModel | null> {
    const transaction = await this.prisma.transaction.findFirst({
      where: { id: transactionId, status: TransactionStatus.NEW },
    });

    if (transaction === null) return null;

    const result = await this.prisma.transactionsQueue.create({
      data: {
		processedBy: this.serviceName,
        transactionId: transaction.id,
        createdAt: new Date(),
        status: TransactionQueueDbStatus.INQUEUE,
      },
    });

    return result;
  }

  async setQueueItemsProcess(ids: number[]): Promise<void> {
    await this.prisma.transactionsQueue.updateMany({
      where: { transactionId: { in: ids }, processedBy: this.serviceName },
      data: {
        status: TransactionQueueDbStatus.INPROCESS,
		processedBy: this.serviceName
      },
    });
  }

  async setQueueItemFailed(id: number, errorMessage: string): Promise<void> {
    await this.prisma.transactionsQueue.update({
      where: { id, processedBy: this.serviceName },
      data: { status: TransactionQueueDbStatus.FAILED, errorMessage, processedBy: this.serviceName },
    });
  }

  async deleteQueueItem(id: number): Promise<void> {
    await this.prisma.transactionsQueue.delete({ where: { id, processedBy: this.serviceName } });
  }
}
