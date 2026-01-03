import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [parkingFilter, setParkingFilter] = useState('');
  const navigate = useNavigate();
  const searchRef = useRef();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('restaurants') || '[]');
    setRestaurants(stored);
    setFiltered(stored);
    searchRef.current.focus();
  }, []);

  const handleSearch = () => {
    let filteredList = restaurants.filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.address.toLowerCase().includes(search.toLowerCase())
    );
    if (typeFilter) filteredList = filteredList.filter(r => r.type === typeFilter);
    if (parkingFilter !== '') filteredList = filteredList.filter(r => r.parkingLot === (parkingFilter === 'Yes'));
    setFiltered(filteredList);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure?')) {
      const updated = restaurants.filter(r => r.id !== id);
      setRestaurants(updated);
      setFiltered(updated);
      localStorage.setItem('restaurants', JSON.stringify(updated));
      alert('Deleted successfully');
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="sidebar">
        <h3>Admin Sidebar</h3>
        <Link to="/admin/rest/add" className="link">Add Restaurant</Link>
      </div>
      <div className="main-content">
        <h2>Admin Dashboard</h2>
        <div className="filters">
          <input
            ref={searchRef}
            type="text"
            placeholder="Search by name or address"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
          />
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="select-field">
            <option value="">All Types</option>
            <option>Rajasthani</option>
            <option>Gujarati</option>
            <option>Mughlai</option>
            <option>Jain</option>
            <option>North Indian</option>
            <option>South Indian</option>
            <option>Thai</option>
          </select>
          <select value={parkingFilter} onChange={(e) => setParkingFilter(e.target.value)} className="select-field">
            <option value="">All Parking</option>
            <option>Yes</option>
            <option>No</option>
          </select>
          <button onClick={handleSearch} className="btn">Search</button>
          <button onClick={() => { setSearch(''); setTypeFilter(''); setParkingFilter(''); setFiltered(restaurants); }} className="btn">Clear</button>
        </div>
        <ul className="restaurant-list">
          {filtered.map(r => (
            <li key={r.id} className="restaurant-item">
              <img src={r.image} alt={r.name} className="restaurant-img" />
              <p>{r.name} - {r.address} - {r.type} - Parking: {r.parkingLot ? 'Yes' : 'No'}</p>
              <button onClick={() => navigate('/admin/rest/update', { state: r })} className="btn">Update</button>
              <button onClick={() => handleDelete(r.id)} className="btn delete-btn">Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;