import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { sweetsAPI } from '../services/api';
import AdminLayout from '../admin/layouts/AdminLayout';
import '../App.css';

const EditSweet = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchSweet = async () => {
      try {
        const data = await sweetsAPI.getAll();
        const sweet = data.sweets.find(s => s._id === id);
        if (sweet) {
          setFormData({
            name: sweet.name,
            category: sweet.category,
            price: sweet.price.toString(),
            quantity: sweet.quantity.toString()
          });
        } else {
          setError('Sweet not found');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load sweet');
      } finally {
        setFetching(false);
      }
    };

    if (id) {
      fetchSweet();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!id) return;
      
      const updates: any = {};
      if (formData.name) updates.name = formData.name;
      if (formData.category) updates.category = formData.category;
      if (formData.price) updates.price = parseFloat(formData.price);
      if (formData.quantity) updates.quantity = parseInt(formData.quantity);

      await sweetsAPI.update(id, updates);
      navigate('/admin/sweets');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update sweet');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <AdminLayout>
        <div className="loading">Loading...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="admin-form-page">
        <div className="page-header">
          <div>
            <h1>Edit Sweet</h1>
            <p>Update sweet details</p>
          </div>
          <button onClick={() => navigate('/admin/sweets')} className="btn btn-secondary">
            ← Back to Inventory
          </button>
        </div>

        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Price (₹)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
            />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
            />
          </div>
          {error && <div className="error">{error}</div>}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update Sweet'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/sweets')}
              className="btn btn-primary"
            >
              Cancel
            </button>
          </div>
        </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default EditSweet;

