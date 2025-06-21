import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import LeaveManagement from './pages/LeaveManagement';
import ProfileManagement from './pages/ProfileManagement';
import Attendance from './pages/Attendance';
import EmployeeManagement from './pages/EmployeeManagement';
import Payroll from './pages/Payroll';
import Recruitment from './pages/Recruitment';
import Settings from './pages/Settings';
import SignIn from './pages/Signin';
import SignUp from './pages/Signup';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/home" element={<Dashboard />} />
          <Route path="/leave-management" element={<LeaveManagement />} />
          <Route path="/profile-management" element={<ProfileManagement />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/employee-management" element={<EmployeeManagement />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/recruitment" element={<Recruitment />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;