/**
 * PostgreSQL connection (optional).
 * If DATABASE_URL is not set the API still runs and serves static data.
 */
const { Pool } = require('pg');

let pool = null;

if (process.env.DATABASE_URL) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  pool.on('error', (err) => console.error('[db] unexpected error', err.message));
  console.log('[db] PostgreSQL pool created');
} else {
  console.log('[db] DATABASE_URL not set - running without database');
}

module.exports = {
  isEnabled: () => pool !== null,
  query: (text, params) => {
    if (!pool) throw new Error('Database is not configured');
    return pool.query(text, params);
  },
};
