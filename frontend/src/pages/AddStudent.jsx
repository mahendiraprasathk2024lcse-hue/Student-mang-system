import React from 'react';
import StudentForm from '../components/StudentForm.jsx';

export default function AddStudent() {
  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <StudentForm mode="add" />
      </div>
    </div>
  );
}
