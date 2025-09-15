import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { Header } from './components/Layout/Header';
import { LoginForm } from './components/Login/LoginForm';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { TutorDashboard } from './components/Tutor/TutorDashboard';
import { StudentDashboard } from './components/Student/StudentDashboard';

const AppContent: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {user.role === 'admin' && <AdminDashboard />}
      {user.role === 'tutor' && <TutorDashboard />}
      {user.role === 'student' && <StudentDashboard />}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}

export default App;