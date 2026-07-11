const express = require('express');
const router = express.Router();
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

// Get all services
router.get('/services', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM services');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all jobs
router.get('/jobs', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM jobs');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all users
router.get('/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, name, email, role FROM users');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new user
router.post('/users', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const result = await pool.query(
            'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, email, password, role || 'freelancer']
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new service
router.post('/services', async (req, res) => {
    try {
        const { title, description, price, user_id, category_id } = req.body;
        const result = await pool.query(
            'INSERT INTO services (title, description, price, user_id, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, description, price, user_id, category_id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new job
router.post('/jobs', async (req, res) => {
    try {
        const { title, description, budget, user_id, job_type } = req.body;
        const result = await pool.query(
            'INSERT INTO jobs (title, description, budget, user_id, job_type) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, description, budget, user_id, job_type || 'fixed']
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;