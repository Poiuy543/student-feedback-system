import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [section, setSection] = useState('students');
  const [data, setData] = useState([]);
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({});
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (section === 'students') {
          const [studentResponse, courseResponse, departmentResponse] = await Promise.all([
            axios.get('http://localhost:5000/admin/students', {
              headers: { Authorization: `Bearer ${token}` },
            }),
            axios.get('http://localhost:5000/admin/courses', {
              headers: { Authorization: `Bearer ${token}` },
            }),
            axios.get('http://localhost:5000/admin/departments', {
              headers: { Authorization: `Bearer ${token}` },
            }),
          ]);
          setData(studentResponse.data);
          setCourses(courseResponse.data);
          setDepartments(departmentResponse.data);
        } else {
          const response = await axios.get(`http://localhost:5000/admin/${section}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setData(response.data);
        }
      } catch (err) {
        alert('Error fetching data');
      }
    };
    fetchData();
  }, [section]);

  const handleAddOrUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = `http://localhost:5000/admin/${section}${editId ? `/${editId}` : ''}`;
      const method = editId ? 'put' : 'post';
      await axios[method](url, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(editId ? 'Updated' : 'Added');
      setFormData({});
      setEditId(null);
      // Refetch
      const response = await axios.get(`http://localhost:5000/admin/${section}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(response.data);
    } catch (err) {
      const errorMsg = err.response?.data?.msg || `Error ${editId ? 'updating' : 'adding'} ${section}: ${err.message}`;
      alert(errorMsg);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/admin/${section}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Deleted');
      setData(data.filter((item) => item[`${section.slice(0, -1)}_id`] !== id));
    } catch (err) {
      alert('Error');
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditId(item[`${section.slice(0, -1)}_id`]);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  }

  const noAddSections = ['students', 'faculties', 'feedbacks'];

  const renderForm = () => {
    if (noAddSections.includes(section) && !editId) return null;
    switch (section) {
      case 'students':
        return (
          <div className="form-group">
            <label htmlFor="student_name">Name</label>
            <input
              id="student_name"
              placeholder="Enter name"
              value={formData.student_name || ''}
              onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
            />
            <label htmlFor="student_email">Email</label>
            <input
              id="student_email"
              placeholder="Enter email"
              value={formData.student_email || ''}
              onChange={(e) => setFormData({ ...formData, student_email: e.target.value })}
            />
            <label htmlFor="student_password">Password</label>
            <input
              id="student_password"
              placeholder="Enter password"
              value={formData.student_password || ''}
              onChange={(e) => setFormData({ ...formData, student_password: e.target.value })}
            />
            <label htmlFor="student_phone">Phone</label>
            <input
              id="student_phone"
              placeholder="Enter phone"
              value={formData.student_phone || ''}
              onChange={(e) => setFormData({ ...formData, student_phone: e.target.value })}
            />
            <label htmlFor="student_address">Address</label>
            <input
              id="student_address"
              placeholder="Enter address"
              value={formData.student_address || ''}
              onChange={(e) => setFormData({ ...formData, student_address: e.target.value })}
            />
            <label htmlFor="department">Department ID</label>
            <input
              id="department"
              placeholder="Enter department ID"
              value={formData.department || ''}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            />
            <label htmlFor="course">Course ID</label>
            <input
              id="course"
              placeholder="Enter course ID"
              value={formData.course || ''}
              onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            />
            <label htmlFor="year">Year</label>
            <input
              id="year"
              placeholder="Enter year"
              value={formData.year || ''}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
            />
          </div>
        );
      case 'faculties':
        return (
          <div className="form-group">
            <label htmlFor="faculty_name">Name</label>
            <input
              id="faculty_name"
              placeholder="Enter name"
              value={formData.faculty_name || ''}
              onChange={(e) => setFormData({ ...formData, faculty_name: e.target.value })}
            />
            <label htmlFor="faculty_email">Email</label>
            <input
              id="faculty_email"
              placeholder="Enter email"
              value={formData.faculty_email || ''}
              onChange={(e) => setFormData({ ...formData, faculty_email: e.target.value })}
            />
            <label htmlFor="faculty_password">Password</label>
            <input
              id="faculty_password"
              placeholder="Enter password"
              value={formData.faculty_password || ''}
              onChange={(e) => setFormData({ ...formData, faculty_password: e.target.value })}
            />
            <label htmlFor="faculty_phone">Phone</label>
            <input
              id="faculty_phone"
              placeholder="Enter phone"
              value={formData.faculty_phone || ''}
              onChange={(e) => setFormData({ ...formData, faculty_phone: e.target.value })}
            />
            <label htmlFor="department">Department ID</label>
            <input
              id="department"
              placeholder="Enter department ID"
              value={formData.department || ''}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            />
            <label htmlFor="faculty_address">Address</label>
            <input
              id="faculty_address"
              placeholder="Enter address"
              value={formData.faculty_address || ''}
              onChange={(e) => setFormData({ ...formData, faculty_address: e.target.value })}
            />
          </div>
        );
      case 'courses':
        return (
          <div className="form-group">
            <label htmlFor="course_name">Name</label>
            <input
              id="course_name"
              placeholder="Enter course name"
              value={formData.course_name || ''}
              onChange={(e) => setFormData({ ...formData, course_name: e.target.value })}
            />
            <label htmlFor="course_credits">Credits</label>
            <input
              id="course_credits"
              placeholder="Enter credits"
              value={formData.course_credits || ''}
              onChange={(e) => setFormData({ ...formData, course_credits: e.target.value })}
            />
            <label htmlFor="description">Description</label>
            <input
              id="description"
              placeholder="Enter description"
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        );
      case 'departments':
        return (
          <div className="form-group">
            <label htmlFor="department_name">Name</label>
            <input
              id="department_name"
              placeholder="Enter department name"
              value={formData.department_name || ''}
              onChange={(e) => setFormData({ ...formData, department_name: e.target.value })}
            />
            <label htmlFor="course_id">Course ID</label>
            <input
              id="course_id"
              placeholder="Enter course ID"
              value={formData.course_id || ''}
              onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}
            />
          </div>
        );
      case 'subjects':
        return (
          <div className="form-group">
            <label htmlFor="subject_name">Name</label>
            <input
              id="subject_name"
              placeholder="Enter subject name"
              value={formData.subject_name || ''}
              onChange={(e) => setFormData({ ...formData, subject_name: e.target.value })}
            />
          </div>
        );
      case 'feedbacks':
        return (
          <div className="form-group">
            <label htmlFor="feedback_date">Date (YYYY-MM-DD)</label>
            <input
              id="feedback_date"
              placeholder="Enter date"
              value={formData.feedback_date || ''}
              onChange={(e) => setFormData({ ...formData, feedback_date: e.target.value })}
            />
            <label htmlFor="comments">Comments</label>
            <input
              id="comments"
              placeholder="Enter comments"
              value={formData.comments || ''}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
            />
            <label htmlFor="rating">Rating (1-5)</label>
            <input
              id="rating"
              placeholder="Enter rating"
              value={formData.rating || ''}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
            />
            <label htmlFor="student_id">Student ID</label>
            <input
              id="student_id"
              placeholder="Enter student ID"
              value={formData.student_id || ''}
              onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
            />
            <label htmlFor="faculty_id">Faculty ID</label>
            <input
              id="faculty_id"
              placeholder="Enter faculty ID"
              value={formData.faculty_id || ''}
              onChange={(e) => setFormData({ ...formData, faculty_id: e.target.value })}
            />
            <label htmlFor="subject_id">Subject ID</label>
            <input
              id="subject_id"
              placeholder="Enter subject ID"
              value={formData.subject_id || ''}
              onChange={(e) => setFormData({ ...formData, subject_id: e.target.value })}
            />
          </div>
        );
      default:
        return null;
    }
  };

  const renderTable = () => {
    if (data.length === 0) return <p className="no-data">No data</p>;
    const keys = Object.keys(data[0]).filter(key => key !== 'password' && key !== 'student_password' && key !== 'faculty_password' && !key.endsWith('_id'));
    return (
      <table className="data-table">
        <thead>
          <tr>
            {keys.map(key => (
              <th key={key}>
                {key === 'course' && section === 'students' ? 'Course' :
                  key === 'department' && section === 'students' ? 'Department' :
                    key}
              </th>
            ))}
            
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item[`${section.slice(0, -1)}_id`]}>
              {keys.map(key => (
                <td key={key}>
                  {key === 'course' && section === 'students'
                    ? courses.find(c => c.course_id === item[key])?.course_name || 'Unknown'
                    : key === 'department' && section === 'students'
                      ? departments.find(d => d.department_id === item[key])?.
                        department_name || 'Unknown'
                      : item[key]}
                </td>
              ))}
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item[`${section.slice(0, -1)}_id`])}
                >Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className='header'>
          <h1>Admin Dashboard</h1>
          <button className='action-button logout-button' onClick={handleLogout}>Logout</button>
        </div>
        <div className="section-buttons">
          <button onClick={() => setSection('students')}>Students</button>
          <button onClick={() => setSection('faculties')}>Faculty</button>
          <button onClick={() => setSection('courses')}>Courses</button>
          <button onClick={() => setSection('departments')}>Departments</button>
          <button onClick={() => setSection('subjects')}>Subjects</button>
          <button onClick={() => setSection('feedbacks')}>Feedbacks</button>
        </div>
        <h2>{section.charAt(0).toUpperCase() + section.slice(1)}</h2>
        {renderTable()}
        {(editId || !noAddSections.includes(section)) && <h3>{editId ? 'Edit' : 'Add'} Item</h3>}
        {renderForm()}
        {(editId || !noAddSections.includes(section)) && (
          <button className="action-button" onClick={handleAddOrUpdate}>
            {editId ? 'Update' : 'Add'}
          </button>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;