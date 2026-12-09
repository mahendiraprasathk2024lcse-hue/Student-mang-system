import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getStudentById, deleteStudent } from '../services/api.js';
import AlertMessage from '../components/AlertMessage.jsx';

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    getStudentById(id)
      .then((res) => setStudent(res.data))
      .catch((err) =>
        setAlert({
          type: 'danger',
          message: 'Failed to load student: ' + (err.response?.data?.message || err.message),
        })
      )
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(`Delete "${student.name}"? This cannot be undone.`);
    if (!confirmed) return;
    try {
      await deleteStudent(student.id);
      navigate('/students', { state: { message: `Student "${student.name}" deleted successfully.` } });
    } catch (err) {
      setAlert({
        type: 'danger',
        message: 'Failed to delete student: ' + (err.response?.data?.message || err.message),
      });
    }
  };

  if (loading) {
    return (
      <div className="card p-5 text-center">
        <div className="loading-dots mb-3">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p className="text-muted mb-0">Loading student...</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="card p-5 text-center">
        <p className="text-muted">Student not found.</p>
        <div>
          <Link to="/students" className="btn btn-primary">
            Back to Students
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7">
        <AlertMessage
          type={alert?.type}
          message={alert?.message}
          onClose={() => setAlert(null)}
        />
        <div className="card p-4">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div className="d-flex align-items-center gap-3">
              <span className="avatar avatar-lg" style={{ width: 56, height: 56, fontSize: '1.4rem' }}>
                {student.name.charAt(0).toUpperCase()}
              </span>
              <div>
                <h3 className="mb-0">{student.name}</h3>
                <span className="text-muted">Student ID: {student.id}</span>
              </div>
            </div>
          </div>

          <div className="row mb-0">
            <div className="detail-row col-12 py-2 border-bottom d-md-flex justify-content-between">
              <dt className="detail-label">Email</dt>
              <dd className="detail-value mb-0">{student.email}</dd>
            </div>

            <div className="detail-row col-12 py-2 border-bottom d-md-flex justify-content-between">
              <dt className="detail-label">Department</dt>
              <dd className="detail-value mb-0">{student.department}</dd>
            </div>

            <div className="detail-row col-12 py-2 border-bottom d-md-flex justify-content-between">
              <dt className="detail-label">Phone Number</dt>
              <dd className="detail-value mb-0">{student.phone}</dd>
            </div>

            <div className="detail-row col-12 py-2 d-md-flex justify-content-between">
              <dt className="detail-label">Age</dt>
              <dd className="detail-value mb-0">{student.age}</dd>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <Link to={`/edit/${student.id}`} className="btn btn-warning">
              Edit
            </Link>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
            <Link to="/students" className="btn btn-outline-secondary">
              Back to List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
