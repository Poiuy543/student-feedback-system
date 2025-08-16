import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [role, setRole] = useState('student');
  // Common fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Student-specific
  const [student_name, setStudentName] = useState('');
  const [student_phone, setStudentPhone] = useState('');
  const [student_address, setStudentAddress] = useState('');
  const [department, setDepartment] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');
  // Faculty-specific
  const [faculty_name, setFacultyName] = useState('');
  const [faculty_phone, setFacultyPhone] = useState('');
  const [faculty_address, setFacultyAddress] = useState('');
  // Dropdown data
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch courses and departments on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [courseRes, deptRes] = await Promise.all([
          axios.get('http://localhost:5000/public/courses'),
          axios.get('http://localhost:5000/public/departments')
        ]);
        setCourses(courseRes.data);
        setDepartments(deptRes.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load dropdown data. Please try again.');
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleRegister = async () => {
    try {
      let data;
      if (role === 'student') {
        data = { student_name, student_email: email, student_password: password, student_phone, student_address, department, course, year };
      } else if (role === 'faculty') {
        data = { faculty_name, faculty_email: email, faculty_password: password, faculty_phone, department, faculty_address };
      } else {
        data = { email, password };
      }
      await axios.post(`http://localhost:5000/auth/register/${role}`, data);
      alert('Registered successfully');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.msg || 'Error');
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Register</h1>
        {error && <p className="error">{error}</p>}
        {loading && <p className="loading">Loading...</p>}
        <div className="form-group">
          <label htmlFor="role">Role</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)} disabled={loading}>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
        </div>
        {role === 'student' && !loading && (
          <>
            <div className="form-group">
              <label htmlFor="student_name">Name</label>
              <input
                id="student_name"
                placeholder="Enter your name"
                value={student_name}
                onChange={(e) => setStudentName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="student_phone">Phone</label>
              <input
                id="student_phone"
                placeholder="Enter your phone"
                value={student_phone}
                onChange={(e) => setStudentPhone(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="student_address">Address</label>
              <input
                id="student_address"
                placeholder="Enter your address"
                value={student_address}
                onChange={(e) => setStudentAddress(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select id="department" value={department} onChange={(e) => setDepartment(e.target.value)}>
                <option value="">Select Department</option>
                {departments && departments.length > 0 ? (
                  departments.map(dept => (
                    <option key={dept.department_id} value={dept.department_id}>
                      {dept.department_name}
                    </option>
                  ))
                ) : (
                  <option value="" disabled>No departments available</option>
                )}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="course">Course</label>
              <select id="course" value={course} onChange={(e) => setCourse(e.target.value)}>
                <option value="">Select Course</option>
                {courses && courses.length > 0 ? (
                  courses.map(course => (
                    <option key={course.course_id} value={course.course_id}>
                      {course.course_name}
                    </option>
                  ))
                ) : (
                  <option value="" disabled>No courses available</option>
                )}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="year">Year</label>
              <input
                id="year"
                placeholder="Enter your year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
            </div>
          </>
        )}
        {role === 'faculty' && !loading && (
          <>
            <div className="form-group">
              <label htmlFor="faculty_name">Name</label>
              <input
                id="faculty_name"
                placeholder="Enter your name"
                value={faculty_name}
                onChange={(e) => setFacultyName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="faculty_phone">Phone</label>
              <input
                id="faculty_phone"
                placeholder="Enter your phone"
                value={faculty_phone}
                onChange={(e) => setFacultyPhone(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="faculty_address">Address</label>
              <input
                id="faculty_address"
                placeholder="Enter your address"
                value={faculty_address}
                onChange={(e) => setFacultyAddress(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select id="department" value={department} onChange={(e) => setDepartment(e.target.value)}>
                <option value="">Select Department</option>
                {departments && departments.length > 0 ? (
                  departments.map(dept => (
                    <option key={dept.department_id} value={dept.department_id}>
                      {dept.department_name}
                    </option>
                  ))
                ) : (
                  <option value="" disabled>No departments available</option>
                )}
              </select>
            </div>
          </>
        )}
        <button onClick={handleRegister} disabled={loading}>Register</button>
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;