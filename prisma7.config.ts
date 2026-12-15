import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { defineConfig } from "@prisma/prisma7/config";

for (const file of [".env.local", ".env"]) {
  const envPath = path.resolve(process.cwd(), file);
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "jiti prisma/seed.ts",
  },
  datasource: {
    url: process.env["UNPOOLED_DATABASE_URL"],
  },
});
