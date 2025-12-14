import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { sweetsAPI, Sweet } from '../services/api';
import '../App.css';

const AdminAnalytics = () => {
  const { logout } = useAuth();
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSweets();
  }, []);

  const loadSweets = async () => {
    try {
      const data = await sweetsAPI.getAll();
      setSweets(data.sweets);
    } catch (err: any) {
      console.error('Failed to load sweets:', err);
    } finally {
      setLoading(false);
    }
  };

  const totalSweets = sweets.length;
  const totalValue = sweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);
  const lowStock = sweets.filter(s => s.quantity < 20 && s.quantity > 0).length;
  const outOfStock = sweets.filter(s => s.quantity === 0).length;
  const categories = [...new Set(sweets.map(s => s.category))];

  if (loading) {
    return <div className="loading">Loading analytics...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Admin Analytics</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/admin/dashboard" className="btn btn-primary">Dashboard</Link>
          <button onClick={logout} className="btn btn-danger">Logout</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Total Sweets</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{totalSweets}</div>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Total Inventory Value</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>₹{totalValue.toFixed(2)}</div>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Low Stock Items</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{lowStock}</div>
        </div>

        <div className="card" style={{ background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)', color: 'white' }}>
          <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Out of Stock</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{outOfStock}</div>
        </div>
      </div>

      <div className="card">
        <h2>Categories</h2>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          {categories.map(category => (
            <span key={category} style={{ 
              padding: '0.5rem 1rem', 
              background: '#667eea', 
              color: 'white', 
              borderRadius: '20px',
              fontSize: '0.9rem'
            }}>
              {category}
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Stock Status</h2>
        <div style={{ marginTop: '1rem' }}>
          <p><strong>In Stock:</strong> {sweets.filter(s => s.quantity > 0).length} items</p>
          <p><strong>Low Stock (&lt;20):</strong> {lowStock} items</p>
          <p><strong>Out of Stock:</strong> {outOfStock} items</p>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;

