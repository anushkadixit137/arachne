// server/db.js
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'arachne_db',
  password: '371171', // Your numeric password
  port: 5432,
});

module.exports = pool;