import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { sweetsAPI, Sweet } from '../services/api';
import '../App.css';

const SweetsList = () => {
  const { user, logout } = useAuth();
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

  const handlePurchase = async (id: string, currentQuantity: number) => {
    const quantity = prompt(`Enter quantity to purchase (Available: ${currentQuantity}):`);
    if (!quantity || isNaN(parseInt(quantity)) || parseInt(quantity) <= 0) {
      return;
    }

    try {
      await sweetsAPI.purchase(id, parseInt(quantity));
      loadSweets();
      alert('Purchase successful!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Purchase failed');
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
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) {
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
    return <div className="loading">Loading sweets...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Sweets Inventory</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/dashboard" className="btn btn-primary">Dashboard</Link>
          <Link to="/sweets/add" className="btn btn-success">Add Sweet</Link>
          <button onClick={logout} className="btn btn-danger">Logout</button>
        </div>
      </div>

      <div className="card">
        <h2>Search Sweets</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Name</label>
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Search by name"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Category</label>
            <input
              type="text"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              placeholder="Search by category"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Min Price</label>
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min price"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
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
          <button onClick={loadSweets} className="btn btn-primary">Reset</button>
        </div>
      </div>

      {error && <div className="error" style={{ padding: '1rem' }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {sweets.map((sweet) => {
          const stockClass = sweet.quantity === 0 
            ? 'stock-low' 
            : sweet.quantity < 20 
            ? 'stock-medium' 
            : 'stock-high';
          
          return (
          <div key={sweet._id} className="card sweet-card">
            <h3 style={{ color: '#333', marginBottom: '1rem' }}>{sweet.name}</h3>
            <p><strong>Category:</strong> <span style={{ textTransform: 'capitalize' }}>{sweet.category}</span></p>
            <p><strong>Price:</strong> ₹{sweet.price.toFixed(2)}</p>
            <p><strong>Quantity:</strong> <span className={stockClass}>{sweet.quantity}</span></p>
            {sweet.quantity === 0 && (
              <p style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.5rem' }}>Out of Stock</p>
            )}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => handlePurchase(sweet._id, sweet.quantity)}
                className="btn btn-primary"
                disabled={sweet.quantity === 0}
                style={{ opacity: sweet.quantity === 0 ? 0.5 : 1 }}
              >
                Purchase
              </button>
              {user?.role === 'admin' && (
                <>
                  <Link to={`/sweets/edit/${sweet._id}`} className="btn btn-primary" style={{ textDecoration: 'none' }}>
                    Edit
                  </Link>
                  <button
                    onClick={() => handleRestock(sweet._id)}
                    className="btn btn-success"
                  >
                    Restock
                  </button>
                  <button
                    onClick={() => handleDelete(sweet._id, sweet.name)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        )})}
      </div>

      {sweets.length === 0 && !loading && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>No sweets found. <Link to="/sweets/add">Add your first sweet!</Link></p>
        </div>
      )}
    </div>
  );
};

export default SweetsList;

