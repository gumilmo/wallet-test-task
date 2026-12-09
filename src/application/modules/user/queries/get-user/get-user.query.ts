import { Query } from "@nestjs/cqrs";
import { UserInfoDto } from "../../../../dto/user.dto.js";

export class GetUserQuery extends Query<UserInfoDto | null> {
  constructor(public readonly userName: string) { super(); }
}
