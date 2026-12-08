import { Injectable, Inject, Logger } from "@nestjs/common";
import { CACHE_MANAGER } from "@nestjs/cache-manager";
import { type Cache } from "cache-manager";
import { REDIS_KEYS } from "../../infrastructure/redis/redis.module.js";
import { AccountDto } from "../../application/dto/account.dto.js";
import { IAccountCacheRepository } from "../../domain/repositories/account-cache.repository.js";

@Injectable()
export class AccountCacheRepository implements IAccountCacheRepository<
  AccountDto[]
> {
  private readonly logger = new Logger(AccountCacheRepository.name);

  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  async saveByUserId(userId: number, data: AccountDto[]): Promise<void> {
    const key = REDIS_KEYS.USEER_ACCOUNTS_INFO_KEY(userId);

    try {
      await this.cacheManager.set(key, data);
    } catch (e) {
      this.logger.error(
        `Unable to save data to cache for user ${userId}: ` +
          (e as Error).message,
      );
    }
  }

  async getByUserId(userId: number): Promise<AccountDto[] | undefined> {
    const key = REDIS_KEYS.USEER_ACCOUNTS_INFO_KEY(userId);

    try {
      const result = await this.cacheManager.get<AccountDto[]>(key);

      return result;
    } catch (e) {
      this.logger.error(
        `Unable to get data from cache for user ${userId}: ` +
          (e as Error).message,
      );

      return undefined;
    }
  }

  async removeByUserId(userId: number): Promise<void> {
    const key = REDIS_KEYS.USEER_ACCOUNTS_INFO_KEY(userId);

    try {
      await this.cacheManager.del(key);
    } catch (e) {
      this.logger.error(
        `Unable to remove data from cache for user ${userId}: ` +
          (e as Error).message,
      );
    }
  }
}
