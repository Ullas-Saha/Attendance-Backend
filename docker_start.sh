#!/bin/sh

. /root/.bashrc

#pnpm install

#pnpm setup
#pnpm install -g drizzle-kit
#pnpm install moment
pnpm drizzle-kit generate --config=drizzle.config.ts
pnpm drizzle-kit migrate --config=drizzle.config.ts
node ./dist/src/main.js