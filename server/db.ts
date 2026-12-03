import mysql from 'mysql2/promise'

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required to run the inquiry service.')
}

const dsn = new URL(databaseUrl)
if (dsn.protocol !== 'mysql:' && dsn.protocol !== 'mysqls:') {
  throw new Error('DATABASE_URL must use the mysql or mysqls protocol.')
}

export const pool = mysql.createPool({
  host: dsn.hostname,
  port: Number(dsn.port || 3306),
  user: decodeURIComponent(dsn.username),
  password: decodeURIComponent(dsn.password),
  database: decodeURIComponent(dsn.pathname.replace(/^\//, '')),
  waitForConnections: true,
  connectionLimit: 8,
  maxIdle: 4,
  idleTimeout: 240_000,
  enableKeepAlive: true,
  ssl: { rejectUnauthorized: true },
})

export async function migrateDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      kind VARCHAR(20) NOT NULL,
      name VARCHAR(120) NOT NULL,
      organisation VARCHAR(180) NULL,
      email VARCHAR(254) NOT NULL,
      topic VARCHAR(120) NULL,
      message TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'new',
      created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      INDEX inquiries_created_at_idx (created_at),
      INDEX inquiries_status_created_at_idx (status, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)
}
