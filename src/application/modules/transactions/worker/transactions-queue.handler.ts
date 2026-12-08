import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { Injectable, Logger } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { TransactionsRepository } from "../../../../infrastructure/repositories/transactions.repository.js";
import { TransactionQueueRepository } from "../../../../infrastructure/repositories/transaction-queue.repository.js";

@Processor("transactions", {
  concurrency: 50,
})
@Injectable()
export class TransactionsQueueHandler extends WorkerHost {
  private readonly logger = new Logger(TransactionsQueueHandler.name);

  constructor(
    private readonly transactionsQueueRepository: TransactionQueueRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {
    super();
  }

  async process(job: Job): Promise<void> {
    switch (job.name) {
      case "transaction-to-process":
        await this.processTransaction(job);
        break;
    }
  }

  async processTransaction(job: Job): Promise<void> {
    const queueItemId = job.data;

    try {
      // Сделал, для эмуляции асинхронности. Никакую экстра логику не добавлял.
      // Но здесь она должна быть: наприер взаимодействие с другими сервисами и т.д.
      // В общем, изолируем логику обработки транзакции от основого запроса
      // TODO добавить логику retry count или обсудить на интервью, если дойдет

      const queueItemData =
        await this.transactionsQueueRepository.getById(queueItemId);

      if (queueItemData === null) return;

      await this.eventEmitter.emitAsync("complete-transactions", {
        transactionId: queueItemData.transactionId,
      });

      await this.transactionsQueueRepository.deleteQueueItem(queueItemId);
    } catch (e) {
      const err = e as Error;
      this.logger.error(
        `Error occured while trying to process transaction queue ${queueItemId}. ${err.message} ${err.stack}`,
      );

      await this.transactionsQueueRepository.setQueueItemFailed(
        queueItemId,
        err.message,
      );
    }
  }
}
