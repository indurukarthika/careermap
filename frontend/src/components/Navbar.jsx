import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Map, LogOut, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Map size={28} />
          <span>Career MyMap</span>
        </Link>

        <div className="navbar-menu" style={{ display: menuOpen ? 'flex' : '' }}>
          <Link 
            to="/" 
            className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          
          {user && (
            <>
              <Link 
                to="/dashboard" 
                className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link 
                to="/roadmap" 
                className={`navbar-link ${isActive('/roadmap') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Roadmap
              </Link>
              <Link 
                to="/jobs" 
                className={`navbar-link ${isActive('/jobs') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Jobs
              </Link>
              <Link 
                to="/resources" 
                className={`navbar-link ${isActive('/resources') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Resources
              </Link>
              <Link 
                to="/chatbot" 
                className={`navbar-link ${isActive('/chatbot') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                AI Assistant
              </Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link to="/resume" className="btn btn-secondary btn-sm">
                <User size={16} />
                Resume
              </Link>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </>
          )}
          
          <button 
            className="btn btn-secondary"
            style={{ display: 'none', padding: '0.5rem' }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
