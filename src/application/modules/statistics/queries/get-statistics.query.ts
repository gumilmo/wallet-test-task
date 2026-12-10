import { Query } from "@nestjs/cqrs";
import { StatisticsDto } from "../../../dto/statistics.dto.js";

export class GetMonthStatisticsQuery extends Query<StatisticsDto[]> {
  constructor(
	public readonly userId: number
  ) { super(); }
}
