import UserLayout from '../layouts/UserLayout';
import '../../App.css';

const UserOrders = () => {
  // This is a placeholder - in a real app, you'd fetch orders from the backend
  const orders: any[] = [];

  return (
    <UserLayout>
      <div className="user-orders">
        <div className="page-header">
          <div>
            <h1>My Orders 🛒</h1>
            <p>View your purchase history</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
            <h2>No Orders Yet</h2>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              You haven't made any purchases yet. Start shopping to see your orders here!
            </p>
            <a href="/user/sweets" className="btn btn-primary">
              Browse Sweets
            </a>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="card order-card">
                <div className="order-header">
                  <h3>Order #{order.id}</h3>
                  <span className="order-date">{order.date}</span>
                </div>
                <div className="order-items">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="order-item">
                      <span>{item.name}</span>
                      <span>₹{item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="order-footer">
                  <span className="order-total">Total: ₹{order.total}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  );
};

export default UserOrders;

