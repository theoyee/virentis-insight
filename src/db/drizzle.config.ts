import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.SUPABASE_DATABASE_URL || process.env.DATABASE_URL;

const sqlHost = process.env.SQL_HOST;
const sqlDbName = process.env.SQL_DB_NAME;
const user = process.env.SQL_ADMIN_USER;
const password = process.env.SQL_ADMIN_PASSWORD;

let dbCredentials: any = {};

if (connectionString) {
  dbCredentials = {
    url: connectionString,
    ssl: connectionString.includes('supabase') ? { rejectUnauthorized: false } : false,
  };
} else {
  if (!sqlHost || !sqlDbName || !user || !password) {
    // If no Supabase connection and Cloud SQL vars are missing, we log a warning but don't crash building
    console.warn("No database connection configuration found. Please set SUPABASE_DATABASE_URL or SQL_HOST.");
  }
  dbCredentials = {
    host: sqlHost || 'localhost',
    user: user || 'postgres',
    password: password || '',
    database: sqlDbName || 'postgres',
    ssl: false,
  };
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  schemaFilter: ["public"],
  dbCredentials,
  verbose: true,
});
