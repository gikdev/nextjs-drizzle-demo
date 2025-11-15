import "dotenv/config"
import { defineConfig } from "drizzle-kit"

const DB_URL = process.env?.DB_URL

if (typeof DB_URL !== "string" || DB_URL.trim().length === 0)
  throw new Error("DB_URL not set!")

const url = DB_URL

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dialect: "mysql",
  dbCredentials: {
    url,
  },
})
