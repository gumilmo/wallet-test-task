export type TransactionQueueStatus = 'INQUEUE' | 'INPROCESS' | 'FAILED';

export interface ITransactionQueueRepository<T> {
  insertToQueue(transactionId: number): Promise<T | null>;
  
  updateQueueStatus(data: {
	id: number,
	status: TransactionQueueStatus,
	errorMessage?: string
  }): Promise<void>;

  processFromQueue(queueItemId: number): Promise<void>;

}

