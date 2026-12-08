import { AccountDto } from "../../dto/account.dto.js";
import { UserId } from "../../types.js";

export interface IAccountService {
  getAccountsByUserId(userId: number): Promise<AccountDto[]>;

  getUserIdByAccountId(accountId: number): Promise<UserId | null>;

  removeFromCacheByUserId(userId: number | null): Promise<void>;
}
