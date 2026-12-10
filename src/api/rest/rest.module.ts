import { Module } from "@nestjs/common";
import { InternalController } from "./internal/internal.controller.js";

@Module({
  controllers: [InternalController],
})
export class RestModule {}
