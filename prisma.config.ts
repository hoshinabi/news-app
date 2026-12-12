import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // マイグレーションはプーラを経由しない直接接続で流す
    url: env("DATABASE_URL_UNPOOLED"),
  },
});
