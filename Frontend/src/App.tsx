import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AdminRoute from './components/AdminRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './admin/pages/AdminDashboard';
import UserDashboard from './user/pages/UserDashboard';
import AdminSweetsList from './admin/pages/AdminSweetsList';
import UserSweetsList from './user/pages/UserSweetsList';
import AddSweet from './pages/AddSweet';
import EditSweet from './pages/EditSweet';
import AdminAnalytics from './admin/pages/AdminAnalytics';
import UserOrders from './user/pages/UserOrders';
import './App.css';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
};

const RoleBasedRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role === 'admin') {
    return <Navigate to="/admin/dashboard" />;
  } else {
    return <Navigate to="/user/dashboard" />;
  }
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Root redirect based on role */}
            <Route path="/" element={<RoleBasedRedirect />} />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/sweets"
              element={
                <AdminRoute>
                  <AdminSweetsList />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/sweets/add"
              element={
                <AdminRoute>
                  <AddSweet />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/sweets/edit/:id"
              element={
                <AdminRoute>
                  <EditSweet />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <AdminRoute>
                  <AdminAnalytics />
                </AdminRoute>
              }
            />

            {/* User Routes */}
            <Route
              path="/user/dashboard"
              element={
                <PrivateRoute>
                  <UserDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/user/sweets"
              element={
                <PrivateRoute>
                  <UserSweetsList />
                </PrivateRoute>
              }
            />
            <Route
              path="/user/search"
              element={
                <PrivateRoute>
                  <UserSweetsList />
                </PrivateRoute>
              }
            />
            <Route
              path="/user/orders"
              element={
                <PrivateRoute>
                  <UserOrders />
                </PrivateRoute>
              }
            />

            {/* Legacy routes - redirect to appropriate dashboard */}
            <Route path="/dashboard" element={<RoleBasedRedirect />} />
            <Route path="/sweets" element={<RoleBasedRedirect />} />
            <Route path="/sweets/add" element={<RoleBasedRedirect />} />
            <Route path="/sweets/edit/:id" element={<RoleBasedRedirect />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
