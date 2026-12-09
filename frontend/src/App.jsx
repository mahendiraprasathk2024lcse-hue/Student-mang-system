import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Particles from './components/Particles.jsx';
import PageTransition from './components/PageTransition.jsx';
import Home from './pages/Home.jsx';
import AddStudent from './pages/AddStudent.jsx';
import ViewStudents from './pages/ViewStudents.jsx';
import EditStudent from './pages/EditStudent.jsx';
import StudentDetails from './pages/StudentDetails.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const location = useLocation();

  return (
    <div className="app-container">
      <div className="bg-animation" aria-hidden="true"></div>
      <Particles />
      <Navbar />
      <div className="container mt-4 mb-5">
        <PageTransition routeKey={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddStudent />} />
            <Route path="/students" element={<ViewStudents />} />
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/edit/:id" element={<EditStudent />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </div>
      <footer className="text-center py-3">
        <small>Student Management System &mdash; React + Spring Boot + MySQL</small>
      </footer>
    </div>
  );
}
