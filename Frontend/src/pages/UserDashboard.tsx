import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../App.css';

const UserDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Welcome to Sweet Shop</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span>Hello, {user?.username}!</span>
          <button onClick={logout} className="btn btn-danger">Logout</button>
        </div>
      </div>

      <div className="card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Customer Portal</h2>
        <p style={{ color: 'rgba(255,255,255,0.9)' }}>Browse our delicious collection of sweets and make purchases.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <Link to="/user/sweets" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', border: '2px solid #f5576c' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍬</div>
            <h3>Browse Sweets</h3>
            <p>View all available sweets and make purchases</p>
          </div>
        </Link>

        <Link to="/user/search" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', border: '2px solid #007bff' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <h3>Search Sweets</h3>
            <p>Search for sweets by name, category, or price</p>
          </div>
        </Link>

        <Link to="/user/orders" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', border: '2px solid #28a745' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
            <h3>My Purchases</h3>
            <p>View your purchase history</p>
          </div>
        </Link>
      </div>

      <div className="card" style={{ marginTop: '2rem', background: '#f8f9fa' }}>
        <h3>Quick Access</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <Link to="/user/sweets" className="btn btn-primary">View All Sweets</Link>
          <Link to="/user/search" className="btn btn-primary">Search Sweets</Link>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;

