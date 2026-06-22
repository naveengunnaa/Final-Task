// src/components/Navbar.jsx
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useRestaurant } from '../context/RestaurantContext';

export default function Navbar() {
  const { state } = useRestaurant();
  
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem', background: '#111', color: '#fff', alignItems: 'center' }}>
      <h2>🍽️ BistroHub</h2>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#ff6b6b' : '#fff', textDecoration: 'none' })}>Home</NavLink>
        <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? '#ff6b6b' : '#fff', textDecoration: 'none' })}>About</NavLink>
        <NavLink to="/menu" style={({ isActive }) => ({ color: isActive ? '#ff6b6b' : '#fff', textDecoration: 'none' })}>Menu</NavLink>
        <NavLink to="/contact" style={({ isActive }) => ({ color: isActive ? '#ff6b6b' : '#fff', textDecoration: 'none' })}>Contact</NavLink>
        <NavLink to="/dashboard" style={({ isActive }) => ({ color: isActive ? '#ff6b6b' : '#fff', textDecoration: 'none' })}>Dashboard ({state.reservations.length})</NavLink>
      </div>
    </nav>
  );
}