// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db'); // We'll create this file next

const app = express();
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Middleware to parse JSON bodies

const PORT = process.env.PORT || 3001;

// --- API ROUTES ---

// Get all subjects
app.get('/api/subjects', async (req, res) => {
    try {
        const [subjects] = await db.query(`
            SELECT s.*,
            (SELECT JSON_ARRAYAGG(JSON_OBJECT('id', a.id, 'name', a.name, 'weight', a.weight, 'score', a.score)) 
             FROM assessments a WHERE a.subject_id = s.id) AS assessments
            FROM subjects s
        `);
        res.json(subjects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add other routes for creating, updating, deleting subjects, assessments, etc.

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
