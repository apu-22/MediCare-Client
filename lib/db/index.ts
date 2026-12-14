import "dotenv/config"
import mysql from "mysql2/promise"
import { drizzle } from "drizzle-orm/mysql2"

const connection = mysql.createPool({
  uri: process.env.TIDB_DATABASE_URL!,
  ssl: {
    minVersion: "TLSv1.2",
    rejectUnauthorized: true,
  },
})

export const db = drizzle(connection)
