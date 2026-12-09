import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { WinstonModule, utilities as winstonUtils } from "nest-winston";
import winston from "winston";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger({
      level: "info",
      transports: [
        new winston.transports.Console({
          format:
            process.env.NODE_ENV !== "prod"
              ? winstonUtils.format.nestLike("Wallet", {
                  colors: true,
                  processId: true,
                  appName: true,
                })
              : winston.format.combine(
                  winston.format.timestamp(),
                  winston.format.ms(),
                  winston.format.errors({ stack: true }),
                  winston.format.json(),
                ),
        }),
      ],
    }),
  });

  await app.listen(process.env.PORT ?? 3917);
}

await bootstrap();
