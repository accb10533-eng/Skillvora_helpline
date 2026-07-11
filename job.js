const { Pool } = require('pg');
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

class Job {
    static async create({ title, description, budget, userId, jobType }) {
        const result = await pool.query(
            'INSERT INTO jobs (title, description, budget, user_id, job_type) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, description, budget, userId, jobType]
        );
        return result.rows[0];
    }

    static async findAll() {
        const result = await pool.query(
            'SELECT j.*, u.name as client_name FROM jobs j JOIN users u ON j.user_id = u.id'
        );
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            'SELECT j.*, u.name as client_name FROM jobs j JOIN users u ON j.user_id = u.id WHERE j.id = $1',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Job;