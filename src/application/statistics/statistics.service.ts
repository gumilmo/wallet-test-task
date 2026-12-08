import { Injectable, Inject, Logger } from "@nestjs/common";
import { IStatisticsService } from "../../contracts/interfaces/services/statistics-service.interface.js";
import { StatisticsDto } from "../../contracts/dto/statistics.dto.js";
import { StatisticsRepository } from "../../domain/repositories/statistics.repository.js";
import { Cron } from '@nestjs/schedule';

@Injectable()
export class StatisticsService implements IStatisticsService {
  private readonly logger = new Logger(StatisticsService.name);
  
  constructor(
	private readonly repository: StatisticsRepository
  ) {}
  
  async getStatisticsByUserId(userId: number): Promise<StatisticsDto[]> {	
	const result = (await this.repository.getStatisticsByUserId(userId)).map(s => ({
	  count: s.total,
	  income: s.income.toNumber(),
	  expense: s.expense.toNumber(),
	  month: s.monthBegin
	}));
	
	return result;
  }

  @Cron("10 * * * * *")
  async refreshStatistics(): Promise<void> {
	try {
	  await this.repository.refreshStatistics();

	  this.logger.log('User statistics successfully refreshed');
	} catch (e) {
	  this.logger.error(`Unable to refresh user statistics: ${
		e instanceof Error ? e.message + '\n' + e.stack : String(e)
	  }`);
	}
  }
}
