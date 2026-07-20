import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Importing pages
import Login from './pages/login/login';
import Register from './pages/login/Register';
import AdminDashboard from './pages/admin/admindashboard';
import PatientDashboard from './pages/patient/patientdashboard';
import Appointment from './pages/appointment/appointment';
import MedicalRecords from './pages/medicalrecord/medicalrecords';
import Payments from './pages/Payments/payments';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Authentication routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Dashboard routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/patient" element={<PatientDashboard />} />
        
        {/* Patient sub-pages routes */}
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/medical-records" element={<MedicalRecords />} />
        <Route path="/payments" element={<Payments />} />
      </Routes>
    </Router>
  );
}

export default App;