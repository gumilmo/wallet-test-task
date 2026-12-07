import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { GraphQLModule } from "@nestjs/graphql";
import { PrismaModule } from "./infrastructure/prisma/prisma.module.js";
import { Module } from "@nestjs/common";
import { UserTransactionsModule } from "./api/user-transactions/user-transactions.module.js";
import { InternalModule } from './api/internal/internal.module.js';
import { UserModule } from './application/user/user.module.js';
import { AccountService } from './application/account/account.service.js';
import { AccountModule } from './application/account/account.module.js';
import { TransactionsService } from './application/transactions/transactions.service.js';
import { TransactionsModule } from './application/transactions/transactions.module.js';
import { APP_FILTER } from "@nestjs/core";
import { LoggingExceptionFilter } from "./common/utils/exception-filter.js";

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
	  path: '/api/graphql'
    }),
    PrismaModule,
	UserTransactionsModule,
	InternalModule
  ],
  providers: [
	{ provide: APP_FILTER, useClass: LoggingExceptionFilter }
  ],
})
export class AppModule {}
