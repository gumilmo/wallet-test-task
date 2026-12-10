import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { GetMonthStatisticsQuery } from "./get-statistics.query.js";
import { StatisticsService } from "../statistics.service.js";

@QueryHandler(GetMonthStatisticsQuery)
export class GetMonthStatisticsHandler implements IQueryHandler<GetMonthStatisticsQuery> {
  constructor(private readonly statisticsService: StatisticsService) {}

  async execute(query: GetMonthStatisticsQuery) {
	return await this.statisticsService.getStatisticsByUserId(query.userId);
  }
}
