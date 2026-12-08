import { StatisticsDto } from "../dto/statistics.dto.js";

export interface IStatisticsService {
  getStatisticsByUserId(
    userId: number,
    month: string,
  ): Promise<StatisticsDto[]>;
}
