import { Injectable } from "@nestjs/common";
import { IAccountsRepository } from "../../contracts/interfaces/repositories/accounts-repository.interface.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";
import { AccountModel } from "../generated/prisma/models.js";

@Injectable()
export class AccountRepository implements IAccountsRepository<AccountModel> {
  constructor(private readonly prisma: PrismaService) {}

  async getAccountsByUserId(userId: number): Promise<AccountModel[]> {
    try {
	  const result = await this.prisma.account.findMany({ where: { userId }});

	  return result;
	} catch (e) {

	  throw new Error('Error occured while trying to get accounts from db for user ' + userId);
	}
  }
}
