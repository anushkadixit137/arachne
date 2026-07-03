const pool = require('../db');

// 1. CREATE A NEW JOURNAL ENTRY
exports.createJournal = async (req, res) => {
    try {
        const { title, content, is_private } = req.body;
        const userId = req.user; // Extracted safely from our middleware token

        if (!content) {
            return res.status(400).json({ error: 'Journal content is required' });
        }

        const newJournal = await pool.query(
            'INSERT INTO journals (user_id, title, content, is_private) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, title, content, is_private ?? true]
        );

        res.status(201).json(newJournal.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error creating journal entry');
    }
};

// 2. GET USER'S PRIVATE JOURNALS
exports.getPrivateJournals = async (req, res) => {
    try {
        const userId = req.user;
        const privateJournals = await pool.query(
            'SELECT * FROM journals WHERE user_id = $1 AND is_private = true ORDER BY created_at DESC',
            [userId]
        );
        res.status(200).json(privateJournals.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error fetching private journals');
    }
};

// 3. GET ALL PUBLIC JOURNALS (Community Feed)
exports.getPublicJournals = async (req, res) => {
    try {
        // Fetch all public journals alongside the username of the author using a JOIN
        const publicJournals = await pool.query(
            `SELECT j.*, u.username 
             FROM journals j 
             JOIN users u ON j.user_id = u.id 
             WHERE j.is_private = false 
             ORDER BY j.created_at DESC`
        );
        res.status(200).json(publicJournals.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error fetching public journals');
    }
};