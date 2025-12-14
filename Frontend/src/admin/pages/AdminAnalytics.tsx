import { useState, useEffect } from 'react';
import { sweetsAPI, Sweet } from '../../services/api';
import AdminLayout from '../layouts/AdminLayout';
import '../../App.css';

const AdminAnalytics = () => {
  const [, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({
    totalSweets: 0,
    totalQuantity: 0,
    totalValue: 0,
    averagePrice: 0,
    lowStock: 0,
    outOfStock: 0,
    categoryBreakdown: {} as Record<string, number>,
    priceRange: { min: 0, max: 0 }
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const data = await sweetsAPI.getAll();
      setSweets(data.sweets);
      
      // Calculate analytics
      const totalQuantity = data.sweets.reduce((sum, sweet) => sum + sweet.quantity, 0);
      const totalValue = data.sweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);
      const averagePrice = data.sweets.length > 0 
        ? data.sweets.reduce((sum, sweet) => sum + sweet.price, 0) / data.sweets.length 
        : 0;
      const lowStock = data.sweets.filter(s => s.quantity > 0 && s.quantity < 20).length;
      const outOfStock = data.sweets.filter(s => s.quantity === 0).length;

      // Category breakdown
      const categoryBreakdown: Record<string, number> = {};
      data.sweets.forEach(sweet => {
        categoryBreakdown[sweet.category] = (categoryBreakdown[sweet.category] || 0) + 1;
      });

      // Price range
      const prices = data.sweets.map(s => s.price);
      const priceRange = {
        min: prices.length > 0 ? Math.min(...prices) : 0,
        max: prices.length > 0 ? Math.max(...prices) : 0
      };

      setAnalytics({
        totalSweets: data.sweets.length,
        totalQuantity,
        totalValue,
        averagePrice,
        lowStock,
        outOfStock,
        categoryBreakdown,
        priceRange
      });
    } catch (err: any) {
      console.error('Failed to load analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="loading">Loading analytics...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="admin-analytics">
        <div className="page-header">
          <div>
            <h1>Analytics & Reports</h1>
            <p>Comprehensive insights into your inventory</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="stats-grid">
          <div className="stat-card stat-primary">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <h3>{analytics.totalSweets}</h3>
              <p>Total Products</p>
            </div>
          </div>
          <div className="stat-card stat-success">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{analytics.totalQuantity}</h3>
              <p>Total Units</p>
            </div>
          </div>
          <div className="stat-card stat-info">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>₹{analytics.totalValue.toFixed(2)}</h3>
              <p>Total Inventory Value</p>
            </div>
          </div>
          <div className="stat-card stat-warning">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <h3>₹{analytics.averagePrice.toFixed(2)}</h3>
              <p>Average Price</p>
            </div>
          </div>
        </div>

        {/* Stock Status */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>Stock Status</h2>
          <div className="stock-status-grid">
            <div className="status-item status-good">
              <h3>{analytics.totalSweets - analytics.lowStock - analytics.outOfStock}</h3>
              <p>In Stock</p>
            </div>
            <div className="status-item status-warning">
              <h3>{analytics.lowStock}</h3>
              <p>Low Stock</p>
            </div>
            <div className="status-item status-danger">
              <h3>{analytics.outOfStock}</h3>
              <p>Out of Stock</p>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>Category Breakdown</h2>
          <div className="category-list">
            {Object.entries(analytics.categoryBreakdown).map(([category, count]) => (
              <div key={category} className="category-item">
                <span className="category-name">{category}</span>
                <span className="category-count">{count} items</span>
              </div>
            ))}
            {Object.keys(analytics.categoryBreakdown).length === 0 && (
              <p style={{ color: '#666' }}>No categories found</p>
            )}
          </div>
        </div>

        {/* Price Range */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>Price Range</h2>
          <div className="price-range">
            <div className="price-item">
              <span className="price-label">Minimum Price</span>
              <span className="price-value">₹{analytics.priceRange.min.toFixed(2)}</span>
            </div>
            <div className="price-item">
              <span className="price-label">Maximum Price</span>
              <span className="price-value">₹{analytics.priceRange.max.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;

