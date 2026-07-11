const { Pool } = require('pg');
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

class Service {
    static async create({ title, description, price, userId, categoryId }) {
        const result = await pool.query(
            'INSERT INTO services (title, description, price, user_id, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, description, price, userId, categoryId]
        );
        return result.rows[0];
    }

    static async findAll() {
        const result = await pool.query(
            'SELECT s.*, u.name as seller_name FROM services s JOIN users u ON s.user_id = u.id'
        );
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            'SELECT s.*, u.name as seller_name FROM services s JOIN users u ON s.user_id = u.id WHERE s.id = $1',
            [id]
        );
        return result.rows[0];
    }

    static async findByCategory(categoryId) {
        const result = await pool.query(
            'SELECT s.*, u.name as seller_name FROM services s JOIN users u ON s.user_id = u.id WHERE s.category_id = $1',
            [categoryId]
        );
        return result.rows;
    }
}

module.exports = Service;