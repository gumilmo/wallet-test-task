export interface IQueueService {
  insertToQueue<T>(data: T): Promise<void>;

  processItemFromQueue<T>(itemId: T): Promise<void>;
}
