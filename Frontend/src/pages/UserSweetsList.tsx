import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { sweetsAPI, Sweet } from '../services/api';
import '../App.css';

const UserSweetsList = () => {
  const { logout } = useAuth();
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

  const handlePurchase = async (id: string, currentQuantity: number, name: string) => {
    const quantity = prompt(`Enter quantity to purchase (Available: ${currentQuantity}):`);
    if (!quantity || isNaN(parseInt(quantity)) || parseInt(quantity) <= 0) {
      return;
    }

    if (parseInt(quantity) > currentQuantity) {
      alert(`Insufficient stock! Only ${currentQuantity} available.`);
      return;
    }

    try {
      await sweetsAPI.purchase(id, parseInt(quantity));
      loadSweets();
      alert(`Successfully purchased ${quantity} ${name}(s)!`);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Purchase failed');
    }
  };

  if (loading && sweets.length === 0) {
    return <div className="loading">Loading sweets...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Browse Sweets</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/user/dashboard" className="btn btn-primary">Dashboard</Link>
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
          <div key={sweet._id} className="card sweet-card" style={{ border: '2px solid #f5576c' }}>
            <h3 style={{ color: '#333', marginBottom: '1rem' }}>{sweet.name}</h3>
            <p><strong>Category:</strong> <span style={{ textTransform: 'capitalize' }}>{sweet.category}</span></p>
            <p><strong>Price:</strong> ₹{sweet.price.toFixed(2)}</p>
            <p><strong>Quantity Available:</strong> <span className={stockClass}>{sweet.quantity}</span></p>
            {sweet.quantity === 0 && (
              <p style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.5rem', fontWeight: 'bold' }}>Out of Stock</p>
            )}
            <div style={{ marginTop: '1rem' }}>
              <button
                onClick={() => handlePurchase(sweet._id, sweet.quantity, sweet.name)}
                className="btn btn-primary"
                disabled={sweet.quantity === 0}
                style={{ 
                  opacity: sweet.quantity === 0 ? 0.5 : 1,
                  width: '100%',
                  fontSize: '1.1rem',
                  padding: '0.75rem'
                }}
              >
                {sweet.quantity === 0 ? 'Out of Stock' : '🛒 Purchase'}
              </button>
            </div>
          </div>
        )})}
      </div>

      {sweets.length === 0 && !loading && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>No sweets available at the moment. Please check back later!</p>
        </div>
      )}
    </div>
  );
};

export default UserSweetsList;

