import { useState, useEffect, useRef } from 'react';
import './styles/CustomerDashboard.css';

const CustomerDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [parkingFilter, setParkingFilter] = useState('');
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

  return (
    <div className="customer-dashboard">
      <h2>Customer Dashboard</h2>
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
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CustomerDashboard;