const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./db'); // Loads our isolated db connection safely!

require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Setup
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'healthy' });
});

// ==========================================
// MOUNT API ROUTES
// ==========================================
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const journalRoutes = require('./routes/journalRoutes');
app.use('/api/journals', journalRoutes);

// ==========================================
// START SERVER PROCESS
// ==========================================
async function startServer() {
    try {
        // Test database connection health on startup
        await pool.query('SELECT NOW()');
        console.log('✅ PostgreSQL Database connected cleanly!');
        
        app.listen(PORT, () => {
            console.log(`🚀 Server is running flawlessly on port ${PORT}`);
        });
    } catch (err) {
        console.error('❌ Server failed to start:', err.message);
    }
}

startServer();