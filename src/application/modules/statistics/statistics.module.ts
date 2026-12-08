import { Module } from "@nestjs/common";
import { StatisticsService } from "./statistics.service.js";
import { StatisticsRepository } from "../../../infrastructure/repositories/statistics.repository.js";

@Module({
  providers: [StatisticsService, StatisticsRepository],
  exports: [StatisticsService],
})
export class StatisticsModule {}
