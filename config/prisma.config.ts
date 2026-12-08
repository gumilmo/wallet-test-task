import 'dotenv/config';
import { defineConfig } from 'prisma/config';
import path from 'node:path';

console.log(path.dirname('prisma/scheme.prisma'));

export default defineConfig({
  schema: '../src/infrastructure/migrations/prisma/schema.prisma',
  migrations: {
    path: '../src/infrastructure/migrations/prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
