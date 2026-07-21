const { Pool } = require('pg');
require('dotenv').config();

// Create a connection pool using the URL from your .env file
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Test the database connection on startup
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection failed Error:', err.stack);
  } else {
    console.log('✅ PostgreSQL Database connected successfully at:', res.rows[0].now);
  }
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};