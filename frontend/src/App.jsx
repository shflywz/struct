import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import IdleTimer from 'react-idle-timer-hook-ui';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

// Komponen internal yang memiliki akses ke AuthContext
function AppContent() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    // Optional: arahkan ke login jika belum diarahkan oleh logout
    // window.location.href = '/login';
  };

  return (
    <>
      {/* IdleTimer akan memantau aktivitas di seluruh aplikasi */}
      <IdleTimer
        idleTime={30 * 60} // 30 menit dalam detik
        logout={handleLogout}
      />
      <Routes>
        <Route
          path="/login"
          element={
            <ProtectedRoute guest>
              <Login />
            </ProtectedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <ProtectedRoute guest>
              <Register />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;