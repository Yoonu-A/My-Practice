import express from 'express';
import pool from '../config/db.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, async (req, res) => {
  try {
    const { search = '', course_id = '', page = 1, limit = 5 } = req.query;
    const offset = (page - 1) * limit;

    let queryParams = [`%${search}%`];
    let whereClause = `WHERE (s.name ILIKE $1 OR s.email ILIKE $1)`;

    if (course_id) {
      queryParams.push(course_id);
      whereClause += ` AND s.course_id = $${queryParams.length}`;
    }

    const countQuery = `SELECT COUNT(*) FROM students s ${whereClause}`;
    const countResult = await pool.query(countQuery, queryParams);
    const totalRecords = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalRecords / limit);

    queryParams.push(limit, offset);
    const dataQuery = `
      SELECT s.id, s.name, s.email, s.course_id, c.course_name 
      FROM students s 
      LEFT JOIN courses c ON s.course_id = c.id 
      ${whereClause}
      ORDER BY s.id DESC 
      LIMIT $${queryParams.length - 1} OFFSET $${queryParams.length}
    `;
    const result = await pool.query(dataQuery, queryParams);

    res.json({
      students: result.rows,
      totalPages,
      currentPage: parseInt(page),
      totalRecords
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, email, course_id } = req.body;
    const result = await pool.query(
      'INSERT INTO students (name, email, course_id) VALUES ($1, $2, $3) RETURNING *',
      [name, email, course_id || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: 'Duplicate email or invalid input' });
  }
});

router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, course_id } = req.body;
    const result = await pool.query(
      'UPDATE students SET name = $1, email = $2, course_id = $3 WHERE id = $4 RETURNING *',
      [name, email, course_id || null, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM students WHERE id = $1', [id]);
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
