import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudents } from '../services/api.js';
import CountUp from '../components/CountUp.jsx';
import StatCard from '../components/StatCard.jsx';
import DonutChart from '../components/DonutChart.jsx';
import BarChart from '../components/BarChart.jsx';

const DEPT_COLORS = ['#6366f1', '#a855f7', '#14b8a6', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#84cc16'];

export default function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudents()
      .then((res) => setStudents(res.data))
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const count = students.length;
    const departments = {};
    students.forEach((s) => {
      departments[s.department] = (departments[s.department] || 0) + 1;
    });
    const deptList = Object.entries(departments)
      .map(([label, value], i) => ({ label, value, color: DEPT_COLORS[i % DEPT_COLORS.length] }))
      .sort((a, b) => b.value - a.value);

    const avgAge = count
      ? Math.round(students.reduce((sum, s) => sum + (s.age || 0), 0) / count)
      : 0;

    // age buckets
    const buckets = [
      { label: 'Under 18', min: 0, max: 17, value: 0 },
      { label: '18 – 21', min: 18, max: 21, value: 0 },
      { label: '22 – 25', min: 22, max: 25, value: 0 },
      { label: '26 – 30', min: 26, max: 30, value: 0 },
      { label: 'Over 30', min: 31, max: 200, value: 0 },
    ];
    students.forEach((s) => {
      const b = buckets.find((x) => s.age >= x.min && s.age <= x.max);
      if (b) b.value++;
    });

    const recent = [...students].sort((a, b) => b.id - a.id).slice(0, 5);

    return { count, deptCount: deptList.length, avgAge, deptList, buckets, recent };
  }, [students]);

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div>
      {/* Welcome bar */}
      <div className="welcome-bar card p-4 mb-4 d-flex flex-wrap align-items-center gap-3 justify-content-between">
        <div>
          <h3 className="mb-1 fw-bold">Welcome back 👋</h3>
          <p className="text-muted mb-0">{today}</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/add" className="btn btn-primary">
            ➕ Add Student
          </Link>
          <Link to="/students" className="btn btn-outline-primary">
            📋 Manage Students
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="card p-5 text-center">
          <div className="loading-dots mb-3">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="text-muted mb-0">Preparing your dashboard...</p>
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="row g-4 mb-4 stagger">
            <StatCard
              icon="👥"
              label="Total Students"
              value={<CountUp value={stats.count} />}
              sub="Enrolled in the system"
              variant="indigo"
              delay={0.05}
            />
            <StatCard
              icon="🏛️"
              label="Departments"
              value={<CountUp value={stats.deptCount} />}
              sub="Active fields of study"
              variant="purple"
              delay={0.15}
            />
            <StatCard
              icon="🎯"
              label="Average Age"
              value={<CountUp value={stats.avgAge} />}
              sub="Across all students"
              variant="teal"
              delay={0.25}
            />
            <StatCard
              icon="🆕"
              label="Recent Additions"
              value={<CountUp value={stats.recent.length} />}
              sub="Latest enrolled records"
              variant="amber"
              delay={0.35}
            />
          </div>

          {/* Charts row */}
          <div className="row g-4 mb-4">
            <div className="col-lg-6">
              <div className="card h-100 p-4">
                <h5 className="fw-bold mb-4">📊 Department Distribution</h5>
                <DonutChart data={stats.deptList} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card h-100 p-4">
                <h5 className="fw-bold mb-4">📈 Age Groups</h5>
                <BarChart data={stats.buckets} />
              </div>
            </div>
          </div>

          {/* Recent students + quick actions */}
          <div className="row g-4">
            <div className="col-lg-7">
              <div className="card h-100 p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">🕒 Recently Added</h5>
                  <Link to="/students" className="btn btn-sm btn-outline-primary">
                    View all
                  </Link>
                </div>
                {stats.recent.length === 0 ? (
                  <p className="text-muted mb-0">No students yet. Add your first student to get started.</p>
                ) : (
                  <ul className="list-unstyled mb-0">
                    {stats.recent.map((s, i) => (
                      <li
                        key={s.id}
                        className="recent-item d-flex align-items-center gap-3 py-2 px-2 rounded"
                        style={{ animationDelay: `${i * 0.07}s` }}
                      >
                        <span className="avatar">{s.name.charAt(0).toUpperCase()}</span>
                        <div className="flex-grow-1">
                          <Link to={`/students/${s.id}`} className="fw-semibold text-decoration-none">
                            {s.name}
                          </Link>
                          <div className="text-muted small">{s.department}</div>
                        </div>
                        <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis">
                          {s.age} yrs
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card h-100 p-4">
                <h5 className="fw-bold mb-3">⚡ Quick Actions</h5>
                <div className="d-grid gap-2">
                  <Link to="/add" className="btn quick-action text-start">
                    <span className="qa-icon">➕</span> Register a new student
                  </Link>
                  <Link to="/students" className="btn quick-action text-start">
                    <span className="qa-icon">📋</span> Browse &amp; manage all students
                  </Link>
                  <Link to="/students" className="btn quick-action text-start">
                    <span className="qa-icon">🔎</span> Search the directory
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
