import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const url = new URL(connectionString);
if (!url.password) {
  throw new Error("Database password is missing in connection string");
}

const pool = new Pool({
  host: url.hostname || "localhost",
  port: url.port ? parseInt(url.port) : 5432,
  user: url.username,
  password: decodeURIComponent(url.password),
  database: url.pathname.slice(1),
});

const prisma = new PrismaClient({
  adapter: new PrismaPg(pool),
});

export default prisma;
