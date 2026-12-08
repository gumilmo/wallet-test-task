import { Module } from "@nestjs/common";
import { CacheModule } from "@nestjs/cache-manager";
import { createKeyv } from "@keyv/redis";
import { Keyv } from "keyv";
import { KeyvCacheableMemory } from "cacheable";

export const REDIS_KEYS = {
  USEER_ACCOUNTS_INFO_KEY: (userId: number) => `accounts:info:${userId}`,
};

@Module({
  imports: [
    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: async () => {
        const redisStore = createKeyv(process.env.REDIS_URL);
        redisStore.on("error", (err) => console.error("Redis error:", err));

        return {
          stores: [
            new Keyv({
              store: new KeyvCacheableMemory({ ttl: 60000, lruSize: 5000 }),
            }),
            redisStore,
          ],
        };
      },
    }),
  ],
})
export class RedisModule {}
