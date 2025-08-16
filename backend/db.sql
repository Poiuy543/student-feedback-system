-- Admins
CREATE TABLE admins (
  admin_id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- Courses
CREATE TABLE courses (
  course_id SERIAL PRIMARY KEY,
  course_name VARCHAR(255) NOT NULL,
  course_credits INTEGER,
  description TEXT
);

-- Departments (under courses)
CREATE TABLE departments (
  department_id SERIAL PRIMARY KEY,
  department_name VARCHAR(255) NOT NULL,
  course_id INTEGER REFERENCES courses(course_id) ON DELETE CASCADE
);

-- Subjects
CREATE TABLE subjects (
  subject_id SERIAL PRIMARY KEY,
  subject_name VARCHAR(255) NOT NULL
);

-- Students
CREATE TABLE students (
  student_id SERIAL PRIMARY KEY,
  student_name VARCHAR(255) NOT NULL,
  student_email VARCHAR(255) UNIQUE NOT NULL,
  student_password VARCHAR(255) NOT NULL,
  student_phone VARCHAR(20),
  student_address TEXT,
  department INTEGER REFERENCES departments(department_id),
  course INTEGER REFERENCES courses(course_id),
  year INTEGER
);

-- Faculty
CREATE TABLE faculties (
  faculty_id SERIAL PRIMARY KEY,
  faculty_name VARCHAR(255) NOT NULL,
  faculty_email VARCHAR(255) UNIQUE NOT NULL,
  faculty_password VARCHAR(255) NOT NULL,
  faculty_phone VARCHAR(20),
  department INTEGER REFERENCES departments(department_id),
  faculty_address TEXT
);

-- Feedbacks
CREATE TABLE feedbacks (
  feedback_id SERIAL PRIMARY KEY,
  feedback_date DATE NOT NULL DEFAULT CURRENT_DATE,
  comments TEXT,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  student_id INTEGER REFERENCES students(student_id) ON DELETE CASCADE,
  faculty_id INTEGER REFERENCES faculties(faculty_id) ON DELETE CASCADE,
  subject_id INTEGER REFERENCES subjects(subject_id) ON DELETE CASCADE
);