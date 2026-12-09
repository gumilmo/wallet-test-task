import { Controller, Get } from "@nestjs/common";

@Controller("internal")
export class InternalController {
  @Get("health")
  async health() {
    return { ok: true, time: new Date(), hostName: process.env.REPLICA_NAME };
  }
}

