import { config } from "dotenv";
import { drizzle } from 'drizzle-orm/neon-http';
import { authRelations } from "./auth-schema";

config({ path: ".env" }); // or .env.local

export const db = drizzle(process.env.DATABASE_URL!, {
  relations: authRelations,
});
