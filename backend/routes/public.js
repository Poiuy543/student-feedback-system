const express = require('express');
const pool = require('../config/db');

const router = express.Router();

// Get all courses
router.get('/courses', async (req, res) => {
  try {
    const result = await pool.query('SELECT course_id, course_name FROM courses');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all departments
router.get('/departments', async (req, res) => {
  try {
    const result = await pool.query('SELECT department_id, department_name FROM departments');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;