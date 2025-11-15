import "dotenv/config"
import { drizzle } from "drizzle-orm/mysql2"
import * as schema from "./schema"

const DB_URL = process.env?.DB_URL

if (typeof DB_URL !== "string" || DB_URL.trim().length === 0)
  throw new Error("DB_URL not set!")

export const db = drizzle(DB_URL)
