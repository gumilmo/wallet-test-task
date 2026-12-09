import { Injectable, Inject } from "@nestjs/common";
import { IAccountService } from "../../interfaces/account-service.interface.js";
import { AccountRepository } from "../../../infrastructure/repositories/account.repository.js";
import { AccountCacheRepository } from "../../../infrastructure/repositories/account-cache.repository.js";
import { AccountDto, Currency } from "../../dto/account.dto.js";
import { UserId } from "../../../common/types.js";

@Injectable()
export class AccountService implements IAccountService {
  constructor(
    private readonly repository: AccountRepository,
    private readonly cacheRepository: AccountCacheRepository,
  ) {}

  async getAccountsByUserId(userId: number): Promise<AccountDto[]> {
    const cachedResult = await this.cacheRepository.getByUserId(userId);

    if (cachedResult)
      return cachedResult.map((d) => ({
        ...d,
        transactions: d.transactions.map((t) => ({
          ...t,
          createdAt: new Date(t.createdAt),
        })),
      }));

    // TODO тяжелая трансформация. Сделать через запрос, возможно, на собесе если дойдет
    const result = (await this.repository.getAccountsByUserId(userId))
      .map((a) => ({
        id: a.id,
        userId: a.userId,
        currency: a.currency,
        incomingTransaction: a.incoming,
        outcomingTransaction: a.outcoming,
        outcominAmount: a.outcoming.map((x) => Number(x.amount.toFixed(2))),
        incomingAmount: a.incoming.map((x) => Number(x.amount.toFixed(2))),
      }))
      .map((x) => ({
        id: x.id,
        userId: x.userId,
        currency: x.currency as Currency,
        balance:
          x.incomingAmount.reduce((a, c) => a + c, 0) -
          x.outcominAmount.reduce((a, c) => a + c, 0),
        transactions: [
          ...x.incomingTransaction.map((t) => ({
            amount: Number(t.amount.toFixed(2)),
            createdAt: new Date(t.createdAt),
          })),
          ...x.outcomingTransaction.map((t) => ({
            amount: t.amount.toNumber(),
            createdAt: new Date(t.createdAt),
          })),
        ],
      }));

    await this.cacheRepository.saveByUserId(userId, result);

    return result;
  }

  async getUserIdByAccountId(accountId: number): Promise<UserId | null> {
    const account = await this.repository.getAccountById(accountId);

    if (!account || !account.userId) return null;

    return account.userId;
  }

  async removeFromCacheByUserId(userId: number | null): Promise<void> {
    if (userId === null) return;

    await this.cacheRepository.removeByUserId(userId);
  }
}
