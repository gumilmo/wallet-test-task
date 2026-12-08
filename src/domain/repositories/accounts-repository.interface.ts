export interface IAccountsRepository<T> {
  getAccountsByUserId(userId: number): Promise<T[]>;

  getAccountById(accountId: number): Promise<T | null>;
}
