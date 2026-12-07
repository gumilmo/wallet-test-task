export interface IUsersRepository<T> {
  getUsers(): Promise<T[]>;

  getUserByName(name: string): Promise<T | null>;

  countUsers(): Promise<number>;
}
