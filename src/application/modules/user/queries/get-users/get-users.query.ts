import { Query } from "@nestjs/cqrs";
import { PagedUserInfoDto } from "../../../../dto/user.dto.js";

export class GetUsersQuery extends Query<PagedUserInfoDto> {
  constructor() { super(); }
}
