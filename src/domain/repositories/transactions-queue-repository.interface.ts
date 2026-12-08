export type TransactionQueueStatus = 'INQUEUE' | 'INPROCESS' | 'FAILED';

export interface ITransactionQueueRepository<T> {
  getById(id: number): Promise<T | null>;
  
  getTransactionsToProcess(take: number): Promise<number[]>;
  
  insertToQueue(transactionId: number): Promise<T | null>;

  setQueueItemsProcess(ids: number[]): Promise<void>;

  setQueueItemFailed(id: number, errorMessage: string): Promise<void>;

  deleteQueueItem(id: number): Promise<void>;
}

