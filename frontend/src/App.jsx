import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ProfileSetup from './pages/ProfileSetup';
import Roadmap from './pages/Roadmap';
import Jobs from './pages/Jobs';
import Resume from './pages/Resume';
import Resources from './pages/Resources';
import Chatbot from './pages/Chatbot';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="page flex-center" style={{ minHeight: '100vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="page flex-center" style={{ minHeight: '100vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }
  
  return user ? <Navigate to="/dashboard" /> : children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/signup" 
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/profile-setup" 
            element={
              <PrivateRoute>
                <ProfileSetup />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/roadmap" 
            element={
              <PrivateRoute>
                <Roadmap />
              </PrivateRoute>
            } 
          />
          <Route path="/jobs" element={<Jobs />} />
          <Route 
            path="/resume" 
            element={
              <PrivateRoute>
                <Resume />
              </PrivateRoute>
            } 
          />
          <Route path="/resources" element={<Resources />} />
          <Route 
            path="/chatbot" 
            element={
              <PrivateRoute>
                <Chatbot />
              </PrivateRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
