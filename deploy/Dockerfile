FROM node:alpine AS install

WORKDIR /wallet

COPY package.json package-lock.json nest-cli.json tsconfig.json config/tsconfig.build.json ./
COPY config/prisma.config.ts ./config/

RUN npm install

FROM node:alpine AS builder

WORKDIR /wallet

COPY --from=install /wallet/node_modules ./node_modules
COPY --from=install /wallet/tsconfig.json /wallet/config/ .
COPY --from=install /wallet/config/prisma.config.ts ./config/
COPY --from=install /wallet/package.json .
COPY src ./src/

RUN npm run prisma:generate
RUN npm run build

FROM node:alpine AS runner

WORKDIR /wallet

RUN apk add --no-cache make

COPY --from=builder /wallet/node_modules ./node_modules
COPY --from=builder /wallet/dist ./dist/

CMD ["node", "dist/src/main.js"]
