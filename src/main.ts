import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { WinstonModule, utilities as winstonUtils } from "nest-winston";
import winston from "winston";
import { getReplicaName } from "./common/helpers/replica-name.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger({
      level: "info",
      transports: [
        new winston.transports.Console({
          format:
            process.env.NODE_ENV !== "prod"
              ? winstonUtils.format.nestLike("Wallet-"+getReplicaName, {
                  colors: true,
                  processId: true,
                  appName: true,
                })
              : winston.format.combine(
                  winston.format.errors({ stack: true }),
                  winston.format.json(),
                ),
        }),
      ],
    }),
  });

  await app.listen(process.env.PORT ?? 3917, '0.0.0.0');
}

await bootstrap();
