import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Import pages
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import MakePayment from './pages/MakePayment';
import Contracts from './pages/Contracts';
import QrScanner from './pages/QrScanner';

// Import components
import LandingPage from './components/common/LandingPage';

function App() {
  const { t } = useTranslation();

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/make-payment" element={<MakePayment />} />
        <Route path="/contracts" element={<Contracts />} />
        <Route path="/scan-qr" element={<QrScanner />} />
        
        {/* Redirect any unknown paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
