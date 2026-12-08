import { Injectable, Logger } from "@nestjs/common";
import { IAccountsRepository } from "../../domain/repositories/accounts-repository.interface.js";
import { AccountModel } from "../../domain/generated/prisma/models.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { TransactionStatus } from "../../domain/generated/prisma/enums.js";

@Injectable()
export class AccountRepository implements IAccountsRepository<AccountModel> {
  constructor(private readonly prisma: PrismaService) {}

  async getAccountsByUserId(userId: number) {
    const result = await this.prisma.account.findMany({
      where: { userId },
      include: {
        outcoming: {
          where: { status: { not: TransactionStatus.FAILED } },
          select: {
            amount: true,
            createdAt: true,
            status: true,
            transactionType: true,
          },
          orderBy: { createdAt: "desc" },
        },
        incoming: {
          where: { status: { not: TransactionStatus.FAILED } },
          select: {
            amount: true,
            createdAt: true,
            status: true,
            transactionType: true,
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return result;
  }

  async getAccountById(accountId: number) {
    const result = await this.prisma.account.findFirst({
      where: { id: accountId },
      include: {
        user: { select: { id: true, name: true } },
      },
    });

    return result;
  }
}
