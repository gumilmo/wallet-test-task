import { Module } from '@nestjs/common';
import { StatisticsService } from './statistics.service.js';
import { StatisticsRepository } from '../../domain/repositories/statistics.repository.js';

@Module({
  providers: [StatisticsService, StatisticsRepository],
  exports: [StatisticsService]
})
export class StatisticsModule {}
