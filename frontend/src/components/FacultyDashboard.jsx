import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './FacultyDashboard.css';

const FacultyDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/faculty/feedbacks', { headers: { Authorization: `Bearer ${token}` } });
        setFeedbacks(response.data);
        setLoading(false);
      } catch (err) {
        setError('Error fetching feedbacks');
        setLoading(false);
      }
    };
    fetchFeedbacks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  }

  const renderTable = () => {
    if (loading) return <p className="loading">Loading...</p>;
    if (error) return <p className="error">{error}</p>;
    if (feedbacks.length === 0) return <p className="no-data">No feedbacks</p>;
    return (
      <table className="data-table">
        <thead>
          <tr><th>Date</th><th>Comments</th><th>Rating</th><th>Student</th><th>Subject</th></tr>
        </thead>
        <tbody>
          {feedbacks.map(f => (
            <tr key={f.feedback_id}>
              <td>{f.feedback_date}</td>
              <td>{f.comments}</td>
              <td>{f.rating}</td>
              <td>{f.student_name}</td>
              <td>{f.subject_name}</td>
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
          <h1>Faculty Dashboard</h1>
          <button className='action-button' onClick={handleLogout}>Logout</button>
        </div>
        <h2>My Feedbacks</h2>
        {renderTable()}
      </div>
    </div>
  );
};

export default FacultyDashboard;