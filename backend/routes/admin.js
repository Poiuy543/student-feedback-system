const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../config/db');
const authenticate = require('../middleware/auth');

const router = express.Router();

// Protect routes and ensure admin role
router.use(authenticate);
router.use((req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Access denied' });
  next();
});

// Students CRUD
router.get('/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.put('/students/:id', async (req, res) => {
  const { student_name, student_email, student_password, student_phone, student_address, department, course, year } = req.body;
  try {
    const hashedPassword = student_password ? await bcrypt.hash(student_password, 10) : (await pool.query('SELECT student_password FROM students WHERE student_id = $1', [req.params.id])).rows[0].student_password;
    const result = await pool.query(
      'UPDATE students SET student_name = $1, student_email = $2, student_password = $3, student_phone = $4, student_address = $5, department = $6, course = $7, year = $8 WHERE student_id = $9 RETURNING *',
      [student_name, student_email, hashedPassword, student_phone, student_address, department, course, year, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/students/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM students WHERE student_id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Faculty CRUD (similar to students, adapt fields)
router.get('/faculties', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM faculties');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


router.put('/faculties/:id', async (req, res) => {
  const { faculty_name, faculty_email, faculty_password, faculty_phone, department, faculty_address } = req.body;
  try {
    const hashedPassword = faculty_password ? await bcrypt.hash(faculty_password, 10) : (await pool.query('SELECT faculty_password FROM faculties WHERE faculty_id = $1', [req.params.id])).rows[0].faculty_password;
    const result = await pool.query(
      'UPDATE faculties SET faculty_name = $1, faculty_email = $2, faculty_password = $3, faculty_phone = $4, department = $5, faculty_address = $6 WHERE faculty_id = $7 RETURNING *',
      [faculty_name, faculty_email, hashedPassword, faculty_phone, department, faculty_address, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/faculties/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM faculties WHERE faculty_id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Courses CRUD
router.get('/courses', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM courses');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.post('/courses', async (req, res) => {
  const { course_name, course_credits, description } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO courses (course_name, course_credits, description) VALUES ($1, $2, $3) RETURNING *',
      [course_name, course_credits, description]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.put('/courses/:id', async (req, res) => {
  const { course_name, course_credits, description } = req.body;
  try {
    const result = await pool.query(
      'UPDATE courses SET course_name = $1, course_credits = $2, description = $3 WHERE course_id = $4 RETURNING *',
      [course_name, course_credits, description, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/courses/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM courses WHERE course_id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Departments CRUD
router.get('/departments', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM departments');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.post('/departments', async (req, res) => {
  const { department_name, course_id } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO departments (department_name, course_id) VALUES ($1, $2) RETURNING *',
      [department_name, course_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.put('/departments/:id', async (req, res) => {
  const { department_name, course_id } = req.body;
  try {
    const result = await pool.query(
      'UPDATE departments SET department_name = $1, course_id = $2 WHERE department_id = $3 RETURNING *',
      [department_name, course_id, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/departments/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM departments WHERE department_id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Subjects CRUD
router.get('/subjects', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM subjects');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.post('/subjects', async (req, res) => {
  const { subject_name } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO subjects (subject_name) VALUES ($1) RETURNING *',
      [subject_name]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.put('/subjects/:id', async (req, res) => {
  const { subject_name } = req.body;
  try {
    const result = await pool.query(
      'UPDATE subjects SET subject_name = $1 WHERE subject_id = $2 RETURNING *',
      [subject_name, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/subjects/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM subjects WHERE subject_id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Feedbacks CRUD
router.get('/feedbacks', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM feedbacks');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.post('/feedbacks', async (req, res) => {
  const { feedback_date, comments, rating, student_id, faculty_id, subject_id } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO feedbacks (feedback_date, comments, rating, student_id, faculty_id, subject_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [feedback_date || new Date(), comments, rating, student_id, faculty_id, subject_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.put('/feedbacks/:id', async (req, res) => {
  const { feedback_date, comments, rating, student_id, faculty_id, subject_id } = req.body;
  try {
    const result = await pool.query(
      'UPDATE feedbacks SET feedback_date = $1, comments = $2, rating = $3, student_id = $4, faculty_id = $5, subject_id = $6 WHERE feedback_id = $7 RETURNING *',
      [feedback_date, comments, rating, student_id, faculty_id, subject_id, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/feedbacks/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM feedbacks WHERE feedback_id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;