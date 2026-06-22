import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';

export default function Dashboard() {
  const { state, dispatch } = useRestaurant();
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSave = () => {
    if (!name) return;
    if (editingId) {
      dispatch({ type: 'UPDATE_RESERVATION', payload: { id: editingId, name } });
      setEditingId(null);
    } else {
      dispatch({ type: 'ADD_RESERVATION', payload: { id: Date.now(), name, table: Math.floor(Math.random() * 10) + 1 } });
    }
    setName('');
  };

  const startEdit = (res) => {
    setEditingId(res.id);
    setName(res.name);
  };

  return (
    <div style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Reservation Management Board (CRUD)</h2>
      
      <div style={{ display: 'flex', gap: '1rem', margin: '2rem 0' }}>
        <input 
          type="text" 
          placeholder="Guest Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button onClick={handleSave} style={{ padding: '0.5rem 1rem', background: '#22b8cf', color: '#fff', border: 'none' }}>
          {editingId ? 'Update Entry' : 'Book Table'}
        </button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Guest</th>
            <th style={{ padding: '0.5rem', textAlign: 'left' }}>Table Assignment</th>
            <th style={{ padding: '0.5rem', textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {state.reservations.map(res => (
            <tr key={res.id} style={{ borderBottom: '1px solid #dee2e6' }}>
              <td style={{ padding: '0.5rem' }}>{res.name}</td>
              <td style={{ padding: '0.5rem' }}>Table #{res.table}</td>
              <td style={{ padding: '0.5rem', textAlign: 'right' }}>
                <button onClick={() => startEdit(res)} style={{ marginRight: '0.5rem' }}>Edit</button>
                <button onClick={() => dispatch({ type: 'DELETE_RESERVATION', payload: res.id })} style={{ background: '#fa5252', color: '#fff', border: 'none' }}>Cancel</button>
              </td>
            </tr>
          ))}
          {state.reservations.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center', padding: '2rem', color: '#aaa' }}>No active bookings currently.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}