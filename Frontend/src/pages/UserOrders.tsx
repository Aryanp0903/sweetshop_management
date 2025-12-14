import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../App.css';

const UserOrders = () => {
  const { logout } = useAuth();

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>My Purchases</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/user/dashboard" className="btn btn-primary">Dashboard</Link>
          <button onClick={logout} className="btn btn-danger">Logout</button>
        </div>
      </div>

      <div className="card">
        <h2>Purchase History</h2>
        <p style={{ marginTop: '1rem', color: '#666' }}>
          Your purchase history will be displayed here. This feature is coming soon!
        </p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/user/sweets" className="btn btn-primary">Browse Sweets</Link>
        </div>
      </div>
    </div>
  );
};

export default UserOrders;

