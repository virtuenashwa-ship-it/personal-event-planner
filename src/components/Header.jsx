import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';

export default function Header() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { clearAiState } = useEvents();
  const navigate = useNavigate();

  function handleLogout() {
    clearAiState();
    logout();
    navigate('/login');
  }

  return (
    <header className="app-header">
      <div className="header-inner">
        <NavLink to={isAuthenticated ? '/dashboard' : '/login'} className="brand">
          Personal Event Planner
        </NavLink>

        <nav className="main-nav" aria-label="Primary navigation">
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className="nav-link">
                Dashboard
              </NavLink>
              <NavLink to="/events/new" className="nav-link">
                Add Event
              </NavLink>
              <NavLink to="/help" className="nav-link">
                Help
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>
              <NavLink to="/register" className="nav-link">
                Register
              </NavLink>
              <NavLink to="/help" className="nav-link">
                Help
              </NavLink>
            </>
          )}
        </nav>

        {isAuthenticated && (
          <div className="user-controls">
            <span className="user-greeting">Hi, {currentUser.name}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-secondary btn-sm"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}