const { neon } = require('@neondatabase/serverless');

if (!process.env.DATABASE_URL) {
  console.error("Warning: DATABASE_URL environment variable is missing.");
}

const sql = neon(process.env.DATABASE_URL || "");

// Initialize the database schema
async function initDb() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    console.log("Database initialized: contacts table is ready.");
  } catch (error) {
    console.error("Database initialization failed:", error);
  }
}

module.exports = {
  sql,
  initDb
};
