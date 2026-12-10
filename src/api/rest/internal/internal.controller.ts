import { Controller, Get } from "@nestjs/common";
import { getReplicaName } from "../../../common/helpers/replica-name.js";

@Controller("internal")
export class InternalController {
  @Get("health")
  async health() {
    return { ok: true, time: new Date(), hostName: getReplicaName };
  }
}

