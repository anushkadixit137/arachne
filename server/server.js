const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// 1. HARDCODED FALLBACK SETUP (Export pool so controllers can see it)
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'arachne_db',
  password: '371171', // Keep your numeric password here
  port: 5432,
});

module.exports = { pool }; // <-- ADD THIS EXPORT LINE HERE!

// 2. MOUNT AUTH ROUTES
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes); // <-- ADD THIS LINE HERE!

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'healthy' });
});

async function startServer() {
    try {
        const res = await pool.query('SELECT NOW()');
        console.log('✅ PostgreSQL Database connected cleanly!');
        app.listen(PORT, () => {
            console.log(`🚀 Server is running flawlessly on port ${PORT}`);
        });
    } catch (err) {
        console.error('❌ Server failed to start:', err.message);
    }
}

startServer();
