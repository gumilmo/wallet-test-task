import { TransactionStatus } from "../generated/prisma/enums.js";

export type TransactionType = "INCOMING" | "OUTCOMING" | "BETWEEN_USERS";

export interface ITransactionsRepository<T> {
  getTransactionById(id: number): Promise<T | null>;

  insertTransaction(data: {
    amount: number;
    type: TransactionType;
    accountFromId?: number;
    accountToId?: number;
  }): Promise<T>;

  setStatus(transactionId: number, status: TransactionStatus): Promise<void>;
}
