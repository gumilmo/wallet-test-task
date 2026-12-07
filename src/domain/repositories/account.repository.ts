import { Injectable, Logger } from "@nestjs/common";
import { IAccountsRepository } from "../../contracts/interfaces/repositories/accounts-repository.interface.js";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";
import { AccountModel } from "../generated/prisma/models.js";
import { TransactionStatus } from "../generated/prisma/enums.js";

@Injectable()
export class AccountRepository implements IAccountsRepository<AccountModel> {
  constructor(private readonly prisma: PrismaService) {}

  private readonly logger = new Logger(AccountRepository.name);
  
  async getAccountsByUserId(userId: number) {
    try {
	  const result = await this.prisma.account.findMany({
		where: { userId },
		include: {
		  outcoming: {
			where: { status: { not: TransactionStatus.FAILED } },
			select: { amount: true, createdAt: true, status: true, transactionType: true} },
		  incoming: {
		  	where: { status: { not: TransactionStatus.FAILED } },
			select: { amount: true, createdAt: true, status: true, transactionType: true} }
  		}
	  });

	  return result;
	} catch (e) {
	  this.logger.error(`Get accounts bu user id failed: ${e instanceof Error ? e.message : String(e)}`);

	  throw new Error('Error occured while trying to get accounts from db for user ' + userId);
	}
  }
}
