import postgres, { Sql } from "postgres";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

// Cache global para evitar múltiplas conexões no dev (hot reload)
const globalForSql = globalThis as unknown as { sql?: Sql };

export const sql =
  globalForSql.sql ??
  postgres(connectionString, {
    // Se der erro de SSL no Supabase, descomenta:
    // ssl: "require",

    // Ajuda em ambientes serverless:
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
  });

if (process.env.NODE_ENV !== "production") globalForSql.sql = sql;
