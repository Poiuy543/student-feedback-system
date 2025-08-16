import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [faculties, setFaculties] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({ comments: '', rating: '', faculty_id: '', subject_id: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const [facRes, subRes] = await Promise.all([
          axios.get('http://localhost:5000/student/faculties', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('http://localhost:5000/student/subjects', { headers: { Authorization: `Bearer ${token}` } })
        ]);
        setFaculties(facRes.data);
        setSubjects(subRes.data);
        setLoading(false);
      } catch (err) {
        setError('Error fetching data');
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/student/feedback', formData, { headers: { Authorization: `Bearer ${token}` } });
      setError(null);
      setFormData({ comments: '', rating: '', faculty_id: '', subject_id: '' });
      alert('Feedback submitted');
    } catch (err) {
      setError(err.response?.data?.msg || 'Error submitting feedback');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="header">
          <h1>Student Dashboard</h1>
          <button className="action-button logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
        <h2>Give Feedback</h2>
        {error && <p className="error">{error}</p>}
        {loading && <p className="loading">Loading...</p>}
        {!loading && (
          <div className="form-group">
            <label htmlFor="faculty_id">Faculty</label>
            <select
              id="faculty_id"
              value={formData.faculty_id}
              onChange={(e) => setFormData({ ...formData, faculty_id: e.target.value })}
            >
              <option value="">Select Faculty</option>
              {faculties.length > 0 ? (
                faculties.map(f => (
                  <option key={f.faculty_id} value={f.faculty_id}>
                    {f.faculty_name}
                  </option>
                ))
              ) : (
                <option value="" disabled>No faculties available</option>
              )}
            </select>
            <label htmlFor="subject_id">Subject</label>
            <select
              id="subject_id"
              value={formData.subject_id}
              onChange={(e) => setFormData({ ...formData, subject_id: e.target.value })}
            >
              <option value="">Select Subject</option>
              {subjects.length > 0 ? (
                subjects.map(s => (
                  <option key={s.subject_id} value={s.subject_id}>
                    {s.subject_name}
                  </option>
                ))
              ) : (
                <option value="" disabled>No subjects available</option>
              )}
            </select>
            <label htmlFor="rating">Rating (1-5)</label>
            <input
              id="rating"
              placeholder="Enter rating (1-5)"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
            />
            <label htmlFor="comments">Comments</label>
            <textarea
              id="comments"
              placeholder="Enter your comments"
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
            />
            <button onClick={handleSubmit}>Submit Feedback</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;