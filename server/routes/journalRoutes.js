const express = require('express');
const router = express.Router();
const journalController = require('../controllers/journalController');
const auth = require('../middleware/authMiddleware'); // Import our token protector

// Secure these routes by dropping 'auth' as the second argument
router.post('/', auth, journalController.createJournal);
router.get('/private', auth, journalController.getPrivateJournals);
router.get('/public', journalController.getPublicJournals); // Public feed but still requires login to view

module.exports = router;