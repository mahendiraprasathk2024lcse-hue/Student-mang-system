import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getStudentById } from '../services/api.js';
import StudentForm from '../components/StudentForm.jsx';

export default function EditStudent() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getStudentById(id)
      .then((res) => setStudent(res.data))
      .catch((err) => setError(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, [id]);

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

  if (error) {
    return (
      <div className="card p-5 text-center">
        <p className="text-danger">{error}</p>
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
      <div className="col-lg-8">
        <StudentForm mode="edit" initialData={student} />
      </div>
    </div>
  );
}
