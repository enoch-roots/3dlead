import path from "node:path";
import dotenv from "dotenv";
import { defineConfig } from "@prisma/config";

// Load .env from project root
dotenv.config({ path: path.join(__dirname, ".env") });

const databaseUrl = process.env.DIRECT_URL;

if (!databaseUrl) {
  throw new Error("DIRECT_URL environment variable is not set");
}

export default defineConfig({
  schema: path.join(__dirname, "prisma", "schema.prisma"),

  datasource: {
    url: databaseUrl,
  },
});
