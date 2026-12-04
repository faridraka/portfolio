import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../database/schema";

let database: ReturnType<typeof createDatabase> | undefined;

function createDatabase() {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw createError({
      statusCode: 503,
      statusMessage: "DATABASE_URL is not configured",
    });
  }

  return drizzle({ client: neon(url), schema });
}

export function useDatabase() {
  return (database ??= createDatabase());
}
