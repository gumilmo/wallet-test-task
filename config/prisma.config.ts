import 'dotenv/config';
import { defineConfig } from 'prisma/config';
import path from 'node:path';

const schemaPath = process.cwd() + '/src/infrastructure/prisma/schema.prisma';
const migrationsPath = process.cwd() + '/src/infrastructure/prisma/migrations';

console.log(migrationsPath);

export default defineConfig({
  schema: schemaPath,
  migrations: {
    path: migrationsPath
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
