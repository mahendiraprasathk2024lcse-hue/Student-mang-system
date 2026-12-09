import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addStudent, updateStudent } from '../services/api.js';
import AlertMessage from './AlertMessage.jsx';

/**
 * Shared form for Add and Edit pages.
 * mode: 'add' | 'edit'
 */
export default function StudentForm({ mode, initialData }) {
  const navigate = useNavigate();
  const isEdit = mode === 'edit';

  const [form, setForm] = useState({
    name: initialData?.name ?? '',
    email: initialData?.email ?? '',
    department: initialData?.department ?? '',
    phone: initialData?.phone ?? '',
    age: initialData?.age ?? '',
  });

  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // clear the field-level error as the user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const department = form.department.trim();
    const phone = form.phone.trim();
    const age = Number(form.age);

    if (!name) newErrors.name = 'Student name is required';
    else if (name.length < 2) newErrors.name = 'Name must be at least 2 characters';
    else if (name.length > 100) newErrors.name = 'Name must not exceed 100 characters';

    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email address';

    if (!department) newErrors.department = 'Department is required';
    else if (department.length > 100) newErrors.department = 'Department must not exceed 100 characters';

    if (!phone) newErrors.phone = 'Phone number is required';
    else if (!/^[0-9+\-\s]{7,20}$/.test(phone)) newErrors.phone = 'Phone must be 7-20 digits (digits, +, - allowed)';

    if (form.age === '' || form.age === null) newErrors.age = 'Age is required';
    else if (Number.isNaN(age) || age < 5 || age > 120) newErrors.age = 'Age must be between 5 and 120';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setAlert({ type: 'danger', message: 'Please fix the highlighted fields before submitting.' });
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department.trim(),
      phone: form.phone.trim(),
      age: Number(form.age),
    };

    setSaving(true);
    try {
      if (isEdit) {
        await updateStudent(initialData.id, payload);
        setAlert({ type: 'success', message: 'Student updated successfully! Redirecting...' });
        setTimeout(() => navigate(`/students/${initialData.id}`), 1200);
      } else {
        const response = await addStudent(payload);
        setAlert({ type: 'success', message: 'Student added successfully! Redirecting...' });
        setTimeout(() => navigate(`/students/${response.data.id}`), 1200);
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        'Something went wrong. Please try again.';
      setAlert({ type: 'danger', message: `Failed to save student: ${message}` });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: initialData?.name ?? '',
      email: initialData?.email ?? '',
      department: initialData?.department ?? '',
      phone: initialData?.phone ?? '',
      age: initialData?.age ?? '',
    });
    setErrors({});
    setAlert(null);
  };

  return (
    <div className="card p-4">
      <h4 className="mb-3">{isEdit ? 'Edit Student' : 'Add New Student'}</h4>
      <AlertMessage
        type={alert?.type}
        message={alert?.message}
        onClose={() => setAlert(null)}
      />
      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="name">Student Name *</label>
            <input
              id="name"
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              maxLength={100}
            />
            {errors.name && <div className="form-text text-danger">{errors.name}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. john@example.com"
              maxLength={150}
            />
            {errors.email && <div className="form-text text-danger">{errors.email}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="department">Department *</label>
            <input
              id="department"
              type="text"
              className={`form-control ${errors.department ? 'is-invalid' : ''}`}
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
              maxLength={100}
              list="department-options"
            />
            <datalist id="department-options">
              <option value="Computer Science" />
              <option value="Information Technology" />
              <option value="Electronics" />
              <option value="Mechanical" />
              <option value="Civil" />
              <option value="Mathematics" />
              <option value="Physics" />
            </datalist>
            {errors.department && <div className="form-text text-danger">{errors.department}</div>}
          </div>

          <div className="col-md-3">
            <label className="form-label" htmlFor="phone">Phone Number *</label>
            <input
              id="phone"
              type="text"
              className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. 9876543210"
              maxLength={20}
            />
            {errors.phone && <div className="form-text text-danger">{errors.phone}</div>}
          </div>

          <div className="col-md-3">
            <label className="form-label" htmlFor="age">Age *</label>
            <input
              id="age"
              type="number"
              className={`form-control ${errors.age ? 'is-invalid' : ''}`}
              name="age"
              value={form.age}
              onChange={handleChange}
              min={5}
              max={120}
              placeholder="e.g. 20"
            />
            {errors.age && <div className="form-text text-danger">{errors.age}</div>}
          </div>
        </div>

        <div className="d-flex gap-2 mt-4">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Update Student' : 'Add Student'}
          </button>
          <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
            Reset
          </button>
          <button type="button" className="btn btn-outline-danger" onClick={() => navigate('/students')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
