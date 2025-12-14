import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../App.css';
import './AdminLayout.css';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>🍬 Admin Panel</h2>
          <div className="admin-user-info">
            <span className="admin-badge">ADMIN</span>
            <p>{user?.username}</p>
          </div>
        </div>
        <nav className="admin-nav">
          <Link 
            to="/admin/dashboard" 
            className={`admin-nav-item ${isActive('/admin/dashboard') ? 'active' : ''}`}
          >
            <span className="nav-icon">📊</span>
            Dashboard
          </Link>
          <Link 
            to="/admin/sweets" 
            className={`admin-nav-item ${isActive('/admin/sweets') ? 'active' : ''}`}
          >
            <span className="nav-icon">📦</span>
            Manage Inventory
          </Link>
          <Link 
            to="/admin/sweets/add" 
            className={`admin-nav-item ${isActive('/admin/sweets/add') ? 'active' : ''}`}
          >
            <span className="nav-icon">➕</span>
            Add Sweet
          </Link>
          <Link 
            to="/admin/analytics" 
            className={`admin-nav-item ${isActive('/admin/analytics') ? 'active' : ''}`}
          >
            <span className="nav-icon">📈</span>
            Analytics
          </Link>
        </nav>
        <div className="admin-sidebar-footer">
          <button onClick={logout} className="btn btn-danger btn-block">
            Logout
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <div className="admin-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;

