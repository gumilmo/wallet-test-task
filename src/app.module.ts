import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { GraphQLModule } from "@nestjs/graphql";
import { PrismaModule } from "./infrastructure/prisma/prisma.module.js";
import { Module } from "@nestjs/common";
import { UserTransactionsModule } from "./api/user-transactions/user-transactions.module.js";
import { InternalModule } from "./api/internal/internal.module.js";
import { RedisModule } from "./infrastructure/redis/redis.module.js";
import { ScheduleModule } from "@nestjs/schedule";
import { ThrottlerModule } from "@nestjs/throttler";
import { BullModule } from "@nestjs/bullmq";
import { EventEmitterModule } from "@nestjs/event-emitter";
import { CqrsModule } from '@nestjs/cqrs';


@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      path: "/api/graphql",
      context: ({ req, res }) => ({ req, res }),
    }),
    ThrottlerModule.forRoot([
      {
        name: "short",
        ttl: 1000,
        limit: 5,
      },
      {
        name: "medium",
        ttl: 10000,
        limit: 20,
      },
      {
        name: "long",
        ttl: 60000,
        limit: 100,
      },
    ]),
    BullModule.forRoot({
      connection: {
        url: process.env.REDIS_URL,
      },
    }),
    EventEmitterModule.forRoot(),
    ScheduleModule.forRoot(),
	CqrsModule.forRoot(),
	
    PrismaModule,
    RedisModule,
    UserTransactionsModule,
    InternalModule,
  ],
  providers: [],
})
export class AppModule {}
