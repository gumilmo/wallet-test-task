export interface IAccountCacheRepository<T> {
  saveByUserId(userId: number, data: T): Promise<void>;

  getByUserId(userId: number): Promise<T | undefined>;

  removeByUserId(userId: number): Promise<void>;
}
