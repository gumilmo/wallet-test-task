import { Injectable, Logger } from "@nestjs/common";
import { IStatisticsRepository } from "../../contracts/interfaces/repositories/statistics-repository.interface.js";
import { MonthlyStatsModel } from "../generated/prisma/models.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";

@Injectable()
export class StatisticsRepository implements IStatisticsRepository<MonthlyStatsModel> {
  constructor(private readonly prisma: PrismaService) {}

  private readonly logger = new Logger(StatisticsRepository.name);
  
  async getStatisticsByUserId(userId: number): Promise<MonthlyStatsModel[]> {
    try {
	  const result = await this.prisma.monthlyStats.findMany({ where: { userId }});

	  return result;
	} catch (e) {
	  this.logger.error(`Get statistics by user id failed: ${e instanceof Error ? e.message : String(e)}`);

	  throw new Error('Unable to get monthly statistics from db for user ' + userId);
	}
  }
}
