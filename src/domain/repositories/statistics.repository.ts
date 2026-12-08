import { Injectable, Logger } from "@nestjs/common";
import { IStatisticsRepository } from "../../contracts/interfaces/repositories/statistics-repository.interface.js";
import { MonthlyStatsModel } from "../generated/prisma/models.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";

@Injectable()
export class StatisticsRepository implements IStatisticsRepository<MonthlyStatsModel> {  
  constructor(private readonly prisma: PrismaService) {}
  
  async getStatisticsByUserId(userId: number): Promise<MonthlyStatsModel[]> {
	const result = await this.prisma.monthlyStats.findMany({ where: { userId }});

	return result;
  }

  async refreshStatistics(): Promise<void> {
	await this.prisma.$executeRaw`REFRESH MATERIALIZED VIEW monthly_stats;`;
  }
}
