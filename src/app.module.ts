import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { GraphQLModule } from "@nestjs/graphql";
import { PrismaModule } from "./infrastructure/prisma/prisma.module.js";
import { Module } from "@nestjs/common";
import { UserTransactionsModule } from "./api/user-transactions/user-transactions.module.js";
import { InternalModule } from './api/internal/internal.module.js';
import { APP_FILTER } from "@nestjs/core";
import { LoggingExceptionFilter } from "./common/utils/exception-filter.js";
import { RedisModule } from "./infrastructure/redis/redis.module.js";
import { ScheduleModule } from '@nestjs/schedule';
import { DateTimeResolver } from 'graphql-scalars';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
	  path: '/api/graphql',
    }),
	ScheduleModule.forRoot(),
    PrismaModule,
	RedisModule,
	UserTransactionsModule,
	InternalModule,
  ],
  providers: [
	//{ provide: APP_FILTER, useClass: LoggingExceptionFilter }
  ],
})
export class AppModule {}
