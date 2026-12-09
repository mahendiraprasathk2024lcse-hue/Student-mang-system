import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8081/api/students',
  headers: { 'Content-Type': 'application/json' },
});

// Get all students (optionally filtered by name)
export const getStudents = (search) => {
  const params = search && search.trim() !== '' ? { search } : {};
  return api.get('', { params });
};

// Get a single student by id
export const getStudentById = (id) => api.get(`/${id}`);

// Add a new student
export const addStudent = (student) => api.post('', student);

// Update an existing student
export const updateStudent = (id, student) => api.put(`/${id}`, student);

// Delete a student
export const deleteStudent = (id) => api.delete(`/${id}`);

export default api;
