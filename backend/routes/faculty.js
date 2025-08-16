const express = require('express');
const pool = require('../config/db');
const authenticate = require('../middleware/auth');

const router = express.Router();

// Protect routes and ensure faculty role
router.use(authenticate);
router.use((req, res, next) => {
  if (req.user.role !== 'faculty') return res.status(403).json({ msg: 'Access denied' });
  next();
});

// View My Feedbacks
router.get('/feedbacks', async (req, res) => {
  const faculty_id = req.user.id;
  try {
    const result = await pool.query(
      'SELECT f.*, s.student_name, sub.subject_name FROM feedbacks f JOIN students s ON f.student_id = s.student_id JOIN subjects sub ON f.subject_id = sub.subject_id WHERE f.faculty_id = $1',
      [faculty_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;