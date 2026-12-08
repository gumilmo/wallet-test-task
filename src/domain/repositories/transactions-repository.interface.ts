export type TransactionType = 'INCOMING' | 'OUTCOMING' | 'BETWEEN_USERS';

export interface ITransactionsRepository<T> {
  getTransactionById(id: number): Promise<T | null>;

  insertTransaction(data: {
	amount: number,
	type: TransactionType
	accountFromId?: number,
	accountToId?: number
  }): Promise<T>;
}
