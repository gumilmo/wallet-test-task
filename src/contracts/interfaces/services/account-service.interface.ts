import { AccountDto } from "../../dto/account.dto.js";

export interface IAccountService {
  getAccountsByUserId(userId: number): Promise<AccountDto[]>;
}
