import { Link } from 'react-router-dom';
import UserLayout from '../layouts/UserLayout';
import '../../App.css';

const UserDashboard = () => {
  return (
    <UserLayout>
      <div className="user-dashboard">
        <div className="dashboard-hero">
          <h1>Welcome to Sweet Shop! 🍬</h1>
          <p>Discover our delicious collection of sweets and treats</p>
        </div>

        <div className="feature-cards">
          <Link to="/user/sweets" className="feature-card">
            <div className="feature-icon">🍭</div>
            <h3>Browse Sweets</h3>
            <p>Explore our complete collection of delicious sweets</p>
            <span className="feature-arrow">→</span>
          </Link>

          <Link to="/user/search" className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search & Filter</h3>
            <p>Find exactly what you're looking for</p>
            <span className="feature-arrow">→</span>
          </Link>

          <Link to="/user/orders" className="feature-card">
            <div className="feature-icon">🛒</div>
            <h3>My Orders</h3>
            <p>View your purchase history</p>
            <span className="feature-arrow">→</span>
          </Link>
        </div>

        <div className="card" style={{ marginTop: '2rem', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
          <h2 style={{ color: 'white' }}>Why Choose Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <span className="benefit-icon">✨</span>
              <h4>Fresh & Quality</h4>
              <p>Only the finest ingredients</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🚚</span>
              <h4>Fast Delivery</h4>
              <p>Quick and reliable service</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">💝</span>
              <h4>Great Prices</h4>
              <p>Best value for money</p>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default UserDashboard;

