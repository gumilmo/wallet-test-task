export interface IAccountsRepository<T> {
  getAccountsByUserId(userId: number): Promise<T[]>
}
