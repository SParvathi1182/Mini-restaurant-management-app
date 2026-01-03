import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/AddRestaurant.css';

const AddRestaurant = () => {
  const [form, setForm] = useState({ name: '', address: '', type: '', parkingLot: false });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.type) {
      alert('All fields are required');
      return;
    }
    const restaurants = JSON.parse(localStorage.getItem('restaurants') || '[]');
    const newRestaurant = {
      id: Date.now().toString(), // Simple ID generation
      name: form.name,
      address: form.address,
      type: form.type,
      parkingLot: form.parkingLot,
      image: 'https://via.placeholder.com/300x200?text=Restaurant' // Fixed image