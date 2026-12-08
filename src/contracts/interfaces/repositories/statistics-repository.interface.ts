export interface IStatisticsRepository<T> {
  getStatisticsByUserId(userId: number): Promise<T[]>;

  refreshStatistics(): Promise<void>;
}
