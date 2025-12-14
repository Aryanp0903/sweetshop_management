import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../App.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Admin Dashboard - Sweet Shop Management</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', color: '#dc3545' }}>Admin: {user?.username}</span>
          <button onClick={logout} className="btn btn-danger">Logout</button>
        </div>
      </div>

      <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Admin Control Panel</h2>
        <p style={{ color: 'rgba(255,255,255,0.9)' }}>Manage inventory, view all sweets, and control the shop operations.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <Link to="/admin/sweets" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', border: '2px solid #667eea' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
            <h3>Manage Inventory</h3>
            <p>View, add, edit, delete, and restock sweets</p>
          </div>
        </Link>

        <Link to="/admin/sweets/add" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', border: '2px solid #28a745' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>➕</div>
            <h3>Add New Sweet</h3>
            <p>Add a new sweet to the inventory</p>
          </div>
        </Link>

        <Link to="/admin/analytics" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', border: '2px solid #ffc107' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
            <h3>View Analytics</h3>
            <p>View inventory statistics and reports</p>
          </div>
        </Link>
      </div>

      <div className="card" style={{ marginTop: '2rem', background: '#f8f9fa' }}>
        <h3>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <Link to="/admin/sweets" className="btn btn-primary">View All Sweets</Link>
          <Link to="/admin/sweets/add" className="btn btn-success">Add Sweet</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

