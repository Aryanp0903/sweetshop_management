import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { sweetsAPI, Sweet } from '../../services/api';
import AdminLayout from '../layouts/AdminLayout';
import '../../App.css';

const AdminDashboard = () => {
  const [, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSweets: 0,
    totalQuantity: 0,
    lowStock: 0,
    outOfStock: 0,
    totalValue: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await sweetsAPI.getAll();
      setSweets(data.sweets);
      
      // Calculate statistics
      const totalQuantity = data.sweets.reduce((sum, sweet) => sum + sweet.quantity, 0);
      const totalValue = data.sweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);
      const lowStock = data.sweets.filter(s => s.quantity > 0 && s.quantity < 20).length;
      const outOfStock = data.sweets.filter(s => s.quantity === 0).length;

      setStats({
        totalSweets: data.sweets.length,
        totalQuantity,
        lowStock,
        outOfStock,
        totalValue
      });
    } catch (err: any) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="loading">Loading dashboard...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="admin-dashboard">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Manage your sweet shop inventory and operations</p>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card stat-primary">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <h3>{stats.totalSweets}</h3>
              <p>Total Sweets</p>
            </div>
          </div>
          <div className="stat-card stat-success">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{stats.totalQuantity}</h3>
              <p>Total Quantity</p>
            </div>
          </div>
          <div className="stat-card stat-warning">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <h3>{stats.lowStock}</h3>
              <p>Low Stock Items</p>
            </div>
          </div>
          <div className="stat-card stat-danger">
            <div className="stat-icon">🚫</div>
            <div className="stat-content">
              <h3>{stats.outOfStock}</h3>
              <p>Out of Stock</p>
            </div>
          </div>
          <div className="stat-card stat-info">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>₹{stats.totalValue.toFixed(2)}</h3>
              <p>Total Inventory Value</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/admin/sweets/add" className="action-btn action-primary">
              <span className="action-icon">➕</span>
              <div>
                <h4>Add New Sweet</h4>
                <p>Add a new item to inventory</p>
              </div>
            </Link>
            <Link to="/admin/sweets" className="action-btn action-secondary">
              <span className="action-icon">📦</span>
              <div>
                <h4>Manage Inventory</h4>
                <p>View and edit all sweets</p>
              </div>
            </Link>
            <Link to="/admin/analytics" className="action-btn action-info">
              <span className="action-icon">📈</span>
              <div>
                <h4>View Analytics</h4>
                <p>Detailed reports and insights</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Low Stock Alert */}
        {stats.lowStock > 0 || stats.outOfStock > 0 ? (
          <div className="card alert-card" style={{ marginTop: '2rem', background: '#fff3cd', borderLeft: '4px solid #ffc107' }}>
            <h3 style={{ color: '#856404', marginBottom: '1rem' }}>⚠️ Stock Alerts</h3>
            <p style={{ color: '#856404' }}>
              You have <strong>{stats.lowStock}</strong> items with low stock and <strong>{stats.outOfStock}</strong> items out of stock.
              {' '}
              <Link to="/admin/sweets" style={{ color: '#856404', textDecoration: 'underline' }}>
                Manage inventory
              </Link>
            </p>
          </div>
        ) : null}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;

