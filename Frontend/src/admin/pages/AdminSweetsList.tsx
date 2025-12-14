import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { sweetsAPI, Sweet } from '../../services/api';
import AdminLayout from '../layouts/AdminLayout';
import '../../App.css';

const AdminSweetsList = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchName, setSearchName] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    loadSweets();
  }, []);

  const loadSweets = async () => {
    try {
      setLoading(true);
      const data = await sweetsAPI.getAll();
      setSweets(data.sweets);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load sweets');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (searchName) params.name = searchName;
      if (searchCategory) params.category = searchCategory;
      if (minPrice) params.minPrice = parseFloat(minPrice);
      if (maxPrice) params.maxPrice = parseFloat(maxPrice);

      const data = await sweetsAPI.search(params);
      setSweets(data.sweets);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRestock = async (id: string) => {
    const quantity = prompt('Enter quantity to restock:');
    if (!quantity || isNaN(parseInt(quantity)) || parseInt(quantity) <= 0) {
      return;
    }

    try {
      await sweetsAPI.restock(id, parseInt(quantity));
      loadSweets();
      alert('Restock successful!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Restock failed');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await sweetsAPI.delete(id);
      loadSweets();
      alert('Sweet deleted successfully!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading && sweets.length === 0) {
    return (
      <AdminLayout>
        <div className="loading">Loading sweets...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="admin-sweets-list">
        <div className="page-header">
          <div>
            <h1>Manage Inventory</h1>
            <p>View, edit, delete, and restock sweets</p>
          </div>
          <Link to="/admin/sweets/add" className="btn btn-success">
            ➕ Add New Sweet
          </Link>
        </div>

        {/* Search Section */}
        <div className="card">
          <h2>Search & Filter</h2>
          <div className="search-grid">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="Search by name"
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                placeholder="Search by category"
              />
            </div>
            <div className="form-group">
              <label>Min Price</label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min price"
              />
            </div>
            <div className="form-group">
              <label>Max Price</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max price"
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button onClick={handleSearch} className="btn btn-primary">Search</button>
            <button onClick={loadSweets} className="btn btn-secondary">Reset</button>
          </div>
        </div>

        {error && <div className="error" style={{ padding: '1rem' }}>{error}</div>}

        {/* Sweets Grid */}
        <div className="sweets-grid">
          {sweets.map((sweet) => {
            const stockClass = sweet.quantity === 0 
              ? 'stock-low' 
              : sweet.quantity < 20 
              ? 'stock-medium' 
              : 'stock-high';
            
            return (
              <div key={sweet._id} className="card sweet-card-admin">
                <div className="sweet-header">
                  <h3>{sweet.name}</h3>
                  <span className={`stock-badge ${stockClass}`}>
                    {sweet.quantity === 0 ? 'Out of Stock' : sweet.quantity < 20 ? 'Low Stock' : 'In Stock'}
                  </span>
                </div>
                <div className="sweet-details">
                  <p><strong>Category:</strong> <span style={{ textTransform: 'capitalize' }}>{sweet.category}</span></p>
                  <p><strong>Price:</strong> ₹{sweet.price.toFixed(2)}</p>
                  <p><strong>Quantity:</strong> <span className={stockClass}>{sweet.quantity}</span></p>
                  <p><strong>Total Value:</strong> ₹{(sweet.price * sweet.quantity).toFixed(2)}</p>
                </div>
                <div className="sweet-actions">
                  <Link to={`/admin/sweets/edit/${sweet._id}`} className="btn btn-primary btn-sm">
                    ✏️ Edit
                  </Link>
                  <button
                    onClick={() => handleRestock(sweet._id)}
                    className="btn btn-success btn-sm"
                  >
                    📦 Restock
                  </button>
                  <button
                    onClick={() => handleDelete(sweet._id, sweet.name)}
                    className="btn btn-danger btn-sm"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {sweets.length === 0 && !loading && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '1.2rem', color: '#666' }}>No sweets found.</p>
            <Link to="/admin/sweets/add" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Add Your First Sweet
            </Link>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminSweetsList;

