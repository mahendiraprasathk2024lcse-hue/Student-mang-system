import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudents, deleteStudent } from '../services/api.js';
import AlertMessage from '../components/AlertMessage.jsx';

const PAGE_SIZE = 5;
const SORTABLE = ['id', 'name', 'email', 'department', 'phone', 'age'];

export default function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  // new interactive features
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [deptFilter, setDeptFilter] = useState('all');
  const [page, setPage] = useState(1);

  const loadStudents = (searchTerm) => {
    setLoading(true);
    getStudents(searchTerm)
      .then((res) => setStudents(res.data))
      .catch((err) =>
        setAlert({
          type: 'danger',
          message: 'Failed to load students: ' + (err.response?.data?.message || err.message),
        })
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [search, deptFilter, sortBy, sortDir]);

  const departments = useMemo(
    () => [...new Set(students.map((s) => s.department))].sort(),
    [students]
  );

  const filtered = useMemo(() => {
    let list = [...students];
    if (deptFilter !== 'all') {
      list = list.filter((s) => s.department === deptFilter);
    }
    list.sort((a, b) => {
      const va = a[sortBy];
      const vb = b[sortBy];
      let cmp;
      if (typeof va === 'number' && typeof vb === 'number') cmp = va - vb;
      else cmp = String(va ?? '').localeCompare(String(vb ?? ''));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [students, deptFilter, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStudents = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
  };

  const sortIcon = (field) => {
    if (sortBy !== field) return '↕';
    return sortDir === 'asc' ? '▲' : '▼';
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadStudents(search);
  };

  const handleClearSearch = () => {
    setSearch('');
    setDeptFilter('all');
    loadStudents('');
  };

  const exportCsv = () => {
    const header = ['ID', 'Name', 'Email', 'Department', 'Phone', 'Age'];
    const rows = filtered.map((s) => [s.id, s.name, s.email, s.department, s.phone, s.age]);
    const csv = [header, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setAlert({ type: 'success', message: `Exported ${filtered.length} student(s) to CSV.` });
  };

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(`Delete student "${name}" (ID ${id})? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await deleteStudent(id);
      setAlert({ type: 'success', message: `Student "${name}" deleted successfully.` });
      loadStudents(search);
    } catch (err) {
      setAlert({
        type: 'danger',
        message: 'Failed to delete student: ' + (err.response?.data?.message || err.message),
      });
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h3 className="mb-0">Student Directory</h3>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary" onClick={exportCsv} title="Export current view to CSV">
            ⬇ Export CSV
          </button>
          <Link to="/add" className="btn btn-primary">
            ➕ Add Student
          </Link>
        </div>
      </div>

      <AlertMessage
        type={alert?.type}
        message={alert?.message}
        onClose={() => setAlert(null)}
      />

      {/* Search + filter toolbar */}
      <div className="card p-3 mb-3">
        <div className="row g-2 align-items-center">
          <div className="col-md-5">
            <form className="d-flex gap-2" onSubmit={handleSearch}>
              <input
                type="text"
                className="form-control"
                placeholder="🔎 Search students by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary px-3">
                Go
              </button>
            </form>
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option value="all">🏛️ All departments ({departments.length})</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3 text-md-end">
            <span className="text-muted small">
              {filtered.length} record{filtered.length === 1 ? '' : 's'}
            </span>
            {(search || deptFilter !== 'all') && (
              <button className="btn btn-sm btn-outline-secondary ms-2" onClick={handleClearSearch}>
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="card p-5 text-center">
          <div className="loading-dots mb-3">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="text-muted mb-0">Loading students...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-5 text-center">
          <p className="mb-3 text-muted">
            {search || deptFilter !== 'all'
              ? 'No students match the current filters.'
              : 'No students in the database yet.'}
          </p>
          <div>
            <Link to="/add" className="btn btn-primary">
              Add your first student
            </Link>
          </div>
        </div>
      ) : (
        <div className="card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  {SORTABLE.map((f) => (
                    <th
                      key={f}
                      className="sort-th"
                      onClick={() => handleSort(f)}
                      title="Click to sort"
                    >
                      {f === 'id' ? 'ID' : f === 'phone' ? 'Phone' : f.charAt(0).toUpperCase() + f.slice(1)}
                      <span className={`sort-icon ${sortBy === f ? 'active' : ''}`}>
                        {sortIcon(f)}
                      </span>
                    </th>
                  ))}
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageStudents.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <span className="avatar">{s.id}</span>
                    </td>
                    <td>
                      <Link to={`/students/${s.id}`} className="fw-semibold text-decoration-none">
                        {s.name}
                      </Link>
                    </td>
                    <td>{s.email}</td>
                    <td>
                      <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis">
                        {s.department}
                      </span>
                    </td>
                    <td>{s.phone}</td>
                    <td>{s.age}</td>
                    <td className="text-end">
                      <Link to={`/students/${s.id}`} className="btn btn-sm btn-info me-1" title="View details">
                        👁 View
                      </Link>
                      <Link to={`/edit/${s.id}`} className="btn btn-sm btn-warning me-1" title="Edit student">
                        ✏ Edit
                      </Link>
                      <button
                        className="btn btn-sm btn-danger"
                        title="Delete student"
                        onClick={() => handleDelete(s.id, s.name)}
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
              <span className="text-muted small">
                Page {safePage} of {totalPages}
              </span>
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${safePage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(safePage - 1)}>
                    ‹ Prev
                  </button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <li key={p} className={`page-item ${p === safePage ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setPage(p)}>
                      {p}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${safePage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(safePage + 1)}>
                    Next ›
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
