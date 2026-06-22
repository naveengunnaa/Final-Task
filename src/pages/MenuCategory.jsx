import React from 'react';
import { useParams } from 'react-router-dom';
import { useRestaurant } from '../context/RestaurantContext';

export default function MenuCategory() {
  const { category } = useParams();
  const { state, dispatch } = useRestaurant();

  const filteredItems = state.menuItems.filter(item => item.category === category);

  return (
    <div style={{ marginTop: '2rem' }}>
      <h3 style={{ textTransform: 'capitalize' }}>{category} Specialities</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
        {filteredItems.map(item => (
          <div key={item.id} style={{ border: '1px solid #dee2e6', padding: '1rem', borderRadius: '8px' }}>
            <h4>{item.name}</h4>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.desc}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
              <strong>${item.price}</strong>
              <button 
                onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })}
                style={{ background: '#2b8a3e', color: '#fff', border: 'none', padding: '0.3rem 0.6rem', cursor: 'pointer', borderRadius: '4px' }}
              >
                Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}