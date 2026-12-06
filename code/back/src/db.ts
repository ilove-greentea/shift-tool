import pg from "pg";

const { Pool } = pg;

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "shift_tool",
  password: "tyst1102",
  port: 5432,
});
