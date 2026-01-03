import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import AddRestaurant from './pages/AddRestaurant';
import UpdateRestaurant from './pages/UpdateRestaurant';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/rest/add" element={<ProtectedRoute role="admin"><AddRestaurant /></ProtectedRoute>} />
        <Route path="/admin/rest/update" element={<ProtectedRoute role="admin"><UpdateRestaurant /></ProtectedRoute>} />
        <Route path="/customer/dashboard" element={<ProtectedRoute role="customer"><CustomerDashboard /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;