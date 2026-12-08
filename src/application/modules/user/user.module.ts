import { Module } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { AccountModule } from "../account/account.module.js";
import { StatisticsModule } from "../statistics/statistics.module.js";
import { UsersRepository } from "../../../infrastructure/repositories/user.repository.js";

@Module({
  imports: [AccountModule, StatisticsModule],
  providers: [UserService, UsersRepository],
  exports: [UserService],
})
export class UserModule {}
