import { InjectQueue } from "@nestjs/bullmq";
import { Injectable, Logger } from "@nestjs/common";
import { Queue, Job } from "bullmq";
import { Cron, CronExpression } from "@nestjs/schedule";
import { TransactionQueueRepository } from "../../../../infrastructure/repositories/transaction-queue.repository.js";

@Injectable()
export class TransactionQueueWorker {
  private readonly logger = new Logger(TransactionQueueWorker.name);

  constructor(
    @InjectQueue("transactions") private readonly queue: Queue,
    private readonly transactionsQueueRepository: TransactionQueueRepository,
  ) {}

  @Cron(CronExpression.EVERY_5_SECONDS)
  async produceToQueue() {
    try {
      this.logger.log("Start getting transactions to process");

      const transactionIds =
        await this.transactionsQueueRepository.getTransactionsToProcess(50);

      if (transactionIds.length <= 0) {
        this.logger.log("No transactions to process");
        return;
      }

      const jobs = transactionIds.map(
        (id) =>
          ({
            name: "transaction-to-process",
            data: id,
            opts: {
              jobId: `transaction-${id}`,
              attempts: 3,
              backoff: { type: "exponential", delay: 1000 },
              removeOnComplete: true,
            },
          }) as Job,
      );

      await this.queue.addBulk(jobs);
      await this.transactionsQueueRepository.setQueueItemsProcess(
        transactionIds,
      );

      this.logger.log(
        `Queue items ${transactionIds} sucessfully going to queue`,
      );
    } catch (e) {
      const err = e as Error;
      this.logger.error(
        `Error occured while producre transaction to queue: ${err.message}, ${err.stack}`,
      );
    }
  }
}
