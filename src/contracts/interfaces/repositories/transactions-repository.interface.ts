export interface ITransactionsRepository<T> {
  getTransactionById(id: number): Promise<T | null>;

  insertTransaction(data: { amount: number, accountFromId?: number, accountToId?: number }): Promise<T>;
}
