const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const router = express.Router();

// Register Student
router.post('/register/student', async (req, res) => {
  const { student_name, student_email, student_password, student_phone, student_address, department, course, year } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(student_password, 10);
    const result = await pool.query(
      'INSERT INTO students (student_name, student_email, student_password, student_phone, student_address, department, course, year) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [student_name, student_email, hashedPassword, student_phone, student_address, department, course, year]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Register Faculty
router.post('/register/faculty', async (req, res) => {
  const { faculty_name, faculty_email, faculty_password, faculty_phone, department, faculty_address } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(faculty_password, 10);
    const result = await pool.query(
      'INSERT INTO faculties (faculty_name, faculty_email, faculty_password, faculty_phone, department, faculty_address) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [faculty_name, faculty_email, hashedPassword, faculty_phone, department, faculty_address]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Register Admin
router.post('/register/admin', async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO admins (email, password) VALUES ($1, $2) RETURNING *',
      [email, hashedPassword]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Login Student
router.post('/login/student', async (req, res) => {
  const { student_email, student_password } = req.body;
  try {
    const result = await pool.query('SELECT * FROM students WHERE student_email = $1', [student_email]);
    if (result.rows.length === 0) return res.status(400).json({ msg: 'User not found' });
    const user = result.rows[0];
    const isMatch = await bcrypt.compare(student_password, user.student_password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
    const token = jwt.sign({ id: user.student_id, role: 'student' }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Login Faculty
router.post('/login/faculty', async (req, res) => {
  const { faculty_email, faculty_password } = req.body;
  try {
    const result = await pool.query('SELECT * FROM faculties WHERE faculty_email = $1', [faculty_email]);
    if (result.rows.length === 0) return res.status(400).json({ msg: 'User not found' });
    const user = result.rows[0];
    const isMatch = await bcrypt.compare(faculty_password, user.faculty_password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
    const token = jwt.sign({ id: user.faculty_id, role: 'faculty' }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Login Admin (no password verification)
router.post('/login/admin', async (req, res) => {
  const { email } = req.body; // Password not required or verified
  try {
    const result = await pool.query('SELECT * FROM admins WHERE email = $1', [email]);
    if (result.rows.length === 0) return res.status(400).json({ msg: 'Admin not found' });
    const user = result.rows[0];
    const token = jwt.sign({ id: user.admin_id, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;