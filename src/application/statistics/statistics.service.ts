import { Injectable } from "@nestjs/common";
import { IStatisticsService } from "../../contracts/interfaces/services/statistics-service.interface.js";
import { StatisticsDto } from "../../contracts/dto/statistics.dto.js";
import { StatisticsRepository } from "../../domain/repositories/statistics.repository.js";

@Injectable()
export class StatisticsService implements IStatisticsService {
  constructor(private readonly repository: StatisticsRepository) {}
  
  async getStatisticsByUserId(userId: number): Promise<StatisticsDto[]> {
    try {
	  return (await this.repository.getStatisticsByUserId(userId)).map(s => ({
		count: s.total,
		income: s.income.toNumber(),
		expense: s.expense.toNumber(),
		month: s.monthBegin
	  }));

	} catch (e) {

	  throw new Error('Unable to get statistics by month for user ' + userId);
	}
  }
}
