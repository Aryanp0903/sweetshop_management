import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../App.css';
import './UserLayout.css';

interface UserLayoutProps {
  children: React.ReactNode;
}

const UserLayout = ({ children }: UserLayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="user-layout">
      <header className="user-header">
        <div className="user-header-content">
          <Link to="/user/dashboard" className="user-logo">
            <span className="logo-icon">🍬</span>
            <span className="logo-text">Sweet Shop</span>
          </Link>
          <nav className="user-nav">
            <Link 
              to="/user/dashboard" 
              className={`user-nav-item ${isActive('/user/dashboard') ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/user/sweets" 
              className={`user-nav-item ${isActive('/user/sweets') ? 'active' : ''}`}
            >
              Browse Sweets
            </Link>
            <Link 
              to="/user/search" 
              className={`user-nav-item ${isActive('/user/search') ? 'active' : ''}`}
            >
              Search
            </Link>
            <Link 
              to="/user/orders" 
              className={`user-nav-item ${isActive('/user/orders') ? 'active' : ''}`}
            >
              My Orders
            </Link>
          </nav>
          <div className="user-header-actions">
            <span className="user-greeting">Hello, {user?.username}!</span>
            <button onClick={logout} className="btn btn-danger btn-sm">
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="user-main">
        <div className="user-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default UserLayout;

