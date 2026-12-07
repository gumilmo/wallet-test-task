import { PagedUserInfoDto, UserInfoDto } from "../../dto/user.dto.js";

export interface IUserService {
  getUsers(): Promise<PagedUserInfoDto>

  getUserByName(name: string): Promise<UserInfoDto | null>;
}
