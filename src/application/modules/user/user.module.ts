import { Module } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { AccountModule } from "../account/account.module.js";
import { StatisticsModule } from "../statistics/statistics.module.js";
import { UsersRepository } from "../../../infrastructure/repositories/user.repository.js";
import { GetUserHandler } from "./queries/get-user/get-user.handler.js";
import { GetUsersHandler } from "./queries/get-users/get-users.handler.js";

@Module({
  imports: [AccountModule, StatisticsModule],
  providers: [
	UserService,
	UsersRepository,
	GetUserHandler,
	GetUsersHandler
  ],
  exports: [
	GetUserHandler,
	GetUsersHandler
  ],
})
export class UserModule {}
