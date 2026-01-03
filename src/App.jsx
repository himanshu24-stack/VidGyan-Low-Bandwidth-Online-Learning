import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/AuthContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { NotificationProvider } from '@/contexts/NotificationContext';

// Import All Your Pages
import LandingPage from '@/pages/LandingPage'; 
import LoginPage from '@/pages/LoginPage';
import StudentRegisterPage from '@/pages/StudentRegisterPage';
import ProfilePage from '@/pages/ProfilePage';
import AdminDashboard from '@/pages/AdminDashboard';
import TeacherDashboard from '@/pages/TeacherDashboard';
import StudentDashboard from '@/pages/StudentDashboard';
import ClassroomPage from '@/pages/ClassroomPage';
import StaffMeetingPage from '@/pages/StaffMeetingPage';
import ProtectedRoute from '@/components/ProtectedRoute';

function App() {
  return (
    // --- THIS IS THE FIX ---
    // <Router> must wrap ALL providers that need to use navigation hooks.
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <NotificationProvider>
            <Helmet>
              <title>VidGyan - Professional Online Classroom Platform</title>
              <meta name="description" content="Advanced online classroom platform for schools and coaching institutes with live classes, assignments, and comprehensive learning management." />
            </Helmet>
            <div className="min-h-screen">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register-student" element={<StudentRegisterPage />} />
                
                {/* Protected Routes */}
                <Route 
                  path="/profile"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />
                <Route 
                  path="/admin/*" 
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/teacher/*" 
                  element={
                    <ProtectedRoute allowedRoles={['teacher']}>
                      <TeacherDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/student/*" 
                  element={
                    <ProtectedRoute allowedRoles={['student']}>
                      <StudentDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/classroom/:classId" 
                  element={
                    <ProtectedRoute allowedRoles={['teacher', 'student']}>
                      <ClassroomPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/staff-meeting" 
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'teacher']}>
                      <StaffMeetingPage />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
              <Toaster />
            </div>
          </NotificationProvider>
        </AuthProvider>
      </LanguageProvider>
    </Router> // --- <Router> now correctly closes here ---
  );
}

export default App;