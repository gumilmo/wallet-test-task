import { Module } from "@nestjs/common";
import { StatisticsService } from "./statistics.service.js";
import { StatisticsRepository } from "../../../infrastructure/repositories/statistics.repository.js";
import { GetMonthStatisticsHandler } from "./queries/get-statistics.handler.js";

@Module({
  providers: [
	StatisticsService,
	StatisticsRepository,
	GetMonthStatisticsHandler
  ],
  exports: [
	GetMonthStatisticsHandler
  ],
})
export class StatisticsModule {}
