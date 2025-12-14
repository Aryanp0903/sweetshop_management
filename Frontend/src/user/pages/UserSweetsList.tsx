import { useState, useEffect } from 'react';
import { sweetsAPI, Sweet } from '../../services/api';
import UserLayout from '../layouts/UserLayout';
import '../../App.css';

const UserSweetsList = () => {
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

    if (parseInt(quantity) > currentQuantity) {
      alert(`Only ${currentQuantity} items available!`);
      return;
    }

    try {
      await sweetsAPI.purchase(id, parseInt(quantity));
      loadSweets();
      alert(`Successfully purchased ${quantity} item(s)!`);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Purchase failed');
    }
  };

  if (loading && sweets.length === 0) {
    return (
      <UserLayout>
        <div className="loading">Loading sweets...</div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="user-sweets-list">
        <div className="page-header">
          <div>
            <h1>Browse Sweets 🍬</h1>
            <p>Discover our delicious collection</p>
          </div>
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
              <div key={sweet._id} className="card sweet-card-user">
                <div className="sweet-image-placeholder">
                  <span className="sweet-emoji">🍬</span>
                </div>
                <div className="sweet-info">
                  <h3>{sweet.name}</h3>
                  <p className="sweet-category">{sweet.category}</p>
                  <div className="sweet-price">
                    <span className="price-label">Price:</span>
                    <span className="price-value">₹{sweet.price.toFixed(2)}</span>
                  </div>
                  <div className="sweet-stock">
                    <span className="stock-label">Stock:</span>
                    <span className={stockClass}>
                      {sweet.quantity === 0 ? 'Out of Stock' : `${sweet.quantity} available`}
                    </span>
                  </div>
                  <button
                    onClick={() => handlePurchase(sweet._id, sweet.quantity)}
                    className="btn btn-primary btn-block"
                    disabled={sweet.quantity === 0}
                    style={{ 
                      marginTop: '1rem',
                      opacity: sweet.quantity === 0 ? 0.5 : 1,
                      cursor: sweet.quantity === 0 ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {sweet.quantity === 0 ? 'Out of Stock' : '🛒 Purchase'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {sweets.length === 0 && !loading && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '1.2rem', color: '#666' }}>No sweets found. Try adjusting your search filters.</p>
          </div>
        )}
      </div>
    </UserLayout>
  );
};

export default UserSweetsList;

